import { Link } from "react-router-dom";
import { Button, Dialog, Nudge, ProgressBar, QuantityStepper } from "../design-system";
import { useCart } from "../context/CartContext";
import { computeLineDiscount, nextQuantityOffer } from "../lib/pricing";
import { formatBRL } from "../lib/format";
import { Icon } from "./Icon";

export function CartDrawer() {
  const {
    items,
    drawerOpen,
    closeCart,
    updateQuantity,
    removeItem,
    itemKey,
    itemCount,
    subtotalCents,
    discountCents,
    shippingCents,
    totalCents,
    cashbackCents,
    missingForFreeShippingCents,
    freeShippingProgress,
    freeShippingThresholdCents,
    afterDiscountCents,
  } = useCart();

  const title = (
    <span>
      Seu carrinho{" "}
      <span className="cart-count-label">
        ({itemCount} {itemCount === 1 ? "item" : "itens"})
      </span>
    </span>
  );

  return (
    <Dialog open={drawerOpen} onClose={closeCart} title={title} side="right">
      {items.length === 0 ? (
        <div className="cart-empty">
          <Icon name="bag" className="icon" />
          <h3>Seu carrinho está vazio</h3>
          <p className="muted" style={{ fontSize: "var(--text-sm)" }}>
            Explore a coleção e escolha as peças que combinam com o seu dia.
          </p>
          <Button as={Link} to="/produtos" onClick={closeCart}>
            Ver coleção
          </Button>
        </div>
      ) : (
        <div className="cart">
          <div
            className={`shipping-note ${
              missingForFreeShippingCents === 0 ? "shipping-note--success" : ""
            }`}
          >
            {missingForFreeShippingCents === 0 ? (
              <strong>Você desbloqueou o frete grátis na entrega.</strong>
            ) : (
              <>
                <span>
                  Faltam <strong>{formatBRL(missingForFreeShippingCents)}</strong> para o
                  frete grátis na entrega.
                </span>
                <ProgressBar
                  value={afterDiscountCents}
                  max={freeShippingThresholdCents}
                  freeShippingThresholdCents={freeShippingThresholdCents}
                />
                <span className="visually-hidden">
                  Progresso atual: {freeShippingProgress}% da meta.
                </span>
              </>
            )}
          </div>

          <div className="cart-items">
            {items.map((item) => {
              const key = itemKey(item);
              const lineTotal =
                item.priceCents * item.quantity -
                computeLineDiscount(item.priceCents, item.quantity);
              const offer = nextQuantityOffer(item.priceCents, item.quantity);
              const canAddMore = item.quantity < item.stock;

              return (
                <div className="cart-item" key={key}>
                  <div className="cart-item__media">
                    <img src={item.image} alt={item.imageAlt} width="84" height="105" />
                  </div>
                  <div className="cart-item__body">
                    <h3 className="cart-item__title">
                      <Link to={`/produtos/${item.slug}`} onClick={closeCart}>
                        {item.name}
                      </Link>
                    </h3>
                    <p className="cart-item__meta">
                      Tam. {item.size} · Cor {item.color} · {formatBRL(item.priceCents)} cada
                    </p>
                    <div className="cart-item__row">
                      <QuantityStepper
                        value={item.quantity}
                        min={1}
                        max={item.stock}
                        label={`Quantidade de ${item.name}`}
                        onChange={(next) => updateQuantity(key, next)}
                      />
                      <span className="cart-item__price">{formatBRL(lineTotal)}</span>
                    </div>
                    {offer && canAddMore ? (
                      <div className="cart-item__offer">
                        <p>
                          <strong>+1 peça deste modelo:</strong>{" "}
                          {offer.percent === 3
                            ? "ganhe 3% de desconto"
                            : "o desconto sobe para 15%"}{" "}
                          neste item
                          {offer.savingsCents > 0
                            ? ` (mais ${formatBRL(offer.savingsCents)} de economia).`
                            : "."}
                        </p>
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={() => updateQuantity(key, offer.nextQuantity)}
                          aria-label={`Adicionar +1 peça de ${item.name}`}
                        >
                          Adicionar +1 peça
                        </Button>
                      </div>
                    ) : null}
                    <button
                      type="button"
                      className="cart-item__remove"
                      onClick={() => removeItem(key)}
                      aria-label={`Remover ${item.name} do carrinho`}
                    >
                      <Icon name="close" className="icon icon--sm" />
                      Remover
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="cart-summary">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatBRL(subtotalCents)}</span>
            </div>
            {discountCents > 0 ? (
              <div className="summary-row summary-row--discount">
                <span>Desconto por quantidade</span>
                <span>-{formatBRL(discountCents)}</span>
              </div>
            ) : null}
            <div className="summary-row">
              <span>Frete estimado (entrega)</span>
              <span>{shippingCents === 0 ? "Grátis" : formatBRL(shippingCents)}</span>
            </div>
            <div className="summary-row summary-row--total">
              <span>Total</span>
              <span>{formatBRL(totalCents)}</span>
            </div>
            <p className="field__hint">
              Você acumula <strong>{formatBRL(cashbackCents)}</strong> de crédito na próxima
              compra.
            </p>
            <Nudge>
              O desconto por quantidade é aplicado automaticamente e aparece em reais para
              facilitar a comparação (contabilidade mental e efeito chamariz nos kits).
            </Nudge>
          </div>

          <div className="cart-footer">
            <Button as={Link} to="/checkout" onClick={closeCart} block size="lg">
              Finalizar pedido
              <Icon name="arrow-right" className="icon icon--sm" />
            </Button>
            <Button variant="ghost" onClick={closeCart} block>
              Continuar comprando
            </Button>
            <p className="cart-footer__note">
              Retirada no ateliê é gratuita e pode ser escolhida na finalização.
            </p>
          </div>
        </div>
      )}
    </Dialog>
  );
}
