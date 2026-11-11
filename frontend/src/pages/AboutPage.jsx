import { Link } from "react-router-dom";
import { Button } from "../design-system";
import { Icon } from "../components/Icon";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const VALUES = [
  {
    icon: "leaf",
    title: "Tecido que respira",
    text: "Algodão, linho e viscose escolhidos para o calor da Paraíba. Nada de tecido que gruda.",
  },
  {
    icon: "scissors",
    title: "Produção pequena",
    text: "Tiragens curtas, costuradas por gente daqui. Menos desperdício, mais cuidado com cada peça.",
  },
  {
    icon: "heart",
    title: "Atendimento de verdade",
    text: "Você fala com quem escolheu o tecido e conhece o caimento. Sem robô, sem script.",
  },
];

export function AboutPage() {
  useDocumentTitle("O ateliê");

  return (
    <>
      <div className="container" style={{ paddingTop: "var(--space-5)" }}>
        <Breadcrumbs items={[{ label: "Início", to: "/" }, { label: "O ateliê" }]} />
      </div>

      <section className="container about-hero">
        <div className="stack">
          <span className="eyebrow">Desde 2014, no Centro de João Pessoa</span>
          <h1 style={{ fontSize: "var(--text-4xl)" }}>
            Roupa feita devagar, para ser usada por muito tempo.
          </h1>
          <p className="lead">
            O Ateliê Mariá nasceu de uma mesa de costura, duas máquinas e uma ideia simples:
            fazer roupas que caibam na vida real — no trabalho, na praia, no aniversário da
            amiga.
          </p>
          <p className="muted">
            A gente desenha, prova, ajusta e costura em pequenas quantidades. Isso significa
            que algumas peças acabam rápido e outras voltam com tecido novo. Se você não
            encontrar seu tamanho, fale com a gente: a gente dá um jeito.
          </p>
          <div className="hero__actions">
            <Button as={Link} to="/produtos">
              Ver coleção
              <Icon name="arrow-right" className="icon icon--sm" />
            </Button>
            <Button
              as="a"
              href="mailto:oi@ateliemaria.com.br"
              variant="secondary"
            >
              Falar com o ateliê
            </Button>
          </div>
        </div>

        <div className="about-hero__media">
          <img
            src="/products/vestido-midi.svg"
            alt="Ilustração de um vestido midi terracota com amarração na cintura"
            width="800"
            height="1000"
          />
        </div>
      </section>

      <section className="section--surface section" aria-labelledby="valores-title">
        <div className="container">
          <div className="section-head">
            <div className="section-head__text">
              <span className="eyebrow">O que nos guia</span>
              <h2 id="valores-title">Nossos valores</h2>
            </div>
          </div>
          <div className="about-grid">
            {VALUES.map((value) => (
              <article className="about-card" key={value.title}>
                <span className="about-card__icon">
                  <Icon name={value.icon} className="icon" />
                </span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="como-comprar" aria-labelledby="como-comprar-title">
        <div className="container container--narrow stack">
          <span className="eyebrow">Sem mistério</span>
          <h2 id="como-comprar-title">Como comprar</h2>
          <ol className="stack" style={{ paddingLeft: "var(--space-5)", color: "var(--color-ink-soft)" }}>
            <li>
              <strong>Escolha as peças</strong> no mostruário e separe o tamanho e a cor.
              O estoque exibido é o mesmo do ateliê.
            </li>
            <li>
              <strong>Finalize o pedido</strong> informando seus dados. Você pode escolher
              entrega em João Pessoa ou retirada gratuita no ateliê.
            </li>
            <li>
              <strong>A gente confirma</strong> por e-mail ou telefone em até 1 dia útil.
              Nenhum pagamento é cobrado neste protótipo.
            </li>
            <li>
              <strong>Receba ou retire</strong>. A entrega leva até 2 dias úteis; a retirada
              acontece de terça a sábado, das 9h às 18h.
            </li>
          </ol>
          <p className="muted">
            Combos com 2 peças diferentes têm 3% de desconto; com 3 peças diferentes ou
            mais, 15%, limitado a R$ 150. O desconto é aplicado automaticamente — não
            precisa de cupom.
          </p>
        </div>
      </section>

      <section className="section--surface section" id="trocas" aria-labelledby="trocas-title">
        <div className="container container--narrow stack">
          <span className="eyebrow">Cuidado depois da compra</span>
          <h2 id="trocas-title">Trocas e devoluções</h2>
          <div className="card card--padded stack">
            <p>
              Você tem <strong>7 dias corridos</strong> para solicitar troca ou devolução,
              contados a partir do recebimento. A peça precisa estar sem uso, com etiqueta e
              embalagem original.
            </p>
            <p>
              Para iniciar, escreva para <a className="link-underline" href="mailto:oi@ateliemaria.com.br">oi@ateliemaria.com.br</a>{" "}
              com o código do pedido. A gente combina a retirada ou a troca no ateliê.
            </p>
            <p className="muted">
              Peças com defeito de costura são trocadas sem custo em qualquer prazo. Se
              precisar de ajuste de comprimento, o ateliê faz o orçamento na hora.
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="visite-title">
        <div className="container">
          <div className="kit-band" style={{ background: "var(--color-ink)" }}>
            <div className="kit-band__grid">
              <div>
                <span className="eyebrow">Venha provar</span>
                <h2 id="visite-title">A porta está aberta</h2>
                <p>
                  Rua das Trincheiras, 100 — Centro, João Pessoa. Terça a sábado, das 9h às
                  18h. Se vier de longe, avisa que a gente separa as peças para você.
                </p>
                <div className="kit-band__actions">
                  <Button as={Link} to="/produtos">
                    Ver coleção
                  </Button>
                  <Button
                    as="a"
                    href="mailto:oi@ateliemaria.com.br"
                    variant="secondary"
                  >
                    Agendar visita
                  </Button>
                </div>
              </div>
              <dl className="info-list" style={{ color: "var(--color-surface)" }}>
                <div>
                  <dt style={{ color: "rgba(255,253,248,0.6)" }}>Endereço</dt>
                  <dd>Rua das Trincheiras, 100<br />Centro · João Pessoa, PB</dd>
                </div>
                <div>
                  <dt style={{ color: "rgba(255,253,248,0.6)" }}>Horário</dt>
                  <dd>Terça a sábado<br />9h às 18h</dd>
                </div>
                <div>
                  <dt style={{ color: "rgba(255,253,248,0.6)" }}>Contato</dt>
                  <dd>(83) 99999-0000<br />oi@ateliemaria.com.br</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="section--tight">
        <div className="container container--narrow">
          <div className="card card--padded cluster" style={{ justifyContent: "space-between" }}>
            <div>
              <h2 style={{ fontSize: "var(--text-xl)" }}>Quer entender as escolhas deste site?</h2>
              <p className="muted" style={{ fontSize: "var(--text-sm)" }}>
                Publicamos o design system, as decisões de acessibilidade e as técnicas de
                persuasão usadas no mostruário.
              </p>
            </div>
            <div className="cluster">
              <Button as={Link} to="/design-system" variant="secondary" size="sm">
                Design system
              </Button>
              <Button as={Link} to="/acessibilidade" size="sm">
                Acessibilidade
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
