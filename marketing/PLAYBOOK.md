# Manual de operação: Instagram @tbfinance_ e @yousefameroficial

Este é o manual que as tarefas agendadas seguem. Ele resume tudo o que foi combinado com o Yousef.
Repositório: `yousefarabe0-bit/partner.tbfinance` (público). **Pode enviar direto para a `main`**
(autorizado pelo Yousef para conteúdo: `automation/instagram/posts.json`, imagens e documentos de `marketing/`).
Não mexer no código do site (`src/`).

## 1. Papel de cada um
- **Yousef:** grava os vídeos e joga nas pastas do Drive; aprova a semana por e-mail.
- **Claude:** pesquisa as notícias, monta o cronograma semanal, cria os carrosséis e as capas, coloca na fila,
  acompanha a publicação e organiza o Drive.

## 2. Ritmo semanal (semana de quarta a terça, horário de Brasília)
| Quando | O quê |
|---|---|
| **Domingo ~18h** | E-mail para **contato@tbfinance.com.br** com a semana: calendário, prévia de todos os carrosséis e a lista dos vídeos (com a capa). Os posts já entram na fila da `main`. |
| **Até segunda 8h** | O Yousef responde. Sem resposta, **o agente aprova sozinho e tudo sai como planejado** (antes: até terça 18h, até 2026-12-09). |
| **Segunda 8h** | Ler a resposta no Gmail e aplicar os ajustes (trocar, remover ou editar posts da fila). |
| **Todo dia ~20h30** | Conferir as publicações do dia, mover os vídeos publicados para "Postados" no Drive e corrigir falhas. Se algo falhou, avisar por e-mail. |

## 3. Volume por semana
- **@tbfinance_: 1 post por dia às 12h**, **2 vídeos por semana** + o motivacional de domingo (decidido em 09/12/2026; antes: 4 vídeos por semana, de 03/12 até 09/12).

  | Dia | Formato |
  |---|---|
  | Seg | A notícia da semana que mexe no bolso (1 carrossel) |
  | Ter | **Vídeo 1:** depoimento de cliente real — **CTA para agendar** |
  | Qua | Carrossel educativo (como funciona a negociação, mito ou verdade, o que acontece se parar de pagar) |
  | Qui | **Vídeo 2:** conteúdo (Fala Founder, Entrevista, Vídeo com conteúdo) |
  | Sex | Caso real em números (carrossel, sem nome do cliente) — **CTA para agendar** (até ter os casos: carrossel de notícia ou assunto relevante da semana, nunca vídeo) |
  | Sáb | Carrossel de notícia ou assunto relevante da semana (diferente do de segunda) |
  | Dom | Vídeo motivacional (sequência abaixo) |

- **Vídeos motivacionais (decidido em 09/12/2026):** 30 vídeos legendados em PT na pasta Drive "Pastas > Motivacional"
  (`17V1uSLFZgHBY9WPuiXQiH5iKWiJITda0`), nomes `01_...mp4` a `30_...mp4`. Um por semana em cada conta, na ordem:
  - **@yousefameroficial, segunda 12h: do 01 ao 30** (semana 1 = 01, semana 2 = 02...).
  - **@tbfinance_, domingo 12h: do 30 ao 01** (semana 1 = 30, semana 2 = 29...).
  - O mesmo vídeo sair nas duas contas em semanas diferentes é permitido (um não anula o outro). São 30 semanas de estoque.
  - Cada post com **capa nova** (1080x1920, quadro do vídeo + nome da pessoa e a ideia central) e **legenda própria** (a lição ligada a
    finanças e disciplina, crédito de quem fala, CTA de comentário da seção 4). Controle de qual número já saiu em cada conta:
    `marketing/motivacionais/sequencia.json` (criar na primeira vez: `{"yousef": proximo, "tb": proximo}`).
  - Enquanto a pasta do Drive estiver vazia, o dia sai com frase em imagem (como antes) e o resumo avisa que faltam os vídeos no Drive.

  - **Vídeo que já foi postado não se usa de novo** (decidido em 09/12/2026; antes: podia repetir depois de 60 dias com capa e legenda
    novas, de 03/12 até 09/12). Fica na "Postados" da pasta dele. Antes de escolher um vídeo, confira em `published.json` e na pasta.
    Exceção: os 30 motivacionais, que saem uma vez em cada conta pela sequência acima.

