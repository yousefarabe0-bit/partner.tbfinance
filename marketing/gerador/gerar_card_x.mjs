#!/usr/bin/env node
// gerar_card_x.mjs (2026-12-14): imagem 1600x900 dos posts de notícia do X (@YousefMAmer_), estilo "plantão".
// Pedido do Yousef em 14/12: 10 notícias por dia no X, cada uma com imagem do assunto e chamada forte.
// Uso: NODE_PATH=$HOME/ferramentas-redes/node_modules node marketing/gerador/gerar_card_x.mjs spec.json saida.jpg
// spec.json: {
//   "selo": "URGENTE" | "ALERTA" | "AGORA" | "ATENÇÃO",
//   "tema": "CRIPTO" | "EUA" | "BRASIL" | "MERCADO" | "INVESTIMENTOS" | "CONTABILIDADE" | "MUNDO",
//   "titulo": "BITCOIN CAI 5% APÓS FALA DO FED",   (até ~70 caracteres, em maiúsculas)
//   "numero": "-5%",            (opcional: o número que resume a notícia)
//   "sinal": "queda" | "alta" | "neutro",
//   "linha": "Menor preço em 3 semanas; investidor teme juro alto por mais tempo",  (até ~110 caracteres)
//   "fonte": "Reuters", "data": "14/12/2026"
// }
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'
const require = createRequire(import.meta.url)
const { chromium } = require('playwright')

const [specFile, out] = process.argv.slice(2)
if (!specFile || !out) { console.error('uso: gerar_card_x.mjs spec.json saida.jpg'); process.exit(64) }
const s = JSON.parse(readFileSync(specFile, 'utf8'))
for (const k of ['selo', 'tema', 'titulo', 'linha', 'fonte', 'data']) if (!s[k]) { console.error(`spec sem ${k}`); process.exit(65) }
if (s.titulo.length > 80) { console.error(`titulo com ${s.titulo.length} caracteres (máximo 80)`); process.exit(65) }
if (s.linha.length > 130) { console.error(`linha com ${s.linha.length} caracteres (máximo 130)`); process.exit(65) }

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const cor = { queda: '#FF3B3B', alta: '#22D37A', neutro: '#FFC53D' }[s.sinal || 'neutro'] || '#FFC53D'
const seta = { queda: '▼', alta: '▲' }[s.sinal] || ''
const tamTitulo = s.titulo.length > 55 ? 76 : s.titulo.length > 35 ? 90 : 104

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1600px;height:900px;background:#0B0F14;font-family:'Inter','Helvetica Neue',Arial,sans-serif;color:#fff;overflow:hidden;position:relative}
.grade{position:absolute;inset:0;background-image:linear-gradient(rgba(255,255,255,.035) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.035) 1px,transparent 1px);background-size:64px 64px}
.brilho{position:absolute;right:-200px;top:-200px;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,${cor}33 0%,transparent 65%)}
.faixa{position:absolute;left:0;top:0;right:0;height:14px;background:${cor}}
.topo{position:absolute;left:90px;top:84px;display:flex;gap:22px;align-items:center}
.selo{background:#E10600;color:#fff;font-weight:900;font-size:40px;letter-spacing:3px;padding:12px 28px;border-radius:8px;display:flex;align-items:center;gap:16px}
.ponto{width:18px;height:18px;border-radius:50%;background:#fff;box-shadow:0 0 0 6px rgba(255,255,255,.25)}
.tema{border:3px solid rgba(255,255,255,.55);color:#fff;font-weight:800;font-size:32px;letter-spacing:4px;padding:10px 24px;border-radius:8px}
.titulo{position:absolute;left:90px;top:220px;width:${s.numero ? 1000 : 1420}px;font-weight:900;font-size:${tamTitulo}px;line-height:1.04;letter-spacing:-1px;text-transform:uppercase}
.numero{position:absolute;right:90px;top:250px;width:420px;text-align:right;font-weight:900;font-size:150px;line-height:1;color:${cor};letter-spacing:-4px}
.numero small{display:block;font-size:64px;margin-bottom:8px}
.linha{position:absolute;left:90px;bottom:170px;width:1420px;font-size:38px;line-height:1.3;color:#C9D1D9;font-weight:500;border-left:8px solid ${cor};padding-left:28px}
.rodape{position:absolute;left:90px;right:90px;bottom:64px;display:flex;justify-content:space-between;font-size:28px;color:#8B98A5;font-weight:600}
.rodape b{color:#fff}
</style></head><body>
<div class="grade"></div><div class="brilho"></div><div class="faixa"></div>
<div class="topo"><div class="selo"><span class="ponto"></span>${esc(s.selo)}</div><div class="tema">${esc(s.tema)}</div></div>
<div class="titulo">${esc(s.titulo)}</div>
${s.numero ? `<div class="numero"><small>${seta}</small>${esc(s.numero)}</div>` : ''}
<div class="linha">${esc(s.linha)}</div>
<div class="rodape"><span><b>@YousefMAmer_</b></span><span>Fonte: ${esc(s.fonte)} · ${esc(s.data)}</span></div>
</body></html>`

const b = await chromium.launch()
const p = await b.newPage({ viewport: { width: 1600, height: 900 } })
await p.setContent(html, { waitUntil: 'load' })
await p.waitForTimeout(200)
// o título não pode estourar para cima da linha de contexto
const caixa = await p.evaluate(() => { const e = document.querySelector('.titulo'); const t = e.getBoundingClientRect(); const l = document.querySelector('.linha').getBoundingClientRect(); return { fim: t.bottom, linha: l.top, largo: e.scrollWidth > e.clientWidth + 2 } })
if (caixa.largo || caixa.fim > caixa.linha - 20) { await b.close(); console.error('título grande demais: encurte o titulo'); process.exit(66) }
await p.screenshot({ path: path.resolve(out), type: 'jpeg', quality: 90 })
await b.close()
console.log(`ok ${out}`)
