import { Link } from "react-router-dom";
import { Alert, Button, Nudge, Rating } from "../design-system";
import { useResource } from "../hooks/useResource";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { api } from "../lib/api";
import { formatBRL } from "../lib/format";
import { buildComboExample } from "../lib/pricing";
import { useStore } from "../context/StoreContext";
import { ProductGrid } from "../components/ProductGrid";
import { ProductGridSkeleton } from "../design-system";
import { Newsletter } from "../components/Newsletter";
import { Icon } from "../components/Icon";
import { usePrototypeVersion } from "../context/PrototypeVersionContext";

const FALLBACK_CATEGORIES = [
  { name: "Vestidos", count: 2 },
  { name: "Camisetas", count: 1 },
  { name: "Camisas", count: 2 },
  { name: "Calças", count: 1 },
  { name: "Saias", count: 1 },
  { name: "Casacos", count: 1 },
  { name: "Shorts", count: 1 },
  { name: "Alfaiataria", count: 1 },
];

const TESTIMONIALS = [
  {
    quote:
      "Comprei uma camiseta e voltei para comprar mais duas. O tecido é macio e não deformou depois de lavar.",
    author: "Marina L.",
    product: "Camiseta Essencial Pima",
    slug: "camiseta-essencial-pima",
  },
  {
    quote:
      "Usei o vestido num casamento e me senti linda. A amarração ajuda muito a ajustar no corpo.",
    author: "Júlia P.",
    product: "Vestido Midi Terracota",
    slug: "vestido-midi-terracota",
  },
  {
    quote:
      "Parece alfaiataria, mas é confortável como moletom. Uso para trabalhar todos os dias.",
    author: "Camila T.",
    product: "Calça Wide Leg Oliva",
    slug: "calca-wide-leg-oliva",
  },
];

const BENEFITS = [
  {
    icon: "truck",
    title: "Frete grátis acima de R$ 199",
    text: "Entrega em João Pessoa em até 2 dias úteis.",
  },
  {
    icon: "store",
    title: "Retirada no ateliê",
    text: "Rua das Trincheiras, Centro. De terça a sábado.",
  },
  {
    icon: "refresh",
    title: "Trocas em 7 dias",
    text: "Sem burocracia, direto com a gente.",
  },
  {
    icon: "heart",
    title: "Atendimento humano",
    text: "Uma pessoa de verdade responde no WhatsApp.",
  },
];