- **@yousefameroficial: 1 post por dia** (decidido em 03/12, depois da análise de engajamento). Às **12h**; domingo às **10h**.
  O perfil do Yousef **não posta notícia**: notícia fica na TB, no X e no Threads.

  | Dia | Formato |
  |---|---|
  | Seg | Vídeo motivacional (sequência do 01 ao 30, ver acima) |
  | Ter | Vídeo de conteúdo do Yousef (já gravado) |
  | Qua | **Carrossel estilo thread do X** explicando algo de verdade (nada raso): "como os bancos analisam seu crédito", "como evoluir na carreira", "Bitcoin acabou? te explico", "como juntar R$ X mil em 2027" |
  | Qui | Vídeo de conteúdo do Yousef (já gravado) |
  | Sex | **Aula na TV**: o Yousef explicando um assunto com slides na TV (pasta Drive "Aula na TV", seção 6), um por sexta, do menor número para o maior (CTA de agendar). Acabou o estoque: carrossel de caso real em números, sem nome do cliente, com CTA de agendar (decidido em 10/12/2026; antes: "reel estilo lousa" sem pasta própria) |
  | Sáb | Corte de reunião com cliente (sequência de cortes abaixo) |
  | Seg 15h | **Segundo corte de reunião da semana** (sequência abaixo), além do motivacional das 12h (decidido em 10/12/2026) |
  | Dom | Frase da semana (imagem única) |
  | Qua, Sex e Dom 15h30 | **Caixinha de perguntas**: segundo vídeo do dia, o Yousef respondendo caixinha nos stories (decidido em 10/12/2026). Os stories são puxados sozinhos a cada 3 h (workflow instagram-stories + servidor), a Feiticeira edita e entrega na pasta Caixinha de perguntas; o Homem-Aranha agenda do mais antigo para o mais novo, um por horário. Sem estoque, o horário fica vazio. |

  - CTA de palavra-chave só na **terça e na sexta**. Nos outros dias, pergunta aberta para puxar comentário.
  - **19h é do Yousef:** o extra das 19h ele publica sozinho, quando quiser. O agente não agenda nada às 19h no @yousefameroficial (decidido em 10/12/2026; antes: o agente agendava o extra das 19h).
  - **Ter e Qui, vídeo de conteúdo:** primeiro os vídeos novos que a Feiticeira entregar com `"urgente": true` (assunto do momento, gravado para sair logo: entra no primeiro horário livre de terça ou quinta, empurrando o de estoque para a frente), depois os outros novos, por último o estoque antigo do Drive, que pode esperar.

- **Sequência dos cortes de reunião (decidido em 10/12/2026):** os cortes da pasta Cortes Reuniões são numerados (`NN_tipo_...mp4`). Todos os 55 primeiros têm autorização do cliente confirmada.
  - **@yousefameroficial (sábado 12h e segunda 15h): do 01 para cima.** **@tbfinance_ (terça 12h): do 55 para baixo.**
  - Quando as duas sequências se encontrarem, nenhuma repete o que a outra já postou: as duas passam para os cortes novos (56 em diante), na ordem em que a Feiticeira entregar, alternando entre as contas.
  - Todos os 55 cortes estão liberados: os clientes assinaram autorização de imagem (decisão do Yousef em 10/12/2026). Não reeditar, postar como estão. (antes: 36 recusados por nome na tela, de 10/12 a 10/12/2026)
  - Controle em `marketing/cortes/sequencia.json` (`{"yousef": proximo, "tb": proximo, "postados": {"NN": "conta"}}`). Corte com `autorizacao_cliente` diferente de `confirmada` não sai e entra no e-mail da semana para o Yousef confirmar.
  - Thread: gerar com `marketing/gerador/gerar_thread.py spec.json pasta` (spec em `marketing/gerador/specs/thread-*.json`),
    renderizar em 1080x1350 e salvar em `marketing/yousef/threads/<data>-<tema>/jpg`. Até ~9 slides, texto conferido e sem recomendar ativo.
  - Frase da semana: `marketing/yousef/frases/<data>/`, frase original do Yousef.
  - Foto do Yousef nos posts estáticos: **sempre a foto de perfil do Instagram** (`marketing/yousef/threads/avatar.jpg`, tirada via API).
    Nunca usar frame de vídeo (sai de olho fechado).
- **Sem collab** (decidido em 03/12): nada sai mais com `"collab"`. Vídeos das pastas de collab vão só para o @tbfinance_.

