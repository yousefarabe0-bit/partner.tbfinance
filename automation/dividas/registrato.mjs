// Leitor do "Relatório de Empréstimos e Financiamentos (SCR)" do Registrato (PDF que o cliente envia).
// Usa pdftotext -layout e lê os valores pela posição das colunas do cabeçalho.
// Confere a soma das instituições com os totais do mês: se não bater, falha (nada de número inventado).
import { execFileSync } from 'node:child_process'

const COLUNAS = [
  { chave: 'emDia', rotulo: 'Em dia' },
  { chave: 'vencida', rotulo: 'Vencida' },
  { chave: 'aLiberar', rotulo: 'Crédito a liberar' },
  { chave: 'coobrigacoes', rotulo: 'Coobrigações' },
  { chave: 'limites', rotulo: 'Limites de crédito' },
]
const VALOR = /R\$\s*[\d.]+,\d{2}/g
const num = (s) => Number(s.replace(/R\$\s*/, '').replace(/\./g, '').replace(',', '.'))
const cents = (n) => Math.round(n * 100)

export function lerRegistrato(arquivoPdf) {
  const texto = execFileSync('pdftotext', ['-layout', arquivoPdf, '-'], { encoding: 'utf8', maxBuffer: 64 << 20 })
  return interpretarTexto(texto)
}

export function interpretarTexto(texto) {
  if (!/Relat[oó]rio de Empr[eé]stimos e Financiamentos \(SCR\)/.test(texto)) throw new Error('o PDF não é o Relatório de Empréstimos e Financiamentos (SCR) do Registrato')
  const titular = texto.match(/Nome:\s*(.+?)\s*$/m)?.[1]
  const documento = (texto.match(/CPF\/CNPJ:\s*([\d./-]+)/)?.[1] ?? '').replace(/\D/g, '')
  const periodo = texto.match(/Per[ií]odo pesquisado:\s*(\S+)\s*a\s*(\S+)/)
  const emitido = texto.match(/em (\d{2}\/\d{2}\/\d{4} \d{2}:\d{2})/)?.[1]
  const autenticacao = texto.match(/c[oó]digo\s+([A-Z0-9-]+)/)?.[1]

  const meses = [] // [{ mes, totais, instituicoes: [{ nome, linhas: [{ categoria, modalidade, valores }] }] }]
  let mes, inst, categoria, cab = null
  for (const linha of texto.split('\n')) {
    if (/Em dia\s+Vencida/.test(linha)) { // cabeçalho de colunas (muda de posição a cada página)
      cab = COLUNAS.map((c) => { const i = linha.indexOf(c.rotulo); return { ...c, centro: i + c.rotulo.length / 2 } }).filter((c) => c.centro >= 0)
      continue
    }
    if (/^\s*(Relat[oó]rio|P[aá]gina|Nome:|CPF\/CNPJ:|Per[ií]odo|Institui[cç][aã]o\s*$|Relat[oó]rio emitido|Importante|•)/.test(linha) || /Dívidas\s+Outros compromissos/.test(linha)) continue
    const valores = [...linha.matchAll(VALOR)]
    const rotulo = (valores.length ? linha.slice(0, valores[0].index) : linha).trim()
    const vals = {}
    for (const v of valores) {
      if (!cab) throw new Error('valor antes do cabeçalho de colunas: layout do PDF mudou')
      const centro = v.index + v[0].length / 2
      const col = cab.reduce((a, c) => (Math.abs(c.centro - centro) < Math.abs(a.centro - centro) ? c : a))
      if (vals[col.chave] !== undefined) throw new Error(`dois valores na mesma coluna na linha "${linha.trim()}": layout do PDF mudou`)
      vals[col.chave] = num(v[0])
    }
    const m = rotulo.match(/^M[eê]s de refer[eê]ncia:\s*(\d{2}\/\d{4})/)
    if (m) { mes = { mes: m[1], totais: vals, instituicoes: [] }; meses.push(mes); inst = categoria = undefined; continue }
    if (!rotulo) { if (valores.length) throw new Error(`valor sem rótulo: "${linha.trim()}"`); continue }
    if (!mes) continue
    if (rotulo === rotulo.toUpperCase() && /[A-Z]/.test(rotulo)) { inst = { nome: rotulo, valores: vals, linhas: [] }; mes.instituicoes.push(inst); categoria = undefined; continue }
    if (!inst) throw new Error(`linha fora de instituição: "${linha.trim()}"`)
    if (!valores.length) { categoria = rotulo; continue }
    inst.linhas.push({ categoria, modalidade: rotulo, valores: vals })
  }
  if (!meses.length) throw new Error('nenhum "Mês de referência" encontrado no PDF')

  // Conferência: soma das modalidades = linha da instituição; soma das instituições = total do mês.
  for (const mm of meses) for (const c of COLUNAS) {
    const totalMes = cents(mm.totais[c.chave] ?? 0)
    const somaInst = mm.instituicoes.reduce((a, i) => a + cents(i.valores[c.chave] ?? 0), 0)
    if (totalMes !== somaInst) throw new Error(`${mm.mes}, coluna "${c.rotulo}": total do mês ${totalMes / 100} ≠ soma dos bancos ${somaInst / 100}. Leitura não confiável`)
    for (const i of mm.instituicoes) {
      const somaLinhas = i.linhas.reduce((a, l) => a + cents(l.valores[c.chave] ?? 0), 0)
      if (somaLinhas !== cents(i.valores[c.chave] ?? 0)) throw new Error(`${mm.mes}, ${i.nome}, coluna "${c.rotulo}": soma das modalidades ≠ valor do banco. Leitura não confiável`)
    }
  }
  return { titular, documento, periodo: periodo ? `${periodo[1]} a ${periodo[2]}` : undefined, emitido, autenticacao, meses }
}

