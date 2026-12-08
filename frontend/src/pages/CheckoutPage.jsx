import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Alert, Button, Field, Nudge } from "../design-system";
import { Icon } from "../components/Icon";
import { useCart } from "../context/CartContext";
import { useStore } from "../context/StoreContext";
import { useToast } from "../context/ToastContext";
import { usePrototypeVersion } from "../context/PrototypeVersionContext";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { api, ApiError } from "../lib/api";
import {
  formatBRL,
  isValidEmail,
  maskPhone,
  maskZip,
  onlyDigits,
} from "../lib/format";

const INITIAL_FORM = {
  name: "",
  email: "",
  phone: "",
  shippingMethod: "",
  zip: "",
  street: "",
  number: "",
  complement: "",
  district: "",
  city: "João Pessoa",
  state: "PB",
  notes: "",
};

function TextField({
  id,
  label,
  value,
  onChange,
  error,
  required = false,
  hint,
  fieldClassName,
  ...inputProps
}) {
  return (
    <Field
      id={id}
      label={label}
      required={required}
      error={error}
      hint={hint}
      className={fieldClassName}
    >
      {({ describedBy, invalid }) => (
        <input
          id={id}
          className="input"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={invalid || undefined}
          aria-describedby={describedBy}
          {...inputProps}
        />
      )}
    </Field>
  );
}