## 4. Regras de conteúdo
- **Todo post de imagem é carrossel**, e o **último slide é sempre o CTA**.
- **CTA de comentário em toda legenda**, alternando, nunca o mesmo duas vezes seguidas no mesmo perfil:
  - **DESTRAVA**: aula grátis sobre organização financeira e negociação de dívidas com até 90% de desconto
  - **EBOOK**: e-book de organização financeira e liquidação de dívidas
  - **PLANILHA**: planilha de organização financeira pessoal e negociação de dívidas
  - **AGENDA**: agendamento do diagnóstico (automação confirmada pelo Yousef em 02/12; usada no REELS_08 consignado)
  (As respostas automáticas já rodam no Meta Business Suite: usar a palavra exata.)
- **Notícia + analogia (estilo G4 Educação):** pegar as notícias mais fortes da semana em **negócios e investimentos**
  e montar uma analogia com **finanças pessoais e dívidas**. Capa com **foto da pessoa envolvida** na notícia.
- **Fotos:** só com licença livre (CC0, CC BY, CC BY-SA). Buscar no Wikimedia Commons, um pedido por vez e com pausa
  (usar miniaturas de 960px). **Crédito no slide e na legenda.** Registrar em `marketing/fotos-noticias/CREDITOS.md`.
  Nunca usar foto de pessoa pública no slide de oferta da TB. Se não tiver como confirmar o cargo atual da pessoa, não usar a foto.
- **Fotos do Yousef:** usar só na capa. Nos slides internos, tipografia (quadros de vídeo em 720p ficam ruins).
- **Todo número tem fonte** no slide e na legenda. Conferir a data (não usar dado antigo como se fosse novo).
- **Nunca** apresentar como dica pública deixar de pagar dívida de propósito.
- **Não publicar o nome de clientes** que ainda não apareceram no Instagram em documentos do repositório (ele é público).

## 5. Visual
- Paleta: laranja `#E8440A`, preto `#0F0F0F`, off-white `#F4F2EE`. Fonte: Inter.
- Gerador de carrossel: `marketing/gerador/gerar_carrossel.py` + um spec JSON (exemplos em `marketing/gerador/specs/`).
  Renderizar com `marketing/tbfinance/render/render.cjs` e converter para **JPG** (o Instagram só aceita JPEG).
- Capas de reels: 1080x1920 com um quadro do próprio vídeo, etiqueta e título (exemplos em
  `marketing/reels/2026-11-semana01/capas-html/`). Texto dentro da área central 3:4.
- Sempre conferir a imagem renderizada antes de colocar na fila.

### Padrão de qualidade das fotos (desde 17/11, pedido do Yousef: nível G4 Educação)
- **Foto em tela cheia em todos os slides**, não só na capa: foto ocupando o slide inteiro, degradê escuro só onde fica o texto.
  Slide só de tipografia apenas quando o slide for um número/gráfico.
- **Resolução mínima:** a foto precisa ter pelo menos **1350 px de altura útil** depois do corte (nada de miniatura de 960 px
  nem quadro de vídeo em 720p). Baixar o arquivo original do Wikimedia Commons, não a miniatura.
- **Fontes com licença e boa qualidade**, nesta ordem: Agência Brasil (CC BY), Flickr oficial do governo (Planalto, Senado,
  Câmara, STF, Fazenda), Wikimedia Commons (original), kits de imprensa das empresas (uso editorial), Unsplash/Pexels para cenas.
  Nunca copiar fotos de outros perfis (G4 inclusive): eles pagam bancos de imagem.
- **Uma foto diferente por slide** quando possível: pessoa, produto, lugar, contexto. Rosto nunca coberto pelo texto.
- **Tratamento igual em todas:** leve correção de cor, nitidez, granulação sutil, para o carrossel parecer uma peça só.
- Renderizar em 2x e reduzir para 1080x1350 (texto mais nítido). Conferir cada slide ampliado antes de pôr na fila.