const mesNum = (mmaaaa) => { const [m, a] = mmaaaa.split('/').map(Number); return a * 12 + m }

// Fonte para o consulta.mjs. Usa o mês de referência mais recente do relatório.
export function fonteRegistrato(arquivoPdf) {
  return async ({ doc }) => {
    const r = lerRegistrato(arquivoPdf)
    if (r.documento !== doc) throw new Error(`o PDF é do documento ${r.documento}, não de ${doc}`)
    const mm = r.meses.reduce((a, b) => (mesNum(b.mes) > mesNum(a.mes) ? b : a))
    const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
    const dividas = []
    const avisos = []
    for (const i of mm.instituicoes) for (const l of i.linhas) {
      const emDia = l.valores.emDia ?? 0
      const vencida = l.valores.vencida ?? 0
      if (emDia + vencida > 0) dividas.push({
        fonte: 'SCR/Registrato', credor: `${i.nome}: ${l.modalidade}`, identificador: '—', devedor: r.titular ?? '—',
        situacao: vencida && emDia ? `vencida ${brl(vencida)} + em dia ${brl(emDia)}` : vencida ? 'VENCIDA (+14 dias)' : 'em dia',
        data: `ref. ${mm.mes}`, valor: emDia + vencida, vencida,
      })
      if (l.valores.limites) avisos.push(`Registrato: limite de crédito não usado em ${i.nome} (${l.modalidade}): ${brl(l.valores.limites)}. Não é dívida.`)
      if (l.valores.coobrigacoes) avisos.push(`Registrato: coobrigação (aval/fiança) em ${i.nome} (${l.modalidade}): ${brl(l.valores.coobrigacoes)}. Pode virar dívida se o devedor principal não pagar.`)
      if (l.valores.aLiberar) avisos.push(`Registrato: crédito a liberar em ${i.nome} (${l.modalidade}): ${brl(l.valores.aLiberar)}.`)
    }
    const t = mm.totais
    avisos.unshift(`Registrato (ref. ${mm.mes}, emitido ${r.emitido ?? '?'}, autenticação ${r.autenticacao ?? '?'}): em dia ${brl(t.emDia ?? 0)}, vencida ${brl(t.vencida ?? 0)}. O SCR mostra o saldo informado pelo banco no fim do mês; o valor para quitação é outro (pedir ao banco).`)
    const meses = (new Date().getFullYear() * 12 + new Date().getMonth() + 1) - mesNum(mm.mes)
    if (meses > 3) avisos.push(`Registrato com referência ${mm.mes}: tem ${meses} meses. Peça um relatório mais recente.`)
    return { dividas, avisos, detalhe: `ref. ${mm.mes}, ${mm.instituicoes.length} instituição(ões)` }
  }
}
