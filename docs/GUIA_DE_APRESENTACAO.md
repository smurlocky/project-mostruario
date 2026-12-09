# Guia de apresentação — Ateliê Mariá

Roteiro para uma apresentação de estudante, com duração sugerida de **8 a 10 minutos**,
mais perguntas. A ideia é explicar o problema, mostrar a aplicação funcionando e conectar
as decisões de interface com os conceitos estudados: WCAG 2.2 e vieses comportamentais das
Unidades II e III.

> **Frase de abertura sugerida:** “Este é o Ateliê Mariá, um mostruário digital fictício
> de moda autoral em João Pessoa. Eu construí uma loja pequena, mas com decisões de
> acessibilidade e de comportamento do consumidor que a gente estuda na prática.”

## 1. Antes de apresentar

### O que deixar aberto

1. Aplicação em `http://127.0.0.1:5173` ou `http://127.0.0.1:8000` (build de produção).
2. Swagger em `http://127.0.0.1:8000/docs` (opcional, só se alguém perguntar da API).
3. Uma aba com `docs/ACESSIBILIDADE_E_VIESES.md` para mostrar a tabela, se precisar.
4. Uma aba com `docs/DESIGN_SYSTEM.md` (opcional).

### O que falar antes de começar

- A marca, o endereço e os depoimentos são **fictícios**.
- O checkout é **simulado**: nenhum pagamento é cobrado.
- O objetivo não é “vender de qualquer jeito”, e sim mostrar **persuasão transparente**
  junto com **acessibilidade**.

### Se algo falhar

- Use os prints em `docs/` ou as imagens que você já tiver salvo.
- Tenha o banco limpo: se o estoque estiver esgotado por testes, rode o reset (seção 8).
- Limpe o `localStorage` do navegador para começar com carrinho vazio.

## 2. Roteiro slide a slide

### Slide 1 — Título e problema (30 s)

**Conteúdo do slide**

- “Ateliê Mariá — mostruário digital acessível”
- Moda autoral, pequeno comércio, João Pessoa
- Pergunta: como uma loja pequena pode vender melhor **sem enganar** e **sem excluir**?

**O que dizer**

> “Lojas grandes usam técnicas de persuasão o tempo todo. Meu projeto investiga como uma
> loja pequena pode usar essas técnicas de forma honesta, e ao mesmo tempo ser acessível
> para pessoas com deficiência.”

### Slide 2 — A proposta (45 s)

**Conteúdo**

- 10 peças, 8 categorias, avaliações, combos, carrinho, checkout e comprovante.
- Público: pessoas que compram moda local e querem previsibilidade.
- Diferencial: transparência + acessibilidade desde o componente.

**O que dizer**

> “O fluxo é completo: escolher, adicionar ao carrinho, finalizar e receber um código de
> pedido. Mas cada tela também explica quando está usando uma técnica de persuasão.”

### Slide 3 — Demonstração guiada (2 min)

Siga o roteiro da seção 3. Não explique código ainda; mostre a experiência.

**Pontos para destacar**

- Preço atual e preço anterior.
- Selo de estoque e avaliações.
- Tabela de combos por peças diferentes.
- Oferta de combo por peças diferentes no carrinho.
- Cashback em reais.
- Checkout e comprovante.

### Slide 4 — Arquitetura e stack (1 min)

**Conteúdo**

- Frontend: React 19 + Vite + React Router + CSS puro.
- Backend: FastAPI + Pydantic + SQLite.
- Testes: pytest + httpx; auditoria com axe-core e Playwright.

**O que dizer**

> “Separei o frontend do backend. O servidor é a fonte da verdade: estoque, desconto,
> frete e cashback são calculados lá. O frontend não decide preço sozinho.”

### Slide 5 — Acessibilidade (1 min 30 s)

**Conteúdo**

- WCAG 2.2 AA / ABNT NBR 17225.
- Skip link, landmarks, um `h1` por página.
- Foco visível, foco preso em diálogos, retorno de foco.
- Formulários com labels, erros associados e resumo de erros.
- Escala de texto 100–150%, alto contraste e redução de movimento.
- 0 violações no axe-core nas páginas principais.