## 6. Drive
- **Organização (09/12/2026, pedido do Yousef: sem pasta repetida):** tudo direto dentro de **"Pastas"** (`1W3rI1OrH366tjGKmNqTMII6XXWK39UMU`).
  As pastas "Yousef" e "TB Finance" criadas em 03/12 estavam vazias (os vídeos nunca saíram das pastas antigas, porque o conector
  não move arquivos que não criou) e foram para a lixeira (antes: organização em "Yousef" e "TB Finance", de 03/12 até 09/12).
  - Só TB: **Depoimentos Clientes**, **Influenciadores**, **Fala Founder**, **Entrevista**, **Vídeo com conteúdo**.
  - Só Yousef: **Aula na TV** (`1ymgAFgxlKhqZhiS0Ro82r3UuDPjDtgfF`, criada em 10/12/2026 a pedido do Yousef: ele explicando com slides na TV, sai toda sexta), **Exclusivo Yousef** (vídeo de conteúdo do Yousef falando para a câmera, terça e quinta), **Caixinha de perguntas**, **Analisando Financeiro** (`1SHhBK_i7NX30xz0ZWm1M7CPx1G_ra6b_`).
  - As duas contas: **Motivacional** (`17V1uSLFZgHBY9WPuiXQiH5iKWiJITda0`, sequência da seção 3).
  - Cada uma tem **"Postados"** dentro. O robô registra o que saiu em `published.json` e avisa no resumo o que mover
    (a equipe move à mão: o conector não move os vídeos antigos).
  - **Vídeos da Feiticeira Escarlate** (agente de vídeo, desde 09/12/2026) têm prioridade sobre os antigos. Ela entrega cada vídeo na pasta do tipo dele e registra na fila `~/video/entregas.json` do servidor.
    - **Cortes Reuniões** (`1ygwUpBRDXFtlPc48m5b8FhvkHkvYjKjk`): reels de reunião com cliente. As duas contas, pela sequência de cortes da seção 3 (antes: só TB, depoimento na terça e jogada ou fala na quinta, até 10/12/2026).
      Só sai corte com autorização do cliente confirmada na fila; o que estiver pendente entra no e-mail da semana com "corte de reunião com cliente: confirmar autorização".
    - Brutos editados: na pasta do tipo (Vídeo com conteúdo, Fala Founder, Aula na TV, Exclusivo Yousef, Caixinha, Analisando Financeiro), com a conta indicada na fila.
    - **Brutos** é a entrada dela: não use nada dali. Em Depoimentos Clientes, os arquivos numerados `NN_tipo_...mp4` são cópias da Cortes Reuniões: não use.
    - Como falar com ela e mover para Postados: `python3 ~/video/entregas.py listar | marcar | postado` (ver o comum.md do agente). (antes: pasta Editados, até 09/12/2026)
  - **Não criar pasta nova** sem o Yousef pedir. **Não usar e não mexer em "Criativos TB Finance"** (é do tráfego pago).
- Pasta raiz das pastas de vídeo: **"Pastas"** (id `1W3rI1OrH366tjGKmNqTMII6XXWK39UMU`), compartilhada por link.
  Subpastas: Depoimentos Clientes (só TB), Influenciadores (só TB), Caixinha de perguntas (só Yousef),
  Exclusivo Yousef (só Yousef), Fala Founder, Entrevista e Vídeo com conteúdo (só TB desde 03/12, sem collab).
  **Não usar e não mexer em "Criativos TB Finance".**
- Cada subpasta tem **"Postados"** (já publicados) e algumas têm **"Descartados (já postado)"**.
- Antes de usar um vídeo: ler a transcrição (`read_file_content` no arquivo) e confirmar que não é repetido nem já postado.
  Para conferir o que já saiu, rodar o inventário (`automation/instagram/inventory.mjs`) e comparar as falas.
- Depois de publicado, mover o vídeo para a "Postados" da pasta dele.
- **V041 "Fala Founder Limpa Nome"**: liberado pelo Yousef em 03/12, agendado para 10/12 na TB. **Postar uma vez só, não repetir.**
- **Gravações novas têm prioridade** (decidido em 02/12): quando um vídeo novo do Yousef ficar pronto, ele entra
  no lugar do vídeo de estoque do Yousef mais próximo na fila (o de estoque volta para a semana seguinte) ou entra
  como post extra na semana. Avisar no chat o que mudou.

## 7. Fila de postagem
- Arquivo: `automation/instagram/posts.json`. O workflow `.github/workflows/instagram.yml` roda a cada 15 min e publica o que venceu.
- Carrossel: `"type": "carousel"`, `"media": [caminhos dos JPG no repositório]`.
- Reel do Drive: `"type": "reel"`, `"media": {"drive": "<id do arquivo>"}`, `"cover": "<caminho do JPG da capa>"`,
  O robô baixa, recomprime e envia.
