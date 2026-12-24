# Infoproduto Rebeca: memória do projeto

Este arquivo é lido sozinho no começo de cada conversa. Ele resume tudo o que já foi feito, pra não precisar explicar de novo.

## Quem é quem

- **Victor**: designer de marcas e dono de agência. É quem conversa aqui. Marido da Rebeca.
- **Rebeca Fortunato**: a autora. Instagram **@rebecafortunato__** (com dois underlines no fim). Conta dela no app: rebrodriguesvieira@gmail.com.

## Como falar com o Victor

- Português simples e natural, como se explicasse pra uma criança. Pode ser técnico, desde que venha com exemplo.
- Sem travessão. Sem cara de IA. Sem fórmula pronta tipo "não é sobre X, é sobre Y".
- Humor rápido, criativo e um pouco provocante quando couber.
- Textos pra colar na Kiwify, no Instagram ou no WhatsApp vão **em texto puro dentro da conversa**, pronto pra copiar e colar. Nada de mandar só o arquivo.
- Mexer pouco no que ele já aprovou. Mudança pequena e certeira.
- Ele se preocupa com custo. Nada de vários agentes pra desenhar uma arte. Arte se faz direto, simples, em HTML/SVG.
- Arte pronta: renderizar o PNG, conferir olhando a imagem, mandar com SendUserFile. Se forem várias, mandar num .zip.

## O produto

- **De Tola a Virtuosa · 40 dias no deserto**: caderno devocional imprimível, mais landing page, mais app de membros.
- Domínio: **detolaavirtuosa.com** (landing na raiz, app em /app, PDFs em /dist).
- Venda na Kiwify por **R$ 47**: https://pay.kiwify.com.br/6IGmfcv
- Presente pra uma amiga (**R$ 27**). Aparece como order bump na compra e também pode ser comprado depois, quantas vezes quiser: https://pay.kiwify.com.br/l2of2hZ
- Sem boleto. Ele foi tirado da Kiwify e do site.
- Suporte: contato@detolaavirtuosa.com
- Versículo âncora: Provérbios 14:1.

## Onde fica cada coisa no repositório

| Pasta | O que é |
|---|---|
| `site/index.html` | Landing page |
| `site/app/` | App de membros: app.js, store.js, config.js, app.css, content.json |
| `site/app/supabase/` | schema.sql e a função `checkout-webhook` |
| `src/` | Gerador do caderno em PDF (build.py, content.py, styles.css) |
| `dist/` | PDFs prontos |
| `kiwify/aula-comece-aqui.html` | HTML da aula "Comece aqui" da área de membros da Kiwify |
| `insta/` | Posts de Instagram (HTML + script de render + PNGs) |
| `insta/DIRECAO-VISUAL.md` | Direção visual tirada das referências do Victor. **Ler antes de qualquer arte.** |
| `insta/referencias/` | Imagens de referência que o Victor mandou |
| `insta/gen/` | Imagens geradas ou recortadas usadas nas artes |
| `insta/fonts/` | Caveat, Dancing Script, Playfair Display (itálico 500 e negrito 700) |
| `midiakit/` | Mídia kit da Rebeca (HTML, PNGs e PDF A4). Renderizar com `node midiakit/midiakit.js` |
| `conteudo/` | Plano, sistema de conteúdo, direção, mapa de fala, fatos checados, análises e roteiros |

## Publicar o site

- Publicar é **fazer push na `main`**.
- A ação `sync.yml` monta a branch `publicar` com o conteúdo de `site/` e os PDFs. A Hostinger serve essa branch.
- Só `site/` e `dist/*.pdf` vão pro ar. CLAUDE.md, `insta/` e `kiwify/` nunca são publicados.
- O trabalho do dia a dia fica na branch `claude/optimistic-ritchie-fdj2qf`. Quando mexer em `site/`, levar pra `main` pra publicar.

## App de membros e Supabase

