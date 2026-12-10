#!/usr/bin/env node
// Baixa os stories ativos (últimas 24 h) do @yousefameroficial pela API oficial e grava cada um cifrado
// (openssl aes-256-cbc com chave aleatória por arquivo; a chave vai cifrada com a chave pública do servidor,
// stories-pub.pem: só o servidor do brain abre) em stories-out/. O repositório é público:
// nada de link, legenda ou mídia vai para o log ou para o git, só id, tipo e horário. 2026-12-10.
import { mkdir, writeFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { randomBytes } from 'node:crypto'
import path from 'node:path'

const API = 'https://graph.facebook.com/v23.0'
const OUT = process.env.STORIES_OUT || 'stories-out'
const token = process.env.IG_PESSOAL_TOKEN
const userId = process.env.IG_PESSOAL_USER_ID
const PUB = path.join(path.dirname(new URL(import.meta.url).pathname), 'stories-pub.pem')
if (!token || !userId) { console.error('falta IG_PESSOAL_TOKEN ou IG_PESSOAL_USER_ID'); process.exit(1) }

async function get(endpoint, params = {}) {
  const url = new URL(`${API}/${endpoint}`)
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, String(v))
  url.searchParams.set('access_token', token)
  const res = await fetch(url)
  const data = await res.json().catch(() => ({}))
  if (!res.ok || data.error) throw new Error(data.error?.message || res.statusText)
  return data
}

await mkdir(OUT, { recursive: true })
const { data = [] } = await get(`${userId}/stories`, { fields: 'id,media_type,media_url,timestamp' })
const lista = []
for (const s of data) {
  console.log(`story ${s.id} ${s.media_type} ${s.timestamp}`)
  if (!s.media_url) continue
  const res = await fetch(s.media_url)
  if (!res.ok) { console.log(`   download falhou: HTTP ${res.status}`); continue }
  const ext = s.media_type === 'VIDEO' ? 'mp4' : 'jpg'
  const claro = path.join(OUT, `${s.id}.${ext}`)
  await writeFile(claro, Buffer.from(await res.arrayBuffer()))
  const chave = path.join(OUT, `${s.id}.chave`)
  await writeFile(chave, randomBytes(32).toString('hex'))
  execFileSync('openssl', ['enc', '-aes-256-cbc', '-pbkdf2', '-salt', '-in', claro, '-out', claro + '.enc', '-pass', `file:${chave}`])
  execFileSync('openssl', ['pkeyutl', '-encrypt', '-pubin', '-inkey', PUB, '-pkeyopt', 'rsa_padding_mode:oaep', '-in', chave, '-out', chave + '.enc'])
  execFileSync('rm', ['-f', claro, chave])
  lista.push({ id: s.id, tipo: s.media_type, quando: s.timestamp, arquivo: path.basename(claro) + '.enc' })
}
await writeFile(path.join(OUT, 'lista.json'), JSON.stringify(lista, null, 1))
console.log(`${lista.length} story(s) baixado(s) e cifrado(s)`)
