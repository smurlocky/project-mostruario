# Acessibilidade e vieses comportamentais

Este documento registra como o projeto aplica o guia **WCAG 2.2 / ABNT NBR 17225** e os
**vieses comportamentais** estudados nas Unidades II e III. A regra central é simples: nenhuma
técnica de persuasão pode depender de informação falsa, pressão oculta ou barreira de
acessibilidade.

## Acessibilidade — compromissos

### Estrutura e navegação

- `lang="pt-BR"` no documento.
- Skip link “Pular para o conteúdo principal” como primeiro elemento focável.
- Um `h1` por página e hierarquia de títulos sem saltos.
- Landmarks: `header`, `nav`, `main`, `footer` e regiões nomeadas por `aria-labelledby`.
- Navegação principal com `aria-current="page"` no item ativo.
- Breadcrumbs com `aria-label="Você está aqui"` e item atual sem link.
- Links e botões com nomes acessíveis que contêm o texto visível (WCAG 2.5.3).
- Ícones decorativos com `aria-hidden="true"` e `focusable="false"`.

### Teclado e foco

- Foco visível com anel de 3 px (`--color-focus`) e offset.
- Ordem de tabulação segue a ordem visual.
- Diálogos (carrinho, menu e painel de acessibilidade):
  - `role="dialog"` e `aria-modal="true"`;
  - foco inicial no fechamento ou no primeiro controle;
  - foco preso dentro do painel;
  - fechamento com `Esc` e clique no overlay;
  - retorno do foco ao elemento que abriu.
- O scroll do body é bloqueado enquanto um diálogo está aberto.

### Formulários

- Todo campo tem `<label>` associado.
- Campos obrigatórios têm `required`, asterisco visual e texto “(obrigatório)” para
  leitores de tela.
- Dicas e erros são associados por `aria-describedby`.
- Campos inválidos recebem `aria-invalid="true"`.
- O checkout exibe um **resumo de erros** com links para os campos e move o foco para ele.
- O erro de tamanho na página de produto usa `role="alert"` e foca o grupo de tamanhos.
- Autocomplete adequado (`name`, `email`, `tel`, `postal-code`, `address-line1` etc.).

### Conteúdo dinâmico

- Resultados de busca e filtros usam `role="status"` com `aria-live="polite"`.
- Toasts usam `aria-live` e podem ser fechados manualmente.
- Quantidade, subtotal e carrinho são anunciados após alterações.
- Estados de carregamento usam `aria-busy` e skeletons `aria-hidden`.

### Percepção

- Contraste mínimo AA para texto e componentes.
- Nenhuma informação é transmitida apenas por cor: descontos têm texto e percentual,
  estoque tem texto, erros têm ícone e mensagem.
- Textos alternativos descrevem a peça e a ilustração, não o arquivo.
- Imagens têm `width`/`height` para evitar deslocamento de layout.
- Alto contraste opcional com fundo branco, texto preto e bordas reforçadas.
- Escala de texto de 100% a 150% sem quebra de layout.
- Redução de movimento por preferência do sistema ou por controle explícito.
- Layout responsivo de 390 px a 1440 px, sem rolagem horizontal.

### Formulário de checkout

- Validação no cliente e no servidor.
- Mensagens específicas por campo.
- CEP e telefone com `inputMode` adequado.
- Resumo do pedido sempre visível ao lado do formulário em desktop.
- Nenhum dado de cartão é solicitado; o pagamento é explicitamente simulado.

## Evidências de verificação