- Projeto Supabase `stcskyelzuynfnmdrnth`, plano grátis.
- Tabelas: `members`, `profiles`, `entries`, `prep`, `gifts`. Funções: `claim_gift` e `ping`.
- **Webhook**: a Kiwify manda a compra pra função `checkout-webhook` (dois webhooks, um por produto, os dois com `?token=`).
  - Compra aprovada libera o acesso.
  - Reembolso ou chargeback só desliga o acesso.
  - Compra só do presente não mexe na conta da compradora, apenas cria o código de convite.
  - Reembolso do presente cancela o convite. Se a amiga já tinha resgatado, ela perde o acesso e vê "Seu convite foi cancelado".
- **Supabase dorme** depois de uns dias parado e o app mostra "Sem conexão". Por isso existe a ação `manter-acordado.yml`, que chama `rpc/ping` a cada 2 dias. Se o erro voltar, restaurar o projeto pelo MCP do Supabase.
- **Liberar acesso na mão**: inserir em `members` com `email` em minúsculo, `active=true`, `provider='manual'` e um `provider_ref` que explique o motivo.
  - Já foram liberadas assim as 3 compradoras que compraram enquanto o Supabase dormia (`provider_ref='kiwify-confirmada-manual'`).
  - A conta da Rebeca também (`provider_ref='acesso-autora'`).
- Login é sempre pela própria pessoa: "Criar conta" ou "Esqueci a senha". **Nunca criar nem passar senha pra ninguém.**
- Vídeos das aulas: `site/app/config.js`, campo `VIDEOS`. Basta colar o link do YouTube (não listado). O app converte pro player sozinho.
  - Já tem: `aula_inaugural` e `conhecendo_caderno`.
  - Faltam: `como_imprimir` e `como_usar_site`.
- No app tem o botão "Presenteie uma amiga" na lateral (o presente pulsa de leve) e, no Início, a escolha entre usar pelo celular ou impresso.

## Kiwify

- Área de membros: um módulo **"Comece aqui"** com uma aula, usando o HTML de `kiwify/aula-comece-aqui.html`. O conteúdo vai em texto pra colar.
- As aulas em vídeo ficam só dentro do app, não na Kiwify.

## Instagram

- Posts de 1080x1350. Cada arte tem um `nome.html` e um `nome.js` em `insta/`.
- Pra renderizar: `cd insta && node nome.js`. O script usa Playwright (`require('playwright')`).
- O que já existe:
  - `post-*` (topo de funil)
  - `virtuosa-*` e `lirio-*` (atributos da mulher virtuosa)
  - `mapa-virtuosa-*`, `olhos-em-jesus-*`, `adesivos-*`, `medo-paz-*`, `aquarela-*`, `timoteo-*`, `amor-*`, `pavao-*`, `misericordia-*`, `onca-*` e `onca-foto-*`
  - `achadinhos-base-*` (bases da Shopee)
- O que o Victor já ensinou nos ajustes:
  - Pouca coisa na arte. Quando lota, ele reclama.
  - Nada infantil. Nada de vetor chapado nem clipart. Aquarela tem que parecer aquarela de verdade.
  - Variar as artes de uma série (cor, com ou sem detalhe). Não fazer todas iguais.
  - Só o @rebecafortunato__ como assinatura, sem o nome do produto.
  - Topo de funil não vende o caderno.
  - O @ costuma ir em cima.
  - Legenda sempre começa com "Siga @rebecafortunato__". Arte pronta e legenda (.txt) vão pro Drive: Rebeca Fortunato > Criativos > Dezembro > ESTATICOS (id 1XCKThqi6i14DQhLKOAw8R2N4Lo5yofwB). A legenda tem **o mesmo nome da arte**, só troca .png por .txt (ex.: "SALMOS 42.1 - corca.png" e "SALMOS 42.1 - corca.txt"), senão não aparece no portal de conteúdos.
  - A Rebeca **não é católica**: nada de crucifixo, santo, terço ou imagem de Maria nas artes. Se a referência tiver, tirar.
  - **Nunca deixar palavra viúva** (uma palavra sozinha na última linha). Quebrar as linhas na mão com `<br>` pra ficarem equilibradas, na arte e em qualquer texto.
  - Fonte que ele gosta: Playfair Display. A serif da marca é a Caslon.