export function CheckoutPage() {
  useDocumentTitle("Finalizar pedido");
  const navigate = useNavigate();
  const { notify } = useToast();
  const store = useStore();
  const { version, hasUnit2, hasUnit3 } = usePrototypeVersion();
  const {
    items,
    itemCount,
    subtotalCents,
    discountCents,
    afterDiscountCents,
    cashbackCents,
    clearCart,
    itemKey,
  } = useCart();

  const [form, setForm] = useState(() => ({
    ...INITIAL_FORM,
    shippingMethod: hasUnit2 ? "delivery" : "",
  }));
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const errorRef = useRef(null);

  useEffect(() => {
    setForm((current) => ({
      ...current,
      shippingMethod: hasUnit2 ? (current.shippingMethod || "delivery") : "",
    }));
    setErrors((current) => {
      if (!current.shippingMethod) return current;
      const next = { ...current };
      delete next.shippingMethod;
      return next;
    });
  }, [hasUnit2]);

  const isDelivery = form.shippingMethod === "delivery";
  const deliveryShipping =
    afterDiscountCents >= store.free_shipping_threshold_cents
      ? 0
      : store.flat_shipping_cents;
  const chosenShipping = isDelivery ? deliveryShipping : 0;
  const totalCents = afterDiscountCents + chosenShipping;
  const chosenCashback = hasUnit2
    ? Math.round(totalCents * ((store.cashback_percent || 5) / 100))
    : 0;

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    if (errors[field]) {
      setErrors((current) => {
        const next = { ...current };
        delete next[field];
        return next;
      });
    }
  }

  function validate() {
    const next = {};

    if (form.name.trim().length < 3) next.name = "Informe seu nome completo.";
    if (!isValidEmail(form.email)) next.email = "Digite um e-mail válido.";
    if (onlyDigits(form.phone).length < 10) {
      next.phone = "Informe um telefone com DDD.";
    }
    if (!form.shippingMethod) next.shippingMethod = "Escolha como você quer receber o pedido.";

    if (isDelivery) {
      if (onlyDigits(form.zip).length !== 8) next.zip = "Informe um CEP com 8 números.";
      if (form.street.trim().length < 3) next.street = "Informe a rua.";
      if (!form.number.trim()) next.number = "Informe o número.";
      if (form.district.trim().length < 2) next.district = "Informe o bairro.";
      if (form.city.trim().length < 2) next.city = "Informe a cidade.";
      if (form.state.trim().length !== 2) next.state = "Use a sigla do estado (ex.: PB).";
    }

    return next;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setServerError(null);

    if (items.length === 0) {
      notify("Seu carrinho está vazio.", { tone: "danger" });
      return;
    }

    const validation = validate();
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      window.setTimeout(() => {
        errorRef.current?.focus();
      }, 0);
      return;
    }

    setErrors({});
    setSubmitting(true);

    const paymentNote = "Pagamento: Pix simulado (protótipo, sem cobrança).";
    const notes = [paymentNote, form.notes.trim()].filter(Boolean).join(" ");

    const payload = {
      customer: {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
      },
      shipping_method: form.shippingMethod,
      items: items.map((item) => ({
        product_id: item.productId,
        size: item.size,
        color: item.color,
        quantity: item.quantity,
      })),
      notes,
      prototype_version: version,
      ...(isDelivery
        ? {
            address: {
              zip: onlyDigits(form.zip),
              street: form.street.trim(),
              number: form.number.trim(),
              complement: form.complement.trim() || null,
              district: form.district.trim(),
              city: form.city.trim(),
              state: form.state.trim().toUpperCase(),
            },
          }
        : {}),
    };

    try {
      const order = await api.createOrder(payload);
      clearCart();
      notify(`Pedido ${order.code} registrado com sucesso.`, { tone: "success" });
      navigate(`/pedido/${order.code}`, { state: { order }, replace: true });
    } catch (error) {
      if (error instanceof ApiError) {
        setServerError(error);
      } else {
        setServerError(new ApiError("Não foi possível finalizar. Tente novamente."));
      }
      window.setTimeout(() => errorRef.current?.focus(), 0);
    } finally {
      setSubmitting(false);
    }
  }

  if (items.length === 0) {
    return (
      <div className="container">
        <div className="empty-state" style={{ marginBlock: "var(--space-16)" }}>
          <Icon name="bag" className="icon" />
          <h1>Seu carrinho está vazio</h1>
          <p className="muted">
            Escolha algumas peças na coleção para iniciar um pedido.
          </p>
          <Button as={Link} to="/produtos">
            Ver coleção
          </Button>
        </div>
      </div>
    );
  }

  const errorEntries = Object.entries(errors);

  return (
    <div className="checkout">
      <div className="container">
        <div className="page-header" style={{ paddingBottom: "var(--space-5)" }}>
          <span className="eyebrow">Quase lá</span>
          <h1>Finalizar pedido</h1>
          <p className="lead">
            Preencha seus dados em três partes: contato, entrega e pagamento. O pedido é
            registrado no ateliê e a gente confirma por e-mail ou telefone.
          </p>
          <Nudge minVersion="unit3">
            Os campos estão agrupados em três partes curtas para facilitar a leitura e reduzir
            o esforço de preencher tudo de uma vez (blocamento). O resumo do pedido fica ao lado.
          </Nudge>
        </div>

        <div className="checkout__grid">
          <form className="checkout__form" onSubmit={handleSubmit} noValidate>
            {errorEntries.length > 0 ? (
              <div className="error-summary" role="alert" tabIndex={-1} ref={errorRef}>
                <h2>Revise {errorEntries.length === 1 ? "1 campo" : `${errorEntries.length} campos`}</h2>
                <ul>
                  {errorEntries.map(([field, message]) => (
                    <li key={field}>
                      <a href={`#checkout-${field}`}>{message}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {serverError ? (
              <div ref={errorRef} tabIndex={-1}>
                <Alert tone="danger" title="Não foi possível finalizar o pedido">
                  <p>{serverError.message}</p>
                  {serverError.details?.length ? (
                    <ul style={{ marginTop: "var(--space-2)", paddingLeft: "var(--space-5)" }}>
                      {serverError.details.map((detail) => (
                        <li key={detail}>{detail}</li>
                      ))}
                    </ul>
                  ) : null}
                </Alert>
              </div>
            ) : null}

            <section className="form-section" aria-labelledby="contato-title">
              <div className="form-section__head">
                {hasUnit3 ? <span className="form-section__step" aria-hidden="true">1</span> : null}
                <h2 className="form-section__title" id="contato-title">Contato</h2>
              </div>
              <div className="form-grid form-grid--2">
                <TextField
                  id="checkout-name"
                  label="Nome completo"
                  value={form.name}
                  onChange={(value) => update("name", value)}
                  error={errors.name}
                  required
                  autoComplete="name"
                  fieldClassName="form-grid__full"
                />
                <TextField
                  id="checkout-email"
                  label="E-mail"
                  type="email"
                  value={form.email}
                  onChange={(value) => update("email", value)}
                  error={errors.email}
                  required
                  autoComplete="email"
                  inputMode="email"
                />
                <TextField
                  id="checkout-phone"
                  label="Telefone com DDD"
                  type="tel"
                  value={form.phone}
                  onChange={(value) => update("phone", maskPhone(value))}
                  error={errors.phone}
                  required
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="(83) 99999-0000"
                />
              </div>
            </section>

            <section className="form-section" aria-labelledby="entrega-title">
              <div className="form-section__head">
                {hasUnit3 ? <span className="form-section__step" aria-hidden="true">2</span> : null}
                <h2 className="form-section__title" id="entrega-title">Entrega</h2>
              </div>

              <fieldset
                style={{ border: 0, padding: 0 }}
                aria-describedby={errors.shippingMethod ? "checkout-shipping-error" : undefined}
              >
                <legend className="field__label" style={{ marginBottom: "var(--space-2)" }}>
                  Como você quer receber?
                </legend>
                <div className="stack-sm">
                  <label className="choice">
                    <input
                      className="radio"
                      type="radio"
                      name="shipping"
                      value="delivery"
                      checked={isDelivery}
                      onChange={() => update("shippingMethod", "delivery")}
                    />
                    <span className="choice__content">
                      <span className="choice__title">
                        Entrega em João Pessoa ·{" "}
                        {deliveryShipping === 0 ? "grátis" : formatBRL(deliveryShipping)}
                      </span>
                      <span className="choice__description">
                        {hasUnit2
                          ? `Até 2 dias úteis. Frete grátis acima de ${formatBRL(store.free_shipping_threshold_cents)}.`
                          : "Até 2 dias úteis."}
                      </span>
                    </span>
                  </label>
                  <label className="choice">
                    <input
                      className="radio"
                      type="radio"
                      name="shipping"
                      value="pickup"
                      checked={form.shippingMethod === "pickup"}
                      onChange={() => update("shippingMethod", "pickup")}
                    />
                    <span className="choice__content">
                      <span className="choice__title">Retirar no ateliê · grátis</span>
                      <span className="choice__description">
                        Rua das Trincheiras, 100 — Centro. Terça a sábado, 9h às 18h.
                      </span>
                    </span>
                  </label>
                </div>
                {errors.shippingMethod ? (
                  <p className="field__error" id="checkout-shipping-error" role="alert">
                    <Icon name="info" className="icon icon--sm" />
                    {errors.shippingMethod}
                  </p>
                ) : null}
                <Nudge>
                  A entrega vem marcada por padrão por ser a opção mais escolhida (efeito
                  padrão). A retirada é gratuita e não muda o preço das peças.
                </Nudge>
              </fieldset>

              {isDelivery ? (
                <div className="form-grid form-grid--2">
                  <TextField
                    id="checkout-zip"
                    label="CEP"
                    value={form.zip}
                    onChange={(value) => update("zip", maskZip(value))}
                    error={errors.zip}
                    required
                    autoComplete="postal-code"
                    inputMode="numeric"
                    placeholder="58000-000"
                  />
                  <TextField
                    id="checkout-district"
                    label="Bairro"
                    value={form.district}
                    onChange={(value) => update("district", value)}
                    error={errors.district}
                    required
                    autoComplete="address-level3"
                  />
                  <TextField
                    id="checkout-street"
                    label="Rua"
                    value={form.street}
                    onChange={(value) => update("street", value)}
                    error={errors.street}
                    required
                    autoComplete="address-line1"
                    fieldClassName="form-grid__full"
                  />
                  <TextField
                    id="checkout-number"
                    label="Número"
                    value={form.number}
                    onChange={(value) => update("number", value)}
                    error={errors.number}
                    required
                    inputMode="numeric"
                  />
                  <TextField
                    id="checkout-complement"
                    label="Complemento"
                    hint="Opcional: apartamento, bloco, referência."
                    value={form.complement}
                    onChange={(value) => update("complement", value)}
                    autoComplete="address-line2"
                  />
                  <TextField
                    id="checkout-city"
                    label="Cidade"
                    value={form.city}
                    onChange={(value) => update("city", value)}
                    error={errors.city}
                    required
                    autoComplete="address-level2"
                  />
                  <TextField
                    id="checkout-state"
                    label="UF"
                    value={form.state}
                    onChange={(value) => update("state", value.toUpperCase().slice(0, 2))}
                    error={errors.state}
                    required
                    autoComplete="address-level1"
                    maxLength={2}
                  />
                </div>
              ) : (
                <Alert tone="info" title="Retirada no ateliê">
                  Rua das Trincheiras, 100 — Centro, João Pessoa. Você recebe um e-mail
                  quando o pedido estiver separado.
                </Alert>
              )}
            </section>

            <section className="form-section" aria-labelledby="pagamento-title">
              <div className="form-section__head">
                {hasUnit3 ? <span className="form-section__step" aria-hidden="true">3</span> : null}
                <h2 className="form-section__title" id="pagamento-title">Pagamento</h2>
              </div>
              <fieldset style={{ border: 0, padding: 0 }}>
                <legend className="field__label" style={{ marginBottom: "var(--space-2)" }}>
                  Forma de pagamento
                </legend>
                <div className="stack-sm">
                  <label className="choice">
                    <input className="radio" type="radio" name="payment" defaultChecked />
                    <span className="choice__content">
                      <span className="choice__title">Pix · simulado</span>
                      <span className="choice__description">
                        Neste protótipo nenhum pagamento é processado.
                      </span>
                    </span>
                  </label>
                  <label className="choice">
                    <input className="radio" type="radio" name="payment" />
                    <span className="choice__content">
                      <span className="choice__title">Cartão na entrega ou retirada</span>
                      <span className="choice__description">
                        Você decide com a gente na hora de receber.
                      </span>
                    </span>
                  </label>
                </div>
              </fieldset>
              <Alert tone="warning" title="Este é um protótipo">
                O pedido é registrado no sistema do ateliê, mas não há cobrança real. Nenhum
                dado de cartão é solicitado ou armazenado.
              </Alert>
              <Field
                id="checkout-notes"
                label="Observações"
                hint="Opcional: preferência de horário, presente, ajuste de comprimento…"
              >
                {({ describedBy }) => (
                  <textarea
                    id="checkout-notes"
                    className="textarea"
                    value={form.notes}
                    onChange={(event) => update("notes", event.target.value)}
                    maxLength={300}
                    aria-describedby={describedBy}
                  />
                )}
              </Field>
            </section>

            <div className="cluster">
              <Button type="submit" size="lg" loading={submitting}>
                Finalizar pedido
                <Icon name="arrow-right" className="icon icon--sm" />
              </Button>
              <Button as={Link} to="/produtos" variant="ghost">
                Continuar comprando
              </Button>
            </div>
          </form>

          <aside className="checkout__aside" aria-labelledby="resumo-title">
            <div className="order-summary">
              <div className="cluster" style={{ justifyContent: "space-between" }}>
                <h2 className="order-summary__title" id="resumo-title">
                  Resumo do pedido
                </h2>
                <span className="muted" style={{ fontSize: "var(--text-xs)" }}>
                  {itemCount} {itemCount === 1 ? "item" : "itens"}
                </span>
              </div>

              <div className="order-summary__items">
                {items.map((item) => {
                  const lineTotal = item.priceCents * item.quantity;
                  return (
                    <div className="summary-item" key={itemKey(item)}>
                      <div className="summary-item__media">
                        <img src={item.image} alt={item.imageAlt} width="56" height="70" />
                      </div>
                      <div>
                        <p className="summary-item__name">{item.name}</p>
                        <p className="summary-item__meta">
                          Tam. {item.size} · {item.color} · {item.quantity}x
                        </p>
                      </div>
                      <span className="summary-item__price">{formatBRL(lineTotal)}</span>
                    </div>
                  );
                })}
              </div>

              <Nudge minVersion="unit3">
                Nome, tamanho, cor e valores aparecem novamente neste resumo para você conferir
                antes de concluir (efeito de espaçamento). Corrija a quantidade no carrinho se
                precisar.
              </Nudge>

              <div className="cart-summary">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>{formatBRL(subtotalCents)}</span>
                </div>
                {discountCents > 0 ? (
                  <div className="summary-row summary-row--discount">
                    <span>Desconto por peças diferentes</span>
                    <span>-{formatBRL(discountCents)}</span>
                  </div>
                ) : null}
                <div className="summary-row">
                  <span>
                    {isDelivery
                      ? "Entrega"
                      : form.shippingMethod === "pickup"
                        ? "Retirada no ateliê"
                        : "Recebimento"}
                  </span>
                  <span>
                    {!form.shippingMethod
                      ? "Escolha uma opção"
                      : chosenShipping === 0
                        ? "Grátis"
                        : formatBRL(chosenShipping)}
                  </span>
                </div>
                <div className="summary-row summary-row--total">
                  <span>Total</span>
                  <span>{formatBRL(totalCents)}</span>
                </div>
                {hasUnit2 ? <p className="field__hint">
                  Crédito para a próxima compra: <strong>{formatBRL(chosenCashback)}</strong>{" "}
                  ({store.cashback_percent}% do total).
                </p> : null}
                {hasUnit2 && discountCents === 0 ? (
                  <p className="field__hint">
                    Com 3 peças diferentes, você ganha 15% de desconto.{" "}
                    <Link className="link-underline" to="/produtos">
                      Montar um combo
                    </Link>
                  </p>
                ) : null}
                {hasUnit2 ? <Nudge>
                  O cashback é exibido em reais para reforçar o valor percebido
                  (contabilidade mental). O crédito é real e fica registrado no ateliê após
                  a compra.
                </Nudge> : null}
              </div>
            </div>

            <Alert tone="info" title="Compra assistida">
              Prefere falar com uma pessoa? Ligue para (83) 99999-0000 ou escreva para
              oi@ateliemaria.com.br que a gente finaliza com você.
            </Alert>
          </aside>
        </div>
      </div>
    </div>
  );
}