**O que dizer**

> “Acessibilidade não foi uma etapa final. Os componentes já nascem com rótulo, foco e
> mensagem de erro. Por exemplo, o drawer do carrinho prende o foco e fecha com Esc.”

**Demonstre rapidamente**

- Abra o painel de acessibilidade.
- Ative alto contraste.
- Aumente a escala de texto para 150%.
- Mostre que o layout continua utilizável.

### Slide 6 — Vieses: visão geral (1 min)

**Conteúdo**

- Unidade II: 11 cards aplicados, 1 parcial e 4 não usados.
- Unidade III: 7 cards aplicados, 1 parcial e 2 não usados.
- Toda técnica relevante tem um contrapeso de transparência.

**O que dizer**

> “Na Unidade III, usei os cards para aumentar conversão e valor do carrinho: destaque,
> prova social, combos e uma finalização mais simples. Estoque, preços e descontos são reais
> e ficam claros para a pessoa.”

### Unidade III no protótipo

- Use o seletor no topo para alternar entre **Base**, **Unidade II** e **Unidade III**. A
  terceira opção acumula as duas unidades anteriores.
- **Blocamento:** formulário em três etapas nomeadas para reduzir abandono no checkout.
- **Espaçamento:** itens e valores reaparecem no checkout, reforçando a decisão e permitindo conferência.
- **Von Restorff:** uma peça aparece em destaque para atrair mais visitas ao produto.
- **Dunning–Kruger:** tamanho popular reduz hesitação; medidas e caimento apoiam a escolha.
- **Negatividade:** estoque baixo e real ganha visibilidade para acelerar a decisão.
- **Fala fácil:** instruções diretas facilitam as escolhas e a finalização.
- **Unidade:** combos de peças diferentes deixam concreta a composição que libera descontos progressivos.
- **Porta na cara e competição:** não aplicados; não usamos recusa, ranking ou status para pressionar.

### Slide 7 — Três vieses em detalhe (1 min 30 s)

**Conteúdo**

1. **Ancoragem:** preço anterior riscado.
2. **Efeito chamariz:** combo de 2 peças diferentes com 3% ao lado do combo de 3 peças diferentes com 15%.
3. **Prova social:** avaliações, “mais escolhido” e compras na semana.

**O que dizer**

> “O combo de 2 peças diferentes não é o melhor negócio: ele existe para comparar com o
> de 3 peças diferentes. Isso é efeito chamariz. A diferença é que eu explico isso no
> modo transparência e mostro a economia em reais, não só o percentual.”

**Mostre**

- A tabela “Desconto por peças diferentes” na página do produto.
- A oferta de combo por peças diferentes no carrinho.
- O modo transparência.

### Slide 8 — Transparência e ética (1 min)

**Conteúdo**

- Modo transparência no rodapé e na página de acessibilidade.
- Nada de escassez falsa.
- Nada de avaliação inventada em tempo real.
- Nada de custo surpresa.
- Nada de saída escondida.

**O que dizer**

> “A pergunta não é ‘qual viés usar’, mas ‘qual viés eu consigo explicar’. O estoque é
> real, o cashback é mostrado como crédito futuro e o frete aparece antes de finalizar.”

### Slide 9 — Verificação e resultados (45 s)

**Conteúdo**

- 10 testes de API passando.
- Build de produção funcionando.
- 0 violações axe-core nas rotas principais.
- Fluxo completo testado em desktop e mobile.

**O que dizer**

> “Não é só uma tela bonita: o fluxo foi testado de ponta a ponta. O pedido baixa estoque,
> o desconto é recalculado no servidor e o comprovante é consultável por código.”

### Slide 10 — Limitações e próximos passos (45 s)

**Conteúdo**

- Sem pagamento real, login ou painel administrativo visual.
- Imagens são ilustrações, não fotos reais.
- Sem teste com leitores de tela e pessoas reais ainda.
- Próximos passos: testes com usuários, fotos reais, LGPD, acessibilidade contínua.

