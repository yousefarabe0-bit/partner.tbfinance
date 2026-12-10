#!/usr/bin/env node
// Busca no X os posts de finanças e investimentos em alta (últimas 24 h, em português), para o Homem-Aranha
// escolher onde o Yousef comenta (2026-12-10). Só leitura. Grava automation/x/busca.json.
// API paga por uso: cada post lido custa centavos, por isso no máximo X_BUSCA_MAX (padrão 40) por dia.
// Credenciais OAuth 1.0a: X_API_KEY, X_API_SECRET, X_ACCESS_TOKEN, X_ACCESS_SECRET. Não imprime credenciais.
import { writeFile } from 'node:fs/promises'
import { createHmac, randomBytes } from 'node:crypto'
import { fileURLToPath } from 'node:url'
import path from 'node:path'

const DIR = path.dirname(fileURLToPath(import.meta.url))
const OUT = process.env.X_BUSCA_FILE || path.join(DIR, 'busca.json')
const { X_API_KEY, X_API_SECRET, X_ACCESS_TOKEN, X_ACCESS_SECRET } = process.env
const MAX = Math.min(100, Math.max(10, +(process.env.X_BUSCA_MAX || 40)))
const TEMAS = '(Copom OR Selic OR juros OR inflação OR "gasto público" OR "arcabouço fiscal" OR "dívida pública" OR Ibovespa OR dólar OR "imposto de renda" OR "reforma tributária" OR "Banco Central" OR Haddad OR "taxação")'
const QUERY = process.env.X_BUSCA_QUERY || `${TEMAS} lang:pt -is:retweet -is:reply -is:quote`

const enc = (s) => encodeURIComponent(s).replace(/[!'()*]/g, (c) => '%' + c.charCodeAt(0).toString(16).toUpperCase())
function auth(method, base, query) {
  const o = { oauth_consumer_key: X_API_KEY, oauth_nonce: randomBytes(16).toString('hex'), oauth_signature_method: 'HMAC-SHA1',
    oauth_timestamp: String(Math.floor(Date.now() / 1000)), oauth_token: X_ACCESS_TOKEN, oauth_version: '1.0' }
  const all = { ...o, ...query }
  const params = Object.keys(all).sort().map((k) => `${enc(k)}=${enc(all[k])}`).join('&')
  o.oauth_signature = createHmac('sha1', `${enc(X_API_SECRET)}&${enc(X_ACCESS_SECRET)}`).update([method, enc(base), enc(params)].join('&')).digest('base64')
  return 'OAuth ' + Object.keys(o).sort().map((k) => `${enc(k)}="${enc(o[k])}"`).join(', ')
}
if (!X_API_KEY) { console.log('Credenciais do X não definidas: busca não feita.'); process.exit(0) }

const base = 'https://api.x.com/2/tweets/search/recent'
const query = {
  query: QUERY, max_results: String(MAX), sort_order: 'relevancy',
  start_time: new Date(Date.now() - 24 * 3600e3).toISOString().replace(/\.\d+Z$/, 'Z'),
  'tweet.fields': 'created_at,public_metrics,author_id,conversation_id,reply_settings',
  expansions: 'author_id', 'user.fields': 'username,name,public_metrics,verified',
}
const res = await fetch(`${base}?${new URLSearchParams(query)}`, { headers: { Authorization: auth('GET', base, query) } })
const body = await res.json().catch(() => ({}))
if (!res.ok) { console.log(`Busca falhou: HTTP ${res.status} ${JSON.stringify(body).slice(0, 300)}`); process.exit(1) }
const users = Object.fromEntries((body.includes?.users || []).map((u) => [u.id, u]))
const posts = (body.data || []).map((t) => {
  const u = users[t.author_id] || {}, m = t.public_metrics || {}
  return { id: t.id, url: `https://x.com/${u.username || 'i'}/status/${t.id}`, autor: u.username, nome: u.name,
    seguidores: u.public_metrics?.followers_count ?? null, criado: t.created_at, quemResponde: t.reply_settings,
    curtidas: m.like_count, respostas: m.reply_count, reposts: m.retweet_count, texto: t.text }
}).filter((p) => p.quemResponde === 'everyone')
  .sort((a, b) => (b.curtidas + 3 * b.respostas + 2 * b.reposts) - (a.curtidas + 3 * a.respostas + 2 * a.reposts))
await writeFile(OUT, JSON.stringify({ buscadoEm: new Date().toISOString(), query: QUERY, posts }, null, 2) + '\n')
console.log(`busca.json: ${posts.length} post(s) abertos a resposta, de ${body.meta?.result_count ?? 0} lidos.`)