- Gerar imagem: o conector Figma (`generate_image`) funcionou antes, mas estava desconectado na última vez. Quem reconecta é o Victor, nas configurações de conectores do claude.ai.
- O terminal não baixa nada de figma.com nem de supabase.co. Pra baixar uma imagem, rodar a ação `baixar-imagem.yml` (campos `urls`, `nomes` e `pasta`) e depois dar `git pull`.

## Achadinhos da Shopee (em andamento)

- Ideia: colagem de produtos fofos de decoração de Natal com links de afiliada, no estilo "Achadinhos de Natal que eu compraria pra minha casa na Shopee".
- Bases prontas em `insta/achadinhos-base-1..3.png`: rosê, bordô e sálvia. Fundo de tecido listrado com bordado, fonte Playfair Display e 9 espaços tracejados pros produtos.
- A Rebeca se cadastrou no programa de afiliados e está esperando aprovação. Ela recebe pelo ShopeePay, e por isso o cadastro não pede conta bancária.
- Próximo passo: o Victor manda os prints e os links. Aí é recortar os produtos, montar na base escolhida e escrever a DM com os links numerados. Uma página `/achadinhos` no site também é opção.

## Conteúdo: estilo, história e fé (novo pilar)

- A Rebeca quer falar de estilo, roupa, coerência, história da moda, como a mulher era vista antes e agora, repertório de filmes, séries e pessoas, tudo ligado ao cristianismo e aos relacionamentos.
- Plano, pilares, séries e banco de ideias: `conteudo/PLANO-ESTILO-E-FE.md`.
- **Sistema de conteúdo** (como organizar tudo): `conteudo/SISTEMA-DE-CONTEUDO.md`. Um tema por semana vira tela verde, CAV3, arrume-se comigo, rotina com reflexão, tweets e stories. Semana modelo e temas por mês estão lá.
- Formato preferido pra começar: **tela verde** (ela fala na frente das imagens históricas), série "Antigamente e hoje". A tela partida fica pra depois. No roteiro de tela verde, no lugar de b-roll vai a imagem de fundo de cada trecho.
- Ela já posta: tweets, CAV3, frase com música, rotina com reflexão (bolo, almoço, casa) e looks. Quer fazer arrume-se comigo.
- **Análise de desempenho** dela (15/11/2026): `conteudo/analises/2026-11-15.md`. Resumo e decisões no `SISTEMA-DE-CONTEUDO.md`, seção "O que os números dizem". Principais pontos:
  - "Famosas em Pauta" (tese em cima de mulher conhecida) é a maior alavanca. A série de história usa esse template.
  - Print de tweet é o que mais converte. Estático de fé é o que mais alcança.
  - Reel sempre com CTA de seguir e salvar, sem pergunta na legenda. Carrossel com pergunta na legenda.
  - Assunto quente: noivado e dinheiro. Acolher antes de corrigir, porque a audiência rejeita tom julgador.