**O que dizer**

> “O projeto é um protótipo. O próximo passo mais importante não é adicionar mais viés, é
> testar com pessoas reais e validar se a experiência continua clara e acessível.”

## 3. Roteiro de demonstração (2 a 3 minutos)

### Passo 1 — Home

- Destaque a promessa da marca e a promoção com data final.
- Mostre os cards com preço, avaliação e selo.
- Mostre a faixa “Combos que fazem sentido”.
- Diga: “o desconto aparece automaticamente, sem cupom”.

### Passo 2 — Página de produto

- Abra “Vestido Midi Terracota”.
- Mostre preço atual, preço anterior e economia.
- Mostre avaliações e o selo “mais escolhido”.
- Role até “Desconto por peças diferentes”.
- Explique o efeito chamariz em uma frase.

### Passo 3 — Adicionar ao carrinho

- Selecione um tamanho e adicione **1 peça**.
- O carrinho abre sozinho.
- Mostre a oferta contextual:

> “Combo: adicione mais uma peça diferente e o desconto vai para 3%.”

- Adicione uma peça de outro modelo (ou clique em “Ver peças”).
- Mostre o desconto mudando e a nova oferta:

> “Combo: adicione mais uma peça diferente e o desconto vai para 15%.”

- Diga: “esse é o reforço do chamariz no momento da decisão, não só na página do produto”.

### Passo 4 — Transparência

- Feche o carrinho.
- Abra “Acessibilidade” no rodapé ou no cabeçalho.
- Ative “Modo transparência”.
- Volte ao carrinho.
- Mostre o bloco “Transparência: o desconto por peças diferentes...”.

### Passo 5 — Checkout

- Clique em “Finalizar pedido”.
- Escolha “Retirar no ateliê”.
- Preencha nome, e-mail e telefone.
- Finalize.
- Mostre o código do pedido e o status “recebido”.
- Diga: “o pedido é simulado, mas o código existe e pode ser consultado na API”.

### Passo 6 — Acessibilidade na prática (opcional)

- Abra “Acessibilidade”.
- Ative alto contraste e escala 150%.
- Mostre que o site continua navegável.
- Passe o teclado com Tab para mostrar o foco visível.
- Abra o carrinho e mostre que o foco fica preso no diálogo.

## 4. Mapa dos 16 vieses do baralho

Legenda: **Sim** = usado de forma deliberada; **Não** = evitado de propósito;
**Parcial** = aparece como consequência de outra técnica, não como mecanismo principal.

| # | Card | Usado? | Onde aparece | Como explicar | Cuidado ético |
| --- | --- | --- | --- | --- | --- |
| 1 | Efeito Ancoragem | **Sim** | preço anterior riscado | o primeiro número serve de referência | dizer que é o preço praticado antes da campanha |
| 2 | Efeito Chamariz | **Sim** | combo 2 peças diferentes (3%) vs 3 peças diferentes (15%); oferta de combo no carrinho | a opção pior faz a melhor parecer vantagem | avulso continua disponível; economia em reais |
| 3 | Efeito Halo | **Sim** | narrativa de ateliê local, linho, cuidado, avaliações | uma impressão positiva contamina a avaliação do todo | não inventar certificações ou prêmios |
| 4 | Efeito Hawthorne | **Não** | — | não alegamos que o cliente está sendo observado | evitar pressão de “todos estão vendo” |
| 5 | Efeito Holofote | **Não** | — | não exploramos vergonha ou exposição social | não constranger o usuário |
| 6 | Efeito Padrão | **Sim** | primeira cor pré-selecionada; entrega como opção inicial | o padrão reduz esforço de decisão | aviso de que a cor pode ser trocada |
| 7 | Efeito Placebo | **Não** | — | não usamos promessas pseudocientíficas | nada de “tecido que cura” ou “energia” |
| 8 | Efeito Priming | **Sim** | palavras e imagens de linho, algodão, calor, produção local | o contexto prepara a percepção de qualidade | texto informativo, sem exagero |
| 9 | Contabilidade Mental | **Sim** | cashback de 5%, economia em reais, frete grátis | o cérebro separa “economia” de “gasto” | cashback é crédito futuro, não dinheiro na mão |
| 10 | Viés de Confirmação | **Não** | — | não personalizamos para confirmar crenças | evitar bolha e segmentação opaca |
| 11 | Viés de Disponibilidade | **Parcial** | avaliações e “mais vendida” | exemplos lembrados com facilidade parecem mais comuns | não criamos falsa sensação de unanimidade |
| 12 | Viés de Enquadramento | **Sim** | “economize R$ X”, “17% off”, frete grátis | o mesmo valor parece melhor em outro formato | mostrar percentual e valor absoluto juntos |
| 13 | Viés de Mera Exposição | **Sim** | produtos repetidos na home, destaque, “mais vistas” | repetir aumenta familiaridade e preferência | o catálogo completo continua acessível |
| 14 | Viés de Prova Social | **Sim** | avaliações, média, “mais escolhido”, compras na semana | tendemos a seguir o comportamento do grupo | comentários na íntegra; dados declarados |
| 15 | Viés de Saliência | **Sim** | badges de desconto, estoque e “últimas unidades” | o que chama atenção parece mais importante | estoque real; nada de alerta falso |
| 16 | Viés do Presente | **Sim** | contagem regressiva da promoção | o agora pesa mais que o futuro | data final real, sem reiniciar o contador |

