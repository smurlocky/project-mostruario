import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Alert,
  Badge,
  Button,
  Dialog,
  Field,
  Nudge,
  PriceTag,
  ProgressBar,
  QuantityStepper,
  Rating,
  Skeleton,
  Switch,
} from "../design-system";
import { Icon } from "../components/Icon";
import { usePreferences } from "../context/PreferencesContext";
import { useToast } from "../context/ToastContext";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

const COLORS = [
  { token: "--color-bg", name: "Fundo", note: "Areia quente, base do mostruário." },
  { token: "--color-surface", name: "Superfície", note: "Cartões, campos e diálogos." },
  { token: "--color-ink", name: "Tinta", note: "Texto principal e botões escuros." },
  { token: "--color-muted", name: "Texto suave", note: "Apoio, legendas e dicas." },
  { token: "--color-accent", name: "Terracota", note: "Ação principal e ênfase." },
  { token: "--color-accent-soft", name: "Terracota suave", note: "Fundos de destaque." },
  { token: "--color-success", name: "Oliva", note: "Confirmações e economia." },
  { token: "--color-warning", name: "Ocre", note: "Atenção e estoque baixo." },
  { token: "--color-danger", name: "Vinho", note: "Erros e remoções." },
  { token: "--color-focus", name: "Foco", note: "Anel de foco visível (3px)." },
];

const TYPE_SCALE = [
  { token: "--text-5xl", label: "Display", sample: "Moda autoral" },
  { token: "--text-4xl", label: "Título de página", sample: "Coleção de verão" },
  { token: "--text-3xl", label: "Título de seção", sample: "As mais vistas" },
  { token: "--text-2xl", label: "Subtítulo", sample: "Camiseta Essencial" },
  { token: "--text-lg", label: "Texto grande", sample: "Tecido que respira." },
  { token: "--text-base", label: "Corpo", sample: "O linho melhora com o uso." },
  { token: "--text-sm", label: "Apoio", sample: "Trocas em até 7 dias." },
  { token: "--text-xs", label: "Legenda", sample: "Estoque atualizado." },
];

const SPACES = [1, 2, 3, 4, 6, 8, 12, 16];

