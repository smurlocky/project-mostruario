import { Link, useLocation, useParams } from "react-router-dom";
import { Alert, Button, Nudge, Skeleton } from "../design-system";
import { Icon } from "../components/Icon";
import { useResource } from "../hooks/useResource";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { api } from "../lib/api";
import { usePrototypeVersion } from "../context/PrototypeVersionContext";
import { formatBRL, formatDate, plural } from "../lib/format";

export function OrderPage() {
  const { hasUnit2 } = usePrototypeVersion();
  const { code } = useParams();
  const location = useLocation();
  const initialOrder = location.state?.order;
  const resource = useResource((signal) => api.order(code, signal), [code]);
  const order = resource.data || initialOrder;

  useDocumentTitle(order ? `Pedido ${order.code}` : "Pedido");

  if (!order && resource.loading) {
    return (
      <div className="container confirmation" aria-busy="true">
        <div className="confirmation__hero">
          <Skeleton style={{ width: 64, height: 64, borderRadius: "50%" }} />
          <Skeleton style={{ height: 48, width: "60%" }} />
          <Skeleton style={{ height: 20, width: "40%" }} />
        </div>
        <div className="confirmation__grid">
          <Skeleton style={{ height: 320, borderRadius: "var(--radius-lg)" }} />
          <Skeleton style={{ height: 240, borderRadius: "var(--radius-lg)" }} />
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="container">
        <div className="empty-state" style={{ marginBlock: "var(--space-16)" }}>
          <Icon name="info" className="icon" />
          <h1>Pedido não encontrado</h1>
          <p className="muted">
            {resource.error?.message ||
              "Confira o código do pedido ou fale com o ateliê para encontrarmos sua compra."}
          </p>
          <Button as={Link} to="/produtos">
            Voltar à coleção
          </Button>
        </div>
      </div>
    );
  }

  const firstName = order.customer_name.split(" ")[0];
  const isPickup = order.shipping_method === "pickup";

  return (
    <div className="confirmation">
      <div className="container">
        <div className="confirmation__hero">
          <span className="confirmation__icon">
            <Icon name="check" className="icon" />
          </span>
          <span className="eyebrow">Pedido confirmado</span>
          <h1>Obrigada, {firstName}!</h1>
          <p className="lead" style={{ maxWidth: "55ch" }}>
            Sua reserva foi registrada no ateliê. Vamos confirmar os detalhes por e-mail ou
            telefone antes de separar as peças.
          </p>
          <span className="confirmation__code">
            <Icon name="gift" className="icon icon--sm" />
            {order.code}
          </span>
          <span className="status-pill">
            <Icon name="check" className="icon icon--sm" />
            Status: {order.status}
          </span>
        </div>

        <div className="confirmation__grid">
          <section className="confirmation__card" aria-labelledby="itens-pedido">
            <div className="cluster" style={{ justifyContent: "space-between" }}>
              <h2 className="order-summary__title" id="itens-pedido">
                Itens do pedido
              </h2>
              <span className="muted" style={{ fontSize: "var(--text-xs)" }}>
                {plural(
                  order.items.reduce((total, item) => total + item.quantity, 0),
                  "peça",
                  "peças",
                )}
              </span>
            </div>

            <div className="confirm-items">
              {order.items.map((item, index) => (
                <div className="confirm-item" key={`${item.product_id}-${index}`}>
                  <div className="summary-item__media">
                    <img src={item.image} alt="" width="64" height="80" />
                  </div>
                  <div>
                    <p className="summary-item__name">{item.product_name}</p>
                    <p className="summary-item__meta">
                      Tam. {item.size} · {item.color} · {item.quantity}x{" "}
                      {formatBRL(item.unit_price_cents)}
                    </p>
                    {item.discount_cents > 0 ? (
                      <p className="field__hint" style={{ color: "var(--color-success)" }}>
                        Desconto por peças diferentes: -{formatBRL(item.discount_cents)}
                      </p>
                    ) : null}
                  </div>
                  <span className="summary-item__price">{formatBRL(item.line_total_cents)}</span>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>{formatBRL(order.subtotal_cents)}</span>
              </div>
              {order.discount_cents > 0 ? (
                <div className="summary-row summary-row--discount">
                  <span>Desconto por peças diferentes</span>
                  <span>-{formatBRL(order.discount_cents)}</span>
                </div>
              ) : null}
              <div className="summary-row">
                <span>{isPickup ? "Retirada no ateliê" : "Entrega"}</span>
                <span>
                  {order.shipping_cents === 0 ? "Grátis" : formatBRL(order.shipping_cents)}
                </span>
              </div>
              <div className="summary-row summary-row--total">
                <span>Total</span>
                <span>{formatBRL(order.total_cents)}</span>
              </div>
              {hasUnit2 ? <p className="field__hint">
                <Icon name="gift" className="icon icon--sm" style={{ display: "inline", verticalAlign: "-3px" }} />{" "}
                Você acumulou <strong>{formatBRL(order.cashback_cents)}</strong> de crédito
                para a próxima compra.
              </p> : null}
              <Nudge>
                O crédito futuro é apresentado em reais para reforçar o valor percebido
                (contabilidade mental). Ele é registrado no ateliê após a confirmação do
                pagamento.
              </Nudge>
            </div>
          </section>

          <div className="stack">
            <section className="confirmation__card" aria-labelledby="entrega-pedido">
              <h2 className="order-summary__title" id="entrega-pedido">
                {isPickup ? "Retirada" : "Entrega"}
              </h2>
              <dl className="info-list">
                <div>
                  <dt>Local</dt>
                  <dd>
                    {isPickup
                      ? "Rua das Trincheiras, 100 — Centro, João Pessoa"
                      : order.address}
                  </dd>
                </div>
                <div>
                  <dt>Prazo</dt>
                  <dd>{isPickup ? "Terça a sábado, 9h às 18h" : "Até 2 dias úteis"}</dd>
                </div>
                <div>
                  <dt>Contato</dt>
                  <dd>
                    {order.customer_name}
                    <br />
                    {order.email}
                    {order.phone ? (
                      <>
                        <br />
                        {order.phone}
                      </>
                    ) : null}
                  </dd>
                </div>
                <div>
                  <dt>Pedido em</dt>
                  <dd>{formatDate(order.created_at)}</dd>
                </div>
                {order.notes ? (
                  <div>
                    <dt>Observações</dt>
                    <dd>{order.notes}</dd>
                  </div>
                ) : null}
              </dl>
            </section>

            <section className="confirmation__card" aria-labelledby="proximos-passos">
              <h2 className="order-summary__title" id="proximos-passos">
                Próximos passos
              </h2>
              <div className="next-steps">
                <div className="next-step">
                  <span className="next-step__number" aria-hidden="true">1</span>
                  <div>
                    <strong>Confirmação</strong>
                    <span>Entramos em contato em até 1 dia útil para confirmar o pedido.</span>
                  </div>
                </div>
                <div className="next-step">
                  <span className="next-step__number" aria-hidden="true">2</span>
                  <div>
                    <strong>Separação e conferência</strong>
                    <span>Revisamos cada peça, embalamos com cuidado e avisamos você.</span>
                  </div>
                </div>
                <div className="next-step">
                  <span className="next-step__number" aria-hidden="true">3</span>
                  <div>
                    <strong>{isPickup ? "Retirada no ateliê" : "Entrega"}</strong>
                    <span>
                      {isPickup
                        ? "Traga um documento e retire no horário combinado."
                        : "Combinamos o melhor horário para entregar em João Pessoa."}
                    </span>
                  </div>
                </div>
              </div>
              <Alert tone="info" title="Pagamento">
                Este é um protótipo: nenhum pagamento foi cobrado. O pagamento é combinado
                com o ateliê na confirmação (Pix ou cartão).
              </Alert>
            </section>
          </div>
        </div>

        <div className="confirmation__actions">
          <Button as={Link} to="/produtos" size="lg">
            Continuar comprando
            <Icon name="arrow-right" className="icon icon--sm" />
          </Button>
          <Button variant="secondary" onClick={() => window.print()}>
            <Icon name="print" className="icon icon--sm" />
            Imprimir comprovante
          </Button>
        </div>
      </div>
    </div>
  );
}