- **Séries pessoais** (testemunho, "Casar nova" temporada 2, vídeos com o marido, conversa com amiga em collab): detalhes e perguntas pro testemunho no `SISTEMA-DE-CONTEUDO.md`. Só entra no vídeo o que o casal topar mostrar.
- Ela quer **comunidade**, e não só viral. As ideias (caixinha de domingo, canal de transmissão, clube do livro, turma dos 40 dias) estão no `SISTEMA-DE-CONTEUDO.md`.
- Fatos já checados, com fonte (púrpura de Provérbios 31, Elisabeth Elliot, calça feminina, Dior, Chanel, Diana, Jackie, Grace Kelly): `conteudo/FATOS-CHECADOS.md`. **Usar a versão correta de lá, nunca a frase popular.**
- Roteiros de Reels seguem o método de tela partida do Victor (skill `esqueleto-victor-fortunato`): versão curta e longa, teleprompter, sem asterisco nem cerquilha no roteiro. Ficam em `conteudo/roteiros/`.
- Frase de seguir da Rebeca: "Me segue se você acredita que dá pra ser elegante e temente a Deus ao mesmo tempo."
- **Mapa de fala e regra da janela** (privacidade): `conteudo/MAPA-DE-FALA.md`. Usar nos roteiros, com duas ou três marcas por bloco.
- **Mapa da Rebeca (resumo de uma página, o principal):** `conteudo/MAPA-DA-REBECA.md`. As 5 gavetas (voz, moda e história, cabelo, rotina, viagens), a semana e como refinar a comunicação.
- **Direção (a página pra quando ela se perde):** `conteudo/DIRECAO.md`. Tem a pergunta-filtro, as 4 gavetas (ensina, vive, se cuida, conversa), o "grava sempre, decide depois", o checklist da viagem de aniversário, a estrutura do vídeo de finalização do cabelo e o caminho pras parcerias.
- **Tom:** ela gosta de falar forte e polêmico, principalmente de igreja, namoro, noivado e casamento ("o óbvio que ninguém diz"). A regra é **forte na ideia e gentil no tom**. Quer ser uma figura pública cristã de feminilidade, saúde e virtudes. Vai marcar as marcas que usa (roupa fitness, garrafa) mesmo antes de ter parceria. As duas faixas, Casar nova e "um dia comigo" mais stories, estão no `DIRECAO.md`.
- Ela e o Victor têm uma agência de marketing e branding, a **Fortunato Studio**. Ela cuida da casa e ajuda na agência. Viajam muito a trabalho (já foram a Gramado e Manaus) e ela quer fazer guias de viagem, tour do apê e rotina em três jeitos: "vem comigo", ASMR e falando enquanto mostra (ver `DIRECAO.md`).
- **Mídia kit** (rascunho de 4 páginas, na identidade dela): `midiakit/`. Falta preencher: fotos (retrato e lifestyle), número de seguidores, público (porcentagem de mulheres, idade, cidades), e-mail de parcerias, cidade e as marcas com quem já trabalhou. Os campos em aberto aparecem tracejados em dourado.
- **Feito em 18/11/2026:** ela criou um Gmail de parcerias, mudou a conta pra criador de conteúdo e colocou o e-mail no Instagram.
- **Bio e contato:** a ideia é usar e-mail com domínio próprio (contato@rebecafortunato.com). Ficou pra depois: por enquanto vale o Gmail. Em 18/11/2026, o domínio rebecafortunato.com estava livre; o .com.br não deu pra checar. O mídia kit não vai solto na bio: fica num botão "Parcerias e publicidade" de uma página de links (YouTube, achadinhos, desafio de 40 dias, parcerias e contato), que pode morar no próprio domínio.
- Ela saiu de uma transição capilar, e pediram o vídeo de finalização. Quer parcerias (cabelo, moda, casa, livros, hotel) e mostrar mais lifestyle: viagem de aniversário de casamento, hotel, voo, looks e beleza.
- Sobre ela, pra roteiro: está no segundo ano de casada. No primeiro ano trabalhava fora e foi de adaptação. No segundo saiu do emprego, cuida da casa e quer transformar a casa em lar. Tem uma gatinha, a Angélica. Não quer expor demais o casal e **não quer falar de sogra e nora**.

## Pendências

1. Links dos vídeos `como_imprimir` e `como_usar_site`.
2. Achadinhos: escolher a cor da base e esperar os links da Shopee.
3. Confirmar se alguma das 3 compradoras recuperadas comprou o presente. Se comprou, criar o código em `gifts` na mão.
4. Nome do produto: o Victor acha que "tola" pode estar pesado e vai testar com enquete nos stories. Se trocarem o nome, muda site, app, caderno e Kiwify. Isso só acontece se ele decidir.

## Cuidados

- Nunca repetir CPF, telefone ou senha que apareçam em print ou mensagem.
- Antes de push, dar `git pull --rebase`, porque as ações do GitHub também fazem commit na branch.