### Contagem para falar em voz alta

> “Na Unidade II, 11 cards foram aplicados, um parcialmente e quatro ficaram de fora. Na
> Unidade III, sete foram aplicados, um parcialmente e dois ficaram de fora. Competição e
> porta na cara ficaram de fora; os cards aplicados apoiam vendas com informação real e
> descontos visíveis.”

### Técnicas complementares (não são cards do baralho)

- **Escassez honesta:** quantidade disponível com estoque real e linguagem neutra.
- **Aversão à perda:** barra de frete grátis mostrando quanto falta.
- **Reciprocidade:** newsletter com conteúdo útil e aviso de uso do e-mail.

## 5. Explicações prontas

### Pitch de 30 segundos

> “O Ateliê Mariá é um e-commerce fictício de moda local. Ele usa React e FastAPI e foi
> construído com WCAG 2.2 AA e vieses comportamentais transparentes. A pessoa consegue
> comprar, receber um código de pedido e entender por que a interface está sugerindo um
> combo ou um cashback.”

### Pitch de 1 minuto

> “O projeto nasceu de dois materiais: o guia WCAG e o baralho de vieses. A aplicação tem
> catálogo, produto, carrinho, checkout e comprovante. No produto, mostro combos por
> peças diferentes com efeito chamariz; no carrinho, reforço a oferta de combo com a
> economia em reais. Tudo o
> que é persuasivo pode ser explicado pelo modo transparência. A acessibilidade está nos
> componentes: foco, labels, contraste, escala de texto e alto contraste. Os testes de API
> passam e a auditoria axe não encontrou violações nas páginas principais.”

### Pitch de 2 minutos (versão para avaliação)

Use o roteiro dos slides 1–9, mas sem demo. Termine com limitações e o que aprendeu.

## 6. Perguntas prováveis e respostas

**“Isso não é manipulação?”**

> “Pode ser, se for escondido. Por isso os dados são reais, a escassez é honesta e existe
> um modo transparência. A pessoa pode fechar o carrinho, remover o item e não receber
> newsletter. A técnica não bloqueia a alternativa.”

**“Onde está a WCAG no projeto?”**

> “No skip link, nos landmarks, no foco preso dos diálogos, nos labels e erros associados,
> no contraste, na escala de texto, no alto contraste e na redução de movimento. A página
> `/acessibilidade` documenta isso e permite testar.”

**“Por que o desconto é calculado no servidor?”**

> “Para o preço não depender do navegador. O frontend mostra uma prévia, mas o backend
> valida estoque, desconto, frete e total antes de gravar o pedido.”

**“Por que o combo de 2 peças diferentes tem só 3%?”**

