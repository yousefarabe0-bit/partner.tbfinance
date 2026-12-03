"""Gera um carrossel no formato "thread do X" para o perfil do Yousef (quarta-feira e posts explicativos).

Uso: python3 gerar_thread.py spec.json pasta_saida
Spec: {"slides": ["texto do 1º post", "texto do 2º", ...]}
Cada texto aceita **negrito**, *destaque laranja* e quebras de linha (\n). Uma linha que começa com "- " vira item de lista.
Saída: pasta_saida/slides/NN.html (1080x1350). Renderizar com $S/shotthread.cjs ou equivalente.
"""
import html, json, os, shutil, sys

AQUI = os.path.dirname(os.path.abspath(__file__))
AVATAR = os.path.join(AQUI, '..', 'yousef', 'threads', 'avatar.jpg')

CSS = '''
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1350px;background:#fff;font-family:'Inter','Helvetica Neue',Arial,sans-serif;color:#0F1419;position:relative;overflow:hidden}
.wrap{position:absolute;left:90px;right:90px;top:50%;transform:translateY(-50%)}
.head{display:flex;align-items:center;gap:26px;margin-bottom:40px}
.head img{width:118px;height:118px;border-radius:50%;object-fit:cover}
.nome{font-size:40px;font-weight:800;display:flex;align-items:center;gap:10px}
.nome svg{width:38px;height:38px}
.user{font-size:34px;color:#536471;margin-top:4px}
.txt{font-size:var(--fs);line-height:1.38;letter-spacing:-.005em}
.txt p{margin-bottom:.7em}.txt p:last-child{margin-bottom:0}
.txt b{font-weight:800}.or{color:#E8440A;font-weight:800}
.txt ul{list-style:none;margin:.2em 0 .7em}.txt li{padding-left:1.1em;position:relative;margin-bottom:.25em}
.txt li:before{content:'→';position:absolute;left:0;color:#E8440A;font-weight:900}
.pg{position:absolute;right:90px;bottom:60px;font-size:28px;color:#8B98A5;font-weight:600}
.swipe{position:absolute;left:90px;bottom:60px;font-size:26px;font-weight:800;letter-spacing:.12em;color:#E8440A}
.fio{position:absolute;left:148px;top:0;width:4px;height:calc(50% - 400px);background:#CFD9DE}
'''

SELO = '<svg viewBox="0 0 24 24"><path fill="#1D9BF0" d="M22.25 12c0-1.43-.88-2.67-2.19-3.34.46-1.39.2-2.9-.81-3.91s-2.52-1.27-3.91-.81c-.66-1.31-1.91-2.19-3.34-2.19s-2.67.88-3.33 2.19c-1.4-.46-2.91-.2-3.92.81s-1.26 2.52-.8 3.91C2.63 9.33 1.75 10.57 1.75 12s.88 2.67 2.19 3.34c-.46 1.39-.2 2.9.81 3.91s2.52 1.26 3.91.81c.67 1.31 1.91 2.19 3.34 2.19s2.68-.88 3.34-2.19c1.39.46 2.9.2 3.91-.81s1.27-2.52.81-3.91c1.31-.67 2.19-1.91 2.19-3.34zm-11.71 4.2L6.8 12.46l1.41-1.42 2.26 2.26 4.8-5.23 1.47 1.36-6.2 6.77z"/></svg>'


def fmt(linha):
    t = html.escape(linha)
    partes = t.split('**')
    t = ''.join(p if k % 2 == 0 else f'<b>{p}</b>' for k, p in enumerate(partes))
    partes = t.split('*')
    return ''.join(p if k % 2 == 0 else f'<span class="or">{p}</span>' for k, p in enumerate(partes))


def corpo(texto):
    out, lista = [], []
    for bloco in texto.split('\n\n'):
        for linha in bloco.split('\n'):
            if linha.startswith('- '):
                lista.append(f'<li>{fmt(linha[2:])}</li>')
                continue
            if lista:
                out.append('<ul>' + ''.join(lista) + '</ul>'); lista = []
            if linha.strip():
                out.append(f'<p>{fmt(linha)}</p>')
        if lista:
            out.append('<ul>' + ''.join(lista) + '</ul>'); lista = []
    return ''.join(out)


def tamanho(texto):
    n = len(texto) + 40 * texto.count('\n')
    return 62 if n < 230 else 56 if n < 330 else 51 if n < 430 else 46


def main(spec_path, saida):
    spec = json.load(open(spec_path, encoding='utf8'))
    slides = spec['slides']
    pasta = os.path.join(saida, 'slides')
    os.makedirs(pasta, exist_ok=True)
    shutil.copy(AVATAR, os.path.join(pasta, 'avatar.jpg'))
    total = len(slides)
    for i, texto in enumerate(slides, 1):
        fio = '<div class="fio"></div>' if i > 1 else ''
        rodape = '<div class="swipe">ARRASTE →</div>' if i == 1 else ''
        doc = f'''<html><head><meta charset="utf-8"><style>{CSS}</style></head><body>{fio}
<div class="wrap"><div class="head"><img src="avatar.jpg"><div><div class="nome">Yousef Amer</div><div class="user">@YousefMAmer_</div></div></div>
<div class="txt" style="--fs:{tamanho(texto)}px">{corpo(texto)}</div></div>{rodape}<div class="pg">{i}/{total}</div></body></html>'''
        open(os.path.join(pasta, f'{i:02d}.html'), 'w', encoding='utf8').write(doc)
    print(f'{total} slides em {pasta}')


if __name__ == '__main__':
    main(*sys.argv[1:3])