export function HomePage() {
  useDocumentTitle("Início");
  const { hasUnit2, hasUnit3 } = usePrototypeVersion();
  const store = useStore();
  const featured = useResource(
    (signal) =>
      api.products(
        { ...(hasUnit2 ? { featured: true } : { sort: "novidades" }), limit: 8 },
        signal,
      ),
    [hasUnit2],
  );
  const categories = useResource((signal) => api.categories(signal), []);

  const products = featured.data || [];
  const heroMain = products[0];
  const heroSmall = products[1];
  const highlight = products[2] || products[0];
  const kitProduct = products[0];
  const comboExample = kitProduct
    ? buildComboExample(
        kitProduct.price_cents,
        store.combo_tiers,
        store.max_combo_discount_cents,
      )
    : [];
  const visibleCategories = (categories.data || FALLBACK_CATEGORIES).slice(0, 8);

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero__grid">
          <div className="hero__content">
            <span className="eyebrow">Ateliê Mariá · João Pessoa</span>
            <h1 className="hero__title" id="hero-title">
              Roupa para viver o dia inteiro, feita <em>perto de você</em>.
            </h1>
            <p className="lead">
              Peças autorais em pequenas tiragens, tecidos que respiram e uma equipe que
              atende pelo nome. Prove no ateliê ou receba em casa.
            </p>
            <div className="hero__actions">
              <Button as={Link} to="/produtos" size="lg">
                Ver coleção
                <Icon name="arrow-right" className="icon icon--sm" />
              </Button>
              <Button as={Link} to="/sobre" variant="secondary" size="lg">
                Conhecer o ateliê
              </Button>
            </div>
            <p className="hero__trust">
              <span>
                <Icon name="check" className="icon icon--sm" />
                Trocas em 7 dias
              </span>
              <span>
                <Icon name="check" className="icon icon--sm" />
                Pix, cartão ou dinheiro
              </span>
              <span>
                <Icon name="check" className="icon icon--sm" />
                Produção local
              </span>
            </p>
            {highlight && hasUnit3 ? (
              <div className="hero-highlight">
                <Link className="hero-highlight__product" to={`/produtos/${highlight.slug}`}>
                  <img
                    src={highlight.image}
                    alt={highlight.image_alt}
                    width="800"
                    height="1000"
                    loading="eager"
                  />
                  <span className="hero-highlight__details">
                    <span className="eyebrow">Destaque da Unidade III</span>
                    <strong>{highlight.name}</strong>
                    <span className="hero-highlight__link">Ver peça</span>
                  </span>
                </Link>
                <Nudge minVersion="unit3">
                  Uma peça recebe destaque na curadoria da semana (efeito Von Restorff).
                  A coleção completa continua disponível em “Ver coleção”.
                </Nudge>
              </div>
            ) : null}
          </div>

          <div className="hero__visual" aria-label="Seleção de peças da coleção">
            {heroMain ? (
              <div className="hero__image hero__image--main">
                <img
                  src={heroMain.image}
                  alt={heroMain.image_alt}
                  width="800"
                  height="1000"
                  fetchPriority="high"
                />
              </div>
            ) : (
              <div className="hero__image hero__image--main skeleton" aria-hidden="true" />
            )}

            {heroSmall ? (
              <div className="hero__image hero__image--small">
                <img
                  src={heroSmall.image}
                  alt={heroSmall.image_alt}
                  width="800"
                  height="1000"
                  loading="lazy"
                />
              </div>
            ) : null}

          </div>
        </div>
      </section>

      {hasUnit3 ? (
        <section className="unit3-overview" aria-labelledby="unit3-overview-title">
          <div className="container unit3-overview__inner">
            <div>
              <span className="eyebrow">O que muda nesta versão</span>
              <h2 id="unit3-overview-title">Unidade III: mais contexto nas escolhas</h2>
            </div>
            <ul className="unit3-overview__list">
              <li><strong>Produto:</strong> orientação de tamanho e estoque em linguagem neutra.</li>
              <li><strong>Checkout:</strong> contato, entrega e pagamento em três etapas numeradas.</li>
              <li><strong>Vitrine:</strong> uma peça em destaque; o restante da coleção segue acessível.</li>
            </ul>
          </div>
        </section>
      ) : null}

      <section className="section--tight" aria-label="Vantagens de comprar no ateliê">
        <div className="container benefits">
          {BENEFITS.map((benefit) => (
            <div className="benefit" key={benefit.title}>
              <span className="benefit__icon">
                <Icon name={benefit.icon} className="icon" />
              </span>
              <div>
                <p className="benefit__title">{benefit.title}</p>
                <p className="benefit__text">{benefit.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="mais-vistos-title">
        <div className="container">
          <div className="section-head">
            <div className="section-head__text">
              <span className="eyebrow">{hasUnit2 ? "Escolhas de quem já provou" : "Coleção"}</span>
              <h2 id="mais-vistos-title">{hasUnit2 ? "As peças mais vistas da semana" : "Conheça algumas peças"}</h2>
              <p>
                {hasUnit2
                  ? "Selecionamos as peças que mais saíram do provador nesta semana. Ordem atualizada a partir do interesse real no mostruário."
                  : "Uma seleção da coleção para você conhecer com calma. Veja o mostruário completo quando quiser."}
              </p>
            </div>
            <div className="section-head__actions">
              <Button as={Link} to="/produtos" variant="secondary" size="sm">
                Ver todas
                <Icon name="arrow-right" className="icon icon--sm" />
              </Button>
            </div>
          </div>
          {hasUnit2 ? <Nudge>
            A ordem desta vitrine considera visualizações e compras recentes (efeito de mera
            exposição e prova social). O estoque exibido é o real do ateliê.
          </Nudge> : null}

          <div style={{ marginTop: "var(--space-5)" }}>
            {featured.loading ? <ProductGridSkeleton count={4} /> : null}
            {featured.error ? (
              <Alert tone="danger" title="Não conseguimos carregar a vitrine">
                <p>{featured.error.message}</p>
                <Button variant="secondary" size="sm" onClick={featured.reload} style={{ marginTop: "var(--space-3)" }}>
                  Tentar de novo
                </Button>
              </Alert>
            ) : null}
            {products.length > 0 ? <ProductGrid products={products.slice(0, 4)} /> : null}
          </div>
        </div>
      </section>

      <section className="section--surface section" aria-labelledby="categorias-title">
        <div className="container">
          <div className="section-head">
            <div className="section-head__text">
              <span className="eyebrow">Encontre o seu</span>
              <h2 id="categorias-title">Navegue por categoria</h2>
            </div>
          </div>

          <div className="category-grid">
            {visibleCategories.map((category) => (
              <Link
                key={category.name}
                className="category-card"
                to={`/produtos?categoria=${encodeURIComponent(category.name)}`}
              >
                <span>
                  <span className="category-card__name">{category.name}</span>
                  <span className="category-card__count">
                    {category.count} {category.count === 1 ? "peça" : "peças"}
                  </span>
                </span>
                <Icon name="arrow-up-right" className="icon icon--sm" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {hasUnit2 ? <section className="section" aria-labelledby="editorial-title">
        <div className="container editorial">
          <div className="editorial__media">
            <img
              src="/products/camisa-linho.svg"
              alt="Ilustração de uma camisa de linho areia com botões de coco"
              width="800"
              height="1000"
              loading="lazy"
            />
            <div className="editorial__stamp">
              <strong>Linho lavado</strong>
              <span>tecido que melhora com o uso</span>
            </div>
          </div>

          <div className="editorial__content">
            <span className="eyebrow">Feito para durar</span>
            <h2 id="editorial-title">Menos peças, mais histórias</h2>
            <p className="lead">
              A gente escolhe tecidos que aguentam o calor da Paraíba e costuras que não
              desistem na terceira lavagem. Cada peça é pensada para ser usada muitas vezes —
              e para envelhecer bem.
            </p>
            <p className="muted">
              O linho amassa, o algodão encolhe um pouco, o tricô ganha forma. A gente conta
              isso antes da compra, porque cuidar bem começa com informação honesta.
            </p>
            <Nudge>
              Fotografia editorial, luz quente e vocabulário de qualidade reforçam a percepção
              de valor (efeito halo e priming). As características técnicas são as mesmas da
              ficha do produto.
            </Nudge>
            <Button as={Link} to="/sobre" variant="ghost" size="sm">
              Nossa história
              <Icon name="arrow-right" className="icon icon--sm" />
            </Button>
          </div>
        </div>
      </section> : null}

      {hasUnit2 ? <section className="section" aria-labelledby="kits-title">
        <div className="container">
          <div className="kit-band">
            <div className="kit-band__grid">
              <div>
                <span className="eyebrow">Compre junto, economize junto</span>
                <h2 id="kits-title">Combos que fazem sentido</h2>
                <p>
                  Quanto mais peças diferentes no carrinho, maior o desconto. Sem cupom,
                  sem letra miúda: o desconto aparece automaticamente no carrinho.
                </p>
                <div className="kit-band__actions">
                  <Button as={Link} to="/produtos">
                    Montar meu combo
                  </Button>
                  <Button as={Link} to="/sobre#como-comprar" variant="secondary">
                    Como funciona
                  </Button>
                </div>
                <Nudge>
                  O combo de 2 peças diferentes tem desconto pequeno de propósito: ele
                  serve de comparação para o de 3 peças diferentes, que tem o melhor
                  percentual (efeito chamariz). Você pode comprar 1 peça avulsa normalmente.
                </Nudge>
              </div>

              <div className="kit-visual" aria-label="Exemplo de preços dos combos">
                {kitProduct ? (
                  <>
                    {comboExample.map((bundle) => (
                      <div
                        key={bundle.id}
                        className={`kit-visual__row ${
                          bundle.highlight ? "kit-visual__row--highlight" : ""
                        }`}
                      >
                        <span className="kit-visual__label">
                          {bundle.label}
                          {bundle.highlight ? (
                            <Icon name="sparkle" className="icon icon--sm" />
                          ) : null}
                        </span>
                        <span className="kit-visual__price">
                          {formatBRL(bundle.price_cents)}
                        </span>
                      </div>
                    ))}
                    <p className="kit-visual__note">
                      Exemplo ilustrativo com peças de valor igual ao de{" "}
                      {kitProduct.name.toLowerCase()}. O desconto vale para peças diferentes
                      no carrinho.
                    </p>
                  </>
                ) : (
                  <p className="kit-visual__note">Carregando exemplo de combo…</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section> : null}

      {hasUnit2 ? <section className="section--surface section" aria-labelledby="depoimentos-title">
        <div className="container">
          <div className="section-head">
            <div className="section-head__text">
              <span className="eyebrow">Quem já vestiu</span>
              <h2 id="depoimentos-title">Avaliações de clientes</h2>
              <p>
                Depoimentos de quem comprou e voltou. Nada aqui foi escrito pela equipe do
                ateliê.
              </p>
            </div>
          </div>
          <Nudge>
            Exibir avaliações e números de compra é prova social. As notas e os comentários
            são os mesmos cadastrados na ficha de cada peça.
          </Nudge>

          <div className="testimonial-grid" style={{ marginTop: "var(--space-5)" }}>
            {TESTIMONIALS.map((testimonial) => (
              <figure className="testimonial" key={testimonial.author}>
                <Rating value={5} count={undefined} showCount={false} />
                <blockquote className="testimonial__quote">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="testimonial__author">
                  <span className="testimonial__avatar" aria-hidden="true">
                    {testimonial.author.charAt(0)}
                  </span>
                  <span>
                    <strong>{testimonial.author}</strong>
                    <br />
                    <Link className="link-underline" to={`/produtos/${testimonial.slug}`}>
                      {testimonial.product}
                    </Link>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section> : null}

      <section className="section--tight">
        <div className="container">
          <Newsletter />
        </div>
      </section>
    </>
  );
}