Auditoria automatizada com **axe-core** (tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa` e
`wcag22aa`) em novembro de 2026, nas rotas:

- `/`
- `/produtos`
- `/produtos/vestido-midi-terracota`
- `/acessibilidade`
- `/design-system`
- `/sobre`

Resultado: **0 violações** nas seis rotas após as correções.

Também foram verificados por automação de navegador:

- carregamento das 10 ilustrações sem imagens quebradas;
- abertura e fechamento do carrinho, do menu mobile e do painel de acessibilidade;
- seleção de tamanho, adição ao carrinho e checkout completo;
- exibição do resumo de erros ao enviar o formulário vazio;
- persistência de preferências de contraste;
- navegação para 404 e páginas institucionais;
- layout mobile em 390 × 844.

### Limitações da verificação

- Não houve teste com leitores de tela reais (NVDA, JAWS, VoiceOver ou TalkBack).
- Não houve teste com pessoas com deficiência.
- A auditoria automatizada cobre parte dos critérios; não substitui avaliação manual.
- As ilustrações SVG são placeholders; fotos reais precisarão de revisão de alt text.
- O alto contraste e a escala de texto foram testados nas páginas principais, não em
  todas as combinações de navegador.

## Vieses comportamentais aplicados

O baralho da Unidade II foi usado como repertório de técnicas. A escolha editorial foi
aplicar apenas as que podem ser explicadas e auditadas.

| Viés/técnica | Implementação | Onde | Contrapeso |
| --- | --- | --- | --- |
| **Ancoragem** | preço anterior riscado ao lado do atual | cards, produto, carrinho | nota diz que é o preço praticado antes da campanha, não valor inflado |
| **Prova social** | avaliações com autor e data, média, “mais escolhido”, compras na semana | home, produto, “mais escolhido” | comentários na íntegra; selo explicado; dados vêm dos pedidos do ateliê |
| **Escassez honesta** | quantidade disponível baseada no estoque | produto, cards | usa o estoque real do banco, decrementado a cada pedido; sem contador falso |
| **Efeito chamariz** | combo de 2 peças diferentes com 3% ao lado do combo de 3 peças diferentes com 15%; no carrinho, oferta de combo com a economia exata | página de produto, carrinho, checkout, faixa de combos | nota explica a comparação; avulso continua disponível; desconto calculado no servidor |
| **Contabilidade mental** | cashback de 5% em reais e economia incremental ao adicionar uma peça diferente | produto, carrinho, checkout, pedido | valores calculados no servidor; cashback é apresentado como crédito futuro |
| **Efeito padrão** | primeira cor pré-selecionada; entrega como opção inicial | produto, checkout | nota avisa; todas as cores têm o mesmo preço; retirada é alternativa |
| **Mera exposição** | ordenação “mais relevantes” combina destaque e vendas | catálogo, home | critério explicado; select permite reordenar |
| **Enquadramento** | “economize R$ X” junto do percentual | preços e combos | valor absoluto e percentual sempre juntos |
| **Viés do presente** | contagem regressiva da promoção | topo, produto | data final real gravada no banco; sem reinício artificial |
| **Aversão à perda** | frete grátis acima de R$ 199 | carrinho e checkout | barra mostra quanto falta e o valor é calculado sem esconder o frete |
| **Halo/priming** | texto editorial sobre linho, algodão e produção local | home, sobre | conteúdo informativo, sem promessa de benefício não comprovado |
| **Reciprocidade** | newsletter com conteúdo útil e sem spam | rodapé, home | aviso de uso do e-mail e possibilidade de sair |

## Unidade III — crescimento com os cards

A Unidade III usa os cards selecionados para aumentar conversão e valor do carrinho:
destaca produtos, facilita a composição de combos, reforça sinais de confiança e reduz
atrito até a finalização. Os estímulos devem apoiar a venda com dados e condições reais;
preços, estoque e descontos permanecem visíveis antes da compra.

| Card | Decisão e aplicação | Onde aparece | Contrapeso |
| --- | --- | --- | --- |
| **Blocamento** | checkout agrupado em contato, entrega e pagamento, com etapas numeradas para facilitar a conclusão | `CheckoutPage.jsx` | três grupos visíveis; resumo do pedido permanece ao lado |
| **Espaçamento** | produto e valores aparecem na página e voltam no resumo do checkout, reforçando a decisão e ajudando a concluir | `CheckoutPage.jsx` | dados úteis (nome, tamanho, cor e valores) aparecem para conferência |
| **Usabilidade estética** | apresentação visual consistente dá destaque aos produtos e aos caminhos de compra | design system, todas as rotas | controles, preços e condições continuam explícitos |
| **Von Restorff** | uma peça recebe destaque na curadoria para atrair atenção e gerar visitas ao produto | home | a coleção completa permanece disponível; destaque não esconde outras opções |
| **Dunning–Kruger** | tamanho mais escolhido oferece prova social para reduzir hesitação; caimento e medidas apoiam a escolha | página de produto | popularidade não é recomendação individual; alternativa de atendimento humano |
| **Porta na cara** | não aplicado | — | não fazemos oferta exagerada seguida de downsell para aproveitar a recusa |
| **Fala fácil** | frases diretas e instruções curtas reduzem atrito nos pontos de escolha e compra | produto e checkout | termos descrevem ações e custos; detalhes continuam disponíveis |
| **Negatividade** | estoque baixo recebe sinal visual e quantidade explícita para dar visibilidade à disponibilidade limitada | cards e página de produto | quantidade vem do estoque real; sem contador falso ou ocultação de indisponibilidade |
| **Competição** | não aplicado | — | sem rankings de clientes, comparação entre pessoas ou pressão por status |
| **Unidade** | combos de peças diferentes apresentam uma composição concreta e a economia por faixa | home, página de produto e carrinho | desconto e peças elegíveis ficam claros; compra individual continua disponível |

### Compromissos adicionais da Unidade III

- Prova social, destaque e estoque usam dados existentes, sem criar popularidade ou escassez.
- O desconto do combo e a economia em reais aparecem antes da finalização.
- Nenhum card justifica ocultar custos, reduzir alternativas ou dificultar a recusa.
- A curadoria e as sugestões de combo ajudam a vender mais, mantendo catálogo e compra avulsa acessíveis.

## Seletor de versões do protótipo

O seletor no topo alterna entre três estados e salva a escolha em
`localStorage` (`maria:prototype-version`):

| Versão | Camadas ativas |
| --- | --- |
| **Base** | sem os cards da Unidade II ou III; sem preço de referência, avaliações em destaque, combos progressivos, cashback promocional ou opções pré-selecionadas de cor e entrega |
| **Unidade II** | efeitos e contrapesos documentados para a Unidade II |
| **Unidade III** | Unidade II mais os ajustes e explicações da Unidade III |

A escolha também é enviada no checkout. Na versão base, o servidor não aplica desconto de
combo nem cashback; nas versões II e III, mantém as regras atuais. Assim, o total mostrado
na tela continua igual ao total registrado no pedido.

### Regras éticas adotadas

1. **Nada de escassez falsa.** Estoque, prazo e data final vêm do banco.
2. **Nada de prova social inventada em tempo real.** As avaliações são seed de
   demonstração e o README declara isso.
3. **Nada de preço “de” inflado.** O preço anterior é parte do seed e a interface explica
   sua origem.
4. **Nada de dark patterns de saída.** Fechar o carrinho, remover item e recusar newsletter
   são ações diretas.
5. **Nenhum custo surpresa.** Frete e cashback aparecem antes da confirmação.
6. **Transparência sob demanda.** O modo transparência pode ser ligado a qualquer momento
   no rodapé ou na página de acessibilidade.
7. **Acessibilidade não é opcional.** Persuadir não pode custar legibilidade, foco ou
   compreensão.

## Modo transparência

- Estado persistido em `localStorage` (`maria:preferences`).
- Ativado no rodapé (“Ativar modo transparência”) ou em `/acessibilidade`.
- Quando ativo, o componente `Nudge` aparece ao lado de cada técnica e explica:
  - qual viés está sendo usado;
  - por que ele funciona;
  - qual é o limite ético e a alternativa disponível.
- O modo não altera preços, estoque ou regras: apenas explica a interface.

## Preferências de acessibilidade

| Preferência | Opções | Implementação |
| --- | --- | --- |
| Escala de texto | 100%, 112,5%, 125%, 150% | `font-size` percentual no `<html>` |
| Alto contraste | ligado/desligado | `data-contrast="high"` e tokens alternativos |
| Redução de movimento | ligado/desligado | `data-motion="reduced"` + `prefers-reduced-motion` |
| Transparência | ligado/desligado | renderização dos componentes `Nudge` |

Todas são aplicadas imediatamente, persistem entre visitas e podem ser restauradas com
“Redefinir preferências”.

## Como manter

- Ao criar um componente, teste teclado, zoom de 200%, alto contraste e leitor de tela.
- Ao adicionar uma técnica de persuasão, adicione um `Nudge` correspondente e uma linha na
  tabela acima.
- Ao alterar cores, valide contraste antes de mergear.
- Rode o build e a auditoria axe antes de publicar.
- Atualize este documento quando a verificação mudar.