> “É o efeito chamariz. Ele serve de comparação para o combo de 3 peças diferentes, que
> tem 15%. A diferença é que isso está explicado na interface e o avulso continua
> disponível.”

**“O cashback é dinheiro real?”**

> “Não neste protótipo. Ele é informado como crédito futuro e não é debitado nem pago. No
> banco, fica registrado como um valor informativo do pedido.”

**“O que não funciona?”**

> “Não há pagamento real, login, painel administrativo visual nem fotos reais. As imagens
> são ilustrações SVG. Também não fiz teste com leitores de tela ou pessoas reais ainda.”

**“Como você testou?”**

> “Testes de API com pytest e httpx, build de produção com Vite, fluxo completo com
> Playwright e auditoria de acessibilidade com axe-core. O resultado foi 10 testes de API
> passando e 0 violações axe nas páginas principais.”

**“Por que a oferta aparece no carrinho?”**

> “Porque o carrinho é o momento em que a pessoa vê o custo e decide se adiciona mais. A
> documentação não exigia esse reforço, mas ele deixa a aplicação coerente com o efeito
> chamariz e com a contabilidade mental. A oferta mostra a economia exata e não esconde o
> preço cheio.”

**“E a LGPD?”**

> “O protótipo usa dados fictícios e não processa pagamento. Para produção, seria preciso
> consentimento, política de privacidade, retenção e segurança de dados.”

## 7. Versão curta (5 minutos)

Se o tempo for curto:

1. **1 min:** problema e proposta.
2. **2 min:** demo do produto + carrinho + oferta de combo.
3. **1 min:** acessibilidade e transparência.
4. **1 min:** resultados, limitações e aprendizado.

Deixe a tabela dos 16 vieses como material de apoio, não leia linha por linha.

## 8. Comandos e links

### Rodar

```bash
cd backend
uv run uvicorn app.main:app --reload
```

```bash
cd frontend
npm run dev
```

- Frontend: `http://127.0.0.1:5173`
- API: `http://127.0.0.1:8000`
- Swagger: `http://127.0.0.1:8000/docs`

### Resetar dados antes da apresentação

```bash
cd backend
rm -f data/mostruario.db data/mostruario.db-wal data/mostruario.db-shm
uv run uvicorn app.main:app --reload
```

### Token administrativo (não precisa mostrar para a turma)

```text
X-Admin-Token: maria-admin
GET /api/admin/orders
```

### Arquivos úteis

- `docs/ACESSIBILIDADE_E_VIESES.md`: tabela completa e critérios.
- `docs/DESIGN_SYSTEM.md`: tokens, componentes e decisões visuais.
- `docs/API.md`: rotas, exemplos e regras de negócio.
- `frontend/src/components/CartDrawer.jsx`: oferta de combo por peças diferentes.
- `frontend/src/pages/ProductPage.jsx`: tabela de combos e vieses.
- `frontend/src/design-system/Nudge.jsx`: modo transparência.
- `frontend/src/context/PreferencesContext.jsx`: alto contraste, escala e movimento.

## 9. Checklist final

- [ ] Banco limpo e aplicação abrindo.
- [ ] Carrinho vazio no navegador.
- [ ] Produto com estoque e outro de categoria diferente para demonstrar a oferta de combo.
- [ ] Modo transparência desligado no início (para ligar durante a demo).
- [ ] Alto contraste desligado no início.
- [ ] Slides com prints de backup.
- [ ] Frase de abertura ensaiada.
- [ ] Tempo cronometrado: 8–10 minutos.
- [ ] Uma frase honesta sobre limitações no final.
- [ ] Não chamar as técnicas de “truque”; chamar de “nudge transparente” ou “técnica de persuasão com contrapeso”.

## 10. Fechamento sugerido

> “O que eu levo deste projeto é que acessibilidade e persuasão não são opostos. Dá para
> sugerir um combo, destacar uma avaliação e mostrar a economia sem esconder informação. O
> limite ético é simples: se eu não consigo explicar a técnica para a pessoa usuária, ela
> não deveria estar na interface.”