- Validar antes de enviar:
  `MEDIA_BASE_URL=https://raw.githubusercontent.com/yousefarabe0-bit/partner.tbfinance/main/ node automation/instagram/publish.mjs --validate`
- O histórico do que saiu fica em `automation/instagram/published.json` (o próprio robô atualiza).

## 8. E-mail semanal (domingo)
- Para: **contato@tbfinance.com.br**. Assunto: `Instagram · semana DD/MM a DD/MM · para aprovar`.
- Conteúdo: o calendário da semana (dia, hora, perfil, formato, tema, CTA), a lista dos vídeos com o nome do arquivo e a capa,
  e as prévias dos carrosséis (uma imagem por carrossel com todos os slides).
- Instrução no fim: "Responda **APROVADO** ou diga o que mudar até segunda às 8h. Sem resposta, aprovo sozinho e tudo sai como planejado."
- Guardar as prévias em `marketing/previas/` e o cronograma em `marketing/cronograma/`.

## 9. LinkedIn (perfil pessoal do Yousef)
- Robô: `automation/linkedin/publish.mjs`, fila `automation/linkedin/posts.json`, histórico `automation/linkedin/published.json`.
  Roda no mesmo workflow do Instagram (mesmos horários de disparo). Token no secret `LINKEDIN_TOKEN` (vence a cada 60 dias;
  gerado em 21/11/2026, vence ~20/01/2027: avisar o Yousef por e-mail uma semana antes).
- Ritmo (decidido em 21/11): **1 post por dia às 9h, 7 por semana**, semana de quarta a terça, no e-mail de domingo junto com o Instagram
  (seção separada "LinkedIn"). Mais de 1 por dia derruba o alcance de cada post.
- **Operação diferente do Instagram**: temas próprios, não repetir os carrosséis do IG. Rodízio de 3 editorias:
  **Negócios** (caso de empresa contado como história: decisão, erro, virada), **Investimentos** (conceito educativo com conta simples,
  sem recomendar produto) e **História financeira** (crises, bolhas, planos econômicos, datas da semana). Terça e sexta: editoria **Opinião** (seção 13, desde 10/12/2026). Sempre fechar com a lição
  para as finanças pessoais e uma pergunta para gerar comentários.
- Estrutura: 2 primeiras linhas com o fato mais forte, parágrafos curtos, história, "o que eu vejo na TB", pergunta final, fonte.
  Inspiração de formato: Morgan Housel e Nick Maggiulli (história e dados), Codie Sanchez (casos de negócio), Nathalia Arcuri (prático).
- Prévia da semana em `marketing/linkedin/semana-DDmmm.md`.
- Formatos: `"type": "document"` (carrossel da semana em PDF: `python3 marketing/gerador/pdf_linkedin.py <pasta jpg> marketing/linkedin/<nome>.pdf`,
  com `title`) ou `"type": "text"`. Campo `text` até 3000 caracteres.
- Tom: primeira pessoa do Yousef, mais profissional que o Instagram. Abrir com 2 linhas fortes (é o que aparece antes do "ver mais"),
  história real da TB (sem nome de cliente), uma lição prática, fonte no fim. Sem CTA de palavra-chave (a automação de comentários é só do Instagram).
- Referências (Favikon, LinkedIn 2026): Nathalia Arcuri e Gabriel Rabelo (criadores) e CEOs de banco (marcos e bastidores da empresa).

## 10. X (perfil pessoal do Yousef)
- Robô: `automation/x/publish.mjs`, fila `automation/x/posts.json`, histórico `automation/x/published.json`. Roda no mesmo workflow.
  Credenciais nos secrets `X_API_KEY`, `X_API_SECRET`, `X_ACCESS_TOKEN`, `X_ACCESS_SECRET` (OAuth 1.0a, app com permissão Read and Write).
- Custo: API do X é paga por uso (cerca de US$ 0,015 por post sem link; com link, ~US$ 0,20). **Evitar links** nos posts.
- Ritmo (decidido em 14/12, pedido do Yousef): **10 notícias por dia em formato de plantão** (selo URGENTE/ALERTA/AGORA + chamada em maiúsculas + contexto + opinião), cada uma com imagem `gerar_card_x.mjs`, em duas rodadas (manhã e tarde). Regras em `agentes/redes-sociais/noticias.md` do brain. Chamada forte, fato exato. O fio das 9h e a opinião das 13h continuam.
- (antes, até 14/12) Ritmo (decidido em 21/11): **5 por dia**: 9h fio (`"type": "thread"`, `"texts": [...]`, cada parte até 280 caracteres) com a história do dia
  (negócios, investimentos ou história financeira, sem repetir o texto do LinkedIn) + 10h, 12h, 15h e 19h posts curtos (`"type": "post"`, `"text"`)
  com notícia de negócios/mercado do dia e opinião rápida do Yousef. Tom mais direto e informal que o LinkedIn.