export function DesignSystemPage() {
  useDocumentTitle("Design system");
  const { preferences, setPreference } = usePreferences();
  const { notify } = useToast();
  const [quantity, setQuantity] = useState(3);
  const [demoSwitch, setDemoSwitch] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);

  return (
    <>
      <header className="page-header">
        <div className="container">
          <span className="eyebrow">Documentação viva</span>
          <h1>Design system</h1>
          <p className="lead">
            Tokens, componentes e padrões de interação que mantêm o mostruário consistente,
            acessível e reconhecível. Tudo nesta página é renderizado com os mesmos
            componentes usados na loja.
          </p>
        </div>
      </header>

      <div className="container" style={{ paddingBottom: "var(--space-10)" }}>
        <section className="ds-section" aria-labelledby="cores-title">
          <div>
            <h2 id="cores-title">Cores</h2>
            <p>
              Paleta quente e terrosa inspirada no centro de João Pessoa. Cada par de texto e
              fundo foi verificado para atingir pelo menos 4,5:1 (WCAG 2.2 AA). No modo de
              alto contraste, os tokens são substituídos automaticamente.
            </p>
          </div>
          <div className="ds-swatches">
            {COLORS.map((color) => (
              <div className="ds-swatch" key={color.token}>
                <span
                  className="ds-swatch__chip"
                  style={{ background: `var(${color.token})` }}
                  aria-hidden="true"
                />
                <strong>{color.name}</strong>
                <code>{color.token}</code>
                <span className="muted">{color.note}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="ds-section" aria-labelledby="tipografia-title">
          <div>
            <h2 id="tipografia-title">Tipografia</h2>
            <p>
              Fraunces (serifada) para títulos e preços; Inter (sans) para textos, rótulos e
              interface. A escala usa rem para responder ao redimensionamento de texto.
            </p>
          </div>
          <div>
            {TYPE_SCALE.map((type) => (
              <div className="ds-type-row" key={type.token}>
                <span
                  style={{
                    fontFamily: type.label === "Corpo" || type.label === "Apoio" || type.label === "Legenda"
                      ? "var(--font-sans)"
                      : "var(--font-display)",
                    fontSize: `var(${type.token})`,
                    lineHeight: 1.15,
                  }}
                >
                  {type.sample}
                </span>
                <code>{type.token}</code>
              </div>
            ))}
          </div>
        </section>

        <section className="ds-section" aria-labelledby="espaco-title">
          <div>
            <h2 id="espaco-title">Espaçamento e raios</h2>
            <p>
              Grade de 4px. Os espaços mantêm ritmo vertical e respiro entre blocos; os raios
              variam de 2px (detalhes) a pill (ações).
            </p>
          </div>
          <div className="stack">
            {SPACES.map((space) => (
              <div className="ds-space-row" key={space}>
                <code>--space-{space}</code>
                <span
                  className="ds-space-row__bar"
                  style={{ width: `calc(var(--space-${space}) * 4)` }}
                />
                <span>{space * 4}px</span>
              </div>
            ))}
          </div>
          <div className="ds-demo__row">
            <span className="card card--padded" style={{ borderRadius: "var(--radius-xs)" }}>2px</span>
            <span className="card card--padded" style={{ borderRadius: "var(--radius-sm)" }}>6px</span>
            <span className="card card--padded" style={{ borderRadius: "var(--radius-md)" }}>12px</span>
            <span className="card card--padded" style={{ borderRadius: "var(--radius-lg)" }}>20px</span>
            <span className="card card--padded" style={{ borderRadius: "var(--radius-pill)" }}>pill</span>
          </div>
        </section>

        <section className="ds-section" aria-labelledby="componentes-title">
          <div>
            <h2 id="componentes-title">Componentes</h2>
            <p>
              Estados de foco, desabilitado e carregamento fazem parte do componente, não são
              improvisados na página. Alvos de toque têm no mínimo 44px de altura.
            </p>
          </div>

          <div className="ds-component-grid">
            <div className="ds-demo">
              <h3>Botões</h3>
              <div className="ds-demo__row">
                <Button>Primário</Button>
                <Button variant="secondary">Secundário</Button>
                <Button variant="ghost">Fantasma</Button>
                <Button variant="danger">Perigo</Button>
              </div>
              <div className="ds-demo__row">
                <Button size="sm">Pequeno</Button>
                <Button size="lg">Grande</Button>
                <Button loading>Carregando</Button>
                <Button disabled>Desabilitado</Button>
              </div>
              <p className="field__hint">
                O estado de carregamento mantém o rótulo e adiciona <code>aria-busy</code>.
              </p>
            </div>

            <div className="ds-demo">
              <h3>Badges</h3>
              <div className="ds-demo__row">
                <Badge>Neutro</Badge>
                <Badge tone="sale">-26%</Badge>
                <Badge tone="new">Novo</Badge>
                <Badge tone="stock">Estoque: 3</Badge>
                <Badge tone="success">Economia</Badge>
                <Badge tone="accent">Curadoria</Badge>
                <Badge tone="outline">Esgotada</Badge>
              </div>
            </div>

            <div className="ds-demo">
              <h3>Campos e erros</h3>
              <Field id="ds-name" label="Nome completo" required hint="Como está no documento.">
                {({ describedBy }) => (
                  <input
                    id="ds-name"
                    className="input"
                    defaultValue="Maria de Lourdes"
                    aria-describedby={describedBy}
                  />
                )}
              </Field>
              <Field id="ds-email" label="E-mail" required error="Digite um e-mail válido.">
                {({ describedBy, invalid }) => (
                  <input
                    id="ds-email"
                    className="input"
                    defaultValue="maria@"
                    aria-invalid={invalid || undefined}
                    aria-describedby={describedBy}
                  />
                )}
              </Field>
            </div>

            <div className="ds-demo">
              <h3>Avaliações e preço</h3>
              <Rating value={4.9} count={203} />
              <PriceTag price={28900} original={34900} size="lg" />
              <p className="price__installments">em até 3x de R$ 96,33 sem juros</p>
              <Nudge>
                Exemplo de nota de transparência. Ative o modo transparência para vê-la em
                todas as páginas.
              </Nudge>
              {!preferences.transparency ? (
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => setPreference("transparency", true)}
                >
                  <Icon name="eye" className="icon icon--sm" />
                  Ativar modo transparência
                </Button>
              ) : null}
            </div>

            <div className="ds-demo">
              <h3>Stepper e progresso</h3>
              <QuantityStepper value={quantity} onChange={setQuantity} min={1} max={10} />
              <p className="field__hint">
                Com {quantity} peças, desconto de {quantity >= 3 ? "15%" : quantity === 2 ? "3%" : "0%"}.
              </p>
              <ProgressBar value={14900} max={19900} freeShippingThresholdCents={19900} />
              <p className="field__hint">R$ 149,00 de R$ 199,00 para frete grátis.</p>
            </div>

            <div className="ds-demo">
              <h3>Switch e avisos</h3>
              <Switch
                id="ds-switch"
                checked={demoSwitch}
                onChange={setDemoSwitch}
                title="Receber novidades"
                description="Exemplo de interruptor com rótulo e descrição."
              />
              <Alert tone="info" title="Informação">
                Texto de apoio para orientar sem interromper.
              </Alert>
              <Alert tone="danger" title="Erro">
                Mensagem de erro com ação clara.
              </Alert>
            </div>

            <div className="ds-demo">
              <h3>Diálogos e toasts</h3>
              <p className="field__hint">
                O diálogo prende o foco, fecha com Esc e devolve o foco ao botão de origem.
              </p>
              <div className="ds-demo__row">
                <Button onClick={() => setDialogOpen(true)}>Abrir diálogo</Button>
                <Button
                  variant="secondary"
                  onClick={() =>
                    notify("Exemplo de aviso anunciado por região viva.", { tone: "success" })
                  }
                >
                  Disparar toast
                </Button>
              </div>
              <Skeleton style={{ height: 18, width: "70%" }} />
            </div>
          </div>
        </section>

        <section className="ds-section" aria-labelledby="padroes-title">
          <div>
            <h2 id="padroes-title">Padrões de interação</h2>
          </div>
          <ul className="stack" style={{ paddingLeft: "var(--space-5)" }}>
            <li><strong>Foco visível:</strong> anel de 3px com contraste mínimo de 3:1 em qualquer fundo.</li>
            <li><strong>Alvos de toque:</strong> mínimo de 44px de altura para ações; 24px para controles densos.</li>
            <li><strong>Erros:</strong> resumo no topo, mensagem junto ao campo e foco no primeiro problema.</li>
            <li><strong>Movimento:</strong> transições curtas e respeito a prefers-reduced-motion e ao ajuste manual.</li>
            <li><strong>Conteúdo:</strong> títulos hierárquicos, landmarks, links descritivos e textos alternativos.</li>
            <li><strong>Transparência:</strong> técnicas de persuasão podem ser explicadas no modo transparência.</li>
          </ul>
        </section>

        <div className="card card--padded cluster" style={{ justifyContent: "space-between" }}>
          <div>
            <h2 style={{ fontSize: "var(--text-xl)" }}>Quer ver os detalhes de acessibilidade?</h2>
            <p className="muted" style={{ fontSize: "var(--text-sm)" }}>
              A declaração lista recursos, testes, limitações e contato.
            </p>
          </div>
          <Button as={Link} to="/acessibilidade" size="sm">
            Ver declaração
          </Button>
        </div>
      </div>

      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title="Exemplo de diálogo acessível"
        describedBy="ds-dialog-description"
      >
        <div className="stack">
          <p id="ds-dialog-description">
            Este painel usa <code>role="dialog"</code>, <code>aria-modal="true"</code> e
            prende o foco enquanto está aberto. Use Tab para circular e Esc para fechar.
          </p>
          <div className="cluster">
            <Button onClick={() => setDialogOpen(false)}>Entendi</Button>
            <Button variant="secondary" onClick={() => setDialogOpen(false)}>
              Fechar
            </Button>
          </div>
        </div>
      </Dialog>
    </>
  );
}
