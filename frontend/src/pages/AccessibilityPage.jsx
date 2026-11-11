import { Link } from "react-router-dom";
import { Alert, Button } from "../design-system";
import { AccessibilitySettings } from "../components/AccessibilitySettings";
import { Icon } from "../components/Icon";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const FEATURES = [
  {
    icon: "type",
    title: "Texto redimensionável",
    text: "A interface usa unidades relativas e pode crescer até 150% pelo painel, além do zoom do navegador.",
  },
  {
    icon: "contrast",
    title: "Contraste e alto contraste",
    text: "As cores de texto seguem a WCAG 2.2 AA e existe um modo de alto contraste com bordas reforçadas.",
  },
  {
    icon: "accessibility",
    title: "Navegação por teclado",
    text: "Todos os controles são acessíveis com Tab, Enter, Espaço e setas. O foco é sempre visível.",
  },
  {
    icon: "eye",
    title: "Textos alternativos",
    text: "Imagens de produto têm descrição textual. Ícones decorativos são ocultados de tecnologias assistivas.",
  },
  {
    icon: "info",
    title: "Formulários com rótulos e erros",
    text: "Cada campo tem rótulo persistente, dica e mensagem de erro ligada ao campo via aria-describedby.",
  },
  {
    icon: "motion",
    title: "Movimento controlado",
    text: "Respeitamos prefers-reduced-motion e oferecemos um interruptor para desligar animações.",
  },
  {
    icon: "bag",
    title: "Status anunciados",
    text: "Mudanças no carrinho e avisos usam regiões vivas para serem anunciados sem tirar o foco.",
  },
  {
    icon: "shield",
    title: "Sem autenticação obrigatória",
    text: "A compra pode ser feita como visitante, sem senha ou etapas de login (WCAG 3.3.8).",
  },
];

export function AccessibilityPage() {
  useDocumentTitle("Acessibilidade");

  return (
    <>
      <header className="page-header">
        <div className="container">
          <span className="eyebrow">Compromisso público</span>
          <h1>Acessibilidade</h1>
          <p className="lead">
            Este mostruário foi construído para ser usado por pessoas com diferentes corpos,
            sentidos e formas de navegar. Nosso alvo é a conformidade com a WCAG 2.2 nível AA
            e a norma ABNT NBR 17225.
          </p>
        </div>
      </header>

      <section className="section--tight" aria-labelledby="preferencias-title">
        <div className="container">
          <div className="settings-card">
            <h2 id="preferencias-title">Ajustes rápidos</h2>
            <AccessibilitySettings showIntro={false} />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="recursos-title">
        <div className="container">
          <div className="section-head">
            <div className="section-head__text">
              <span className="eyebrow">O que já está implementado</span>
              <h2 id="recursos-title">Recursos de acessibilidade</h2>
            </div>
          </div>
          <div className="a11y-features">
            {FEATURES.map((feature) => (
              <article className="a11y-feature" key={feature.title}>
                <Icon name={feature.icon} className="icon" />
                <div>
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section--surface section" aria-labelledby="tecnico-title">
        <div className="container container--narrow stack">
          <span className="eyebrow">Detalhes técnicos</span>
          <h2 id="tecnico-title">Como testamos</h2>
          <ul className="stack" style={{ paddingLeft: "var(--space-5)" }}>
            <li>Revisão manual de estrutura semântica, landmarks e hierarquia de títulos.</li>
            <li>Navegação completa apenas por teclado, incluindo carrinho, menu e diálogos.</li>
            <li>Verificação de contraste de textos e componentes interativos com cálculo WCAG.</li>
            <li>Teste de redimensionamento de texto e de zoom do navegador.</li>
            <li>Leitura de telas com regiões vivas para carrinho, formulários e avisos.</li>
            <li>Teste com prefers-reduced-motion e com o módulo de alto contraste.</li>
          </ul>
          <Alert tone="warning" title="Limitações conhecidas">
            <ul style={{ paddingLeft: "var(--space-5)", marginTop: "var(--space-2)" }}>
              <li>
                As imagens de produto são ilustrações técnicas; fotos reais terão descrição
                revisada antes da publicação.
              </li>
              <li>
                Este protótipo ainda não passou por testes com pessoas usuárias de leitores de
                tela. O próximo passo é uma rodada de testes moderados.
              </li>
              <li>
                O mapa de endereço não está incorporado; os dados de localização são textuais
                para não depender de conteúdo de terceiros.
              </li>
            </ul>
          </Alert>
          <p className="muted">
            Encontrou uma barreira? Escreva para{" "}
            <a className="link-underline" href="mailto:acessibilidade@ateliemaria.com.br">
              acessibilidade@ateliemaria.com.br
            </a>
            . Respondemos em até 2 dias úteis e registramos cada relato.
          </p>
        </div>
      </section>

      <section className="section" id="privacidade" aria-labelledby="privacidade-title">
        <div className="container container--narrow stack">
          <span className="eyebrow">Transparência de dados</span>
          <h2 id="privacidade-title">Privacidade e dados</h2>
          <div className="card card--padded stack">
            <p>
              <strong>Carrinho e preferências:</strong> ficam no armazenamento local do seu
              navegador. Você pode apagar ao limpar os dados do site.
            </p>
            <p>
              <strong>Pedidos:</strong> nome, e-mail, telefone e endereço são gravados no
              banco do ateliê apenas para separar, entregar e dar suporte à compra.
            </p>
            <p>
              <strong>Pagamento:</strong> este protótipo não coleta nem armazena dados de
              cartão. Nenhuma cobrança é feita.
            </p>
            <p>
              <strong>Sem rastreamento:</strong> não usamos pixels de terceiros, cookies de
              publicidade ou perfilamento. As estatísticas de “mais vistas” são internas e
              anônimas.
            </p>
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="container container--narrow">
          <div className="card card--padded cluster" style={{ justifyContent: "space-between" }}>
            <div>
              <h2 style={{ fontSize: "var(--text-xl)" }}>Veja também o design system</h2>
              <p className="muted" style={{ fontSize: "var(--text-sm)" }}>
                Tokens, componentes e padrões de interação documentados em uma página viva.
              </p>
            </div>
            <Button as={Link} to="/design-system" variant="secondary">
              Abrir design system
              <Icon name="arrow-right" className="icon icon--sm" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