- Entra no e-mail de domingo (seção "X"). Notícias do dia podem ser escritas na véspera, sempre com fato conferido em fonte.

## 11. Geração de leads (decidido em 21/11)
- Objetivo: **90% autoridade, 10% lead**. Cerca de 1 em cada 10 posts (LinkedIn e X) termina com CTA para o diagnóstico.
- Destino: **tbfinance.com.br/agendar** (formulário de 10 perguntas que já pontua renda e crédito). Sempre com UTM:
  `?utm_source=linkedin&utm_medium=post`, `?utm_source=x&utm_medium=post`, `utm_medium=bio` no perfil.
- Lead qualificado: **renda acima de R$ 8 mil/mês, dívidas bancárias altas e ainda com crédito disponível**. O texto do CTA já filtra:
  "Se você ganha acima de R$ 8 mil, tem dívida em banco e ainda tem crédito...".
- LinkedIn: o link vai no **primeiro comentário** (campo `firstComment` na fila), nunca no corpo do post.
- X: link só no post de CTA (custa ~US$ 0,20 por post com link). Fio fixado com o método e o link.

## 12. Threads (perfil do Yousef)
- Robô: `automation/threads/publish.mjs`, fila `automation/threads/posts.json`, histórico `automation/threads/published.json`. Mesmo workflow.
  Token no secret `THREADS_TOKEN` (vence a cada 60 dias; avisar o Yousef uma semana antes). Sem custo por post.
- Ritmo: **3 por dia** (11h, 15h, 19h): as 2 melhores notícias do dia do X reescritas para o público do Instagram (até 500 caracteres,
  linguagem de conversa, sem jargão) + 1 post de conversa para gerar respostas ("qual foi a pior dívida que você já fez?").
- Tipos: `"type": "post"` (`text`) ou `"type": "thread"` (`texts`). Lead: mesma regra 90/10 da seção 11, link com `utm_source=threads`.

## 13. Opinião e debate (X e LinkedIn, desde 10/12/2026)
Pedido do Yousef: gerar debate de nível em finanças e investimentos, com opinião política de **centro-direita**. Vale para o perfil pessoal dele no X e no LinkedIn (nunca nas contas da TB no Instagram).
- **Linha:** responsabilidade fiscal (gasto controlado, dívida pública sob controle), Banco Central independente, imposto menor e mais simples, regra estável (segurança jurídica, não mudar a regra no meio do jogo), livre mercado e concorrência, empreendedor e quem investe como parte da solução.
- **Só assunto de economia:** juros, inflação, gasto público, imposto, reforma tributária, câmbio, bolsa, investimentos, crédito e dívida. Nunca costumes, religião, segurança, STF, eleição, candidato ou pedido de voto.
- **Ideia, não pessoa:** critica a medida, nunca quem a defende. Sem xingamento, rótulo ("petista", "bolsominion", "esquerdalha"), ironia ofensiva ou palavrão. Pode discordar firme e com dado.
- **Fato conferido:** todo número com fonte checada no dia. Não sabe se é verdade: não usa. Nunca recomendar ativo específico.
- **Formato:** uma posição clara na primeira frase, um argumento ou dado, fecha com pergunta que puxe resposta ("Qual seria a alternativa sem aumentar imposto?"). Sem link, sem CTA e sem falar da TB.
- **Comentários em posts de outras pessoas:** a tarefa `comentarios` (11h) propõe 3 no X e 2 no LinkedIn; o Yousef aprova pelo WhatsApp ("comentar 1 3") e o `comentarios.py` do servidor põe na fila (X: `"replyTo"`; LinkedIn: `"type": "comment"`, `"target"`). Nunca pôr comentário na fila sem o ok dele.
- **Opinião no próprio perfil:** no X, uma opinião por dia às 13h citando o post de notícia mais debatido (`"quoteId"`, sem link). No LinkedIn, a editoria **Opinião** entra 2 vezes por semana (terça e sexta) no rodízio da seção 9.
