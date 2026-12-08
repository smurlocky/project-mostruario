export const FREE_SHIPPING_THRESHOLD_CENTS = 19900;
export const FLAT_SHIPPING_CENTS = 990;
export const CASHBACK_PERCENT = 5;
export const MAX_COMBO_DISCOUNT_CENTS = 15000;

export const COMBO_TIERS = [
  {
    pieces: 1,
    percent: 0,
    label: "1 peça",
    note: "Preço cheio, sem desconto de combo.",
    highlight: false,
    decoy: false,
  },
  {
    pieces: 2,
    percent: 3,
    label: "2 peças diferentes",
    note: "Desconto pequeno de 3%: a opção de comparação para o combo de 3 peças.",
    highlight: false,
    decoy: true,
  },
  {
    pieces: 3,
    percent: 15,
    label: "3 peças diferentes ou mais",
    note: "Melhor desconto: 15% no carrinho, limitado a R$ 150.",
    highlight: true,
    decoy: false,
  },
];

export function roundToReal(cents) {
  return Math.round(cents / 100) * 100;
}

export function buildComboExample(
  priceCents,
  tiers = COMBO_TIERS,
  maxComboDiscountCents = MAX_COMBO_DISCOUNT_CENTS,
) {
  return tiers.map((tier) => {
    const subtotalCents = priceCents * tier.pieces;
    const savingsCents =
      tier.percent > 0
        ? Math.min(
            roundToReal(subtotalCents * (tier.percent / 100)),
            maxComboDiscountCents,
          )
        : 0;
    const totalCents = subtotalCents - savingsCents;
    return {
      id: tier.pieces,
      pieces: tier.pieces,
      label: tier.label,
      note: tier.note,
      percent: tier.percent,
      highlight: tier.highlight,
      price_cents: totalCents,
      per_piece_cents: Math.round(totalCents / tier.pieces),
      savings_cents: savingsCents,
    };
  });
}

export function comboPercentFor(distinctCount, tiers = COMBO_TIERS) {
  return tiers
    .filter((tier) => tier.percent > 0 && tier.pieces <= distinctCount)
    .reduce((best, tier) => Math.max(best, tier.percent), 0);
}

export function computeComboDiscount(
  subtotalCents,
  distinctCount,
  tiers = COMBO_TIERS,
  maxComboDiscountCents = MAX_COMBO_DISCOUNT_CENTS,
) {
  const percent = comboPercentFor(distinctCount, tiers);
  if (percent <= 0) return 0;
  return Math.min(
    roundToReal(subtotalCents * (percent / 100)),
    maxComboDiscountCents,
  );
}

export function nextComboTier(distinctCount, tiers = COMBO_TIERS) {
  return (
    tiers
      .filter((tier) => tier.percent > 0 && tier.pieces > distinctCount)
      .sort((a, b) => a.pieces - b.pieces)[0] || null
  );
}

export function summarizeItems(items, config = {}) {
  const threshold = config.freeShippingThresholdCents ?? FREE_SHIPPING_THRESHOLD_CENTS;
  const flatShipping = config.flatShippingCents ?? FLAT_SHIPPING_CENTS;
  const cashbackPercent = config.cashbackPercent ?? CASHBACK_PERCENT;
  const combosEnabled = config.enableCombos !== false;
  const tiers = !combosEnabled
    ? []
    : config.comboTiers?.length
      ? config.comboTiers
      : COMBO_TIERS;
  const maxComboDiscountCents =
    config.maxComboDiscountCents ?? MAX_COMBO_DISCOUNT_CENTS;

  const subtotalCents = items.reduce(
    (total, item) => total + item.priceCents * item.quantity,
    0,
  );
  const distinctCount = new Set(items.map((item) => item.productId)).size;
  const comboPercent = combosEnabled ? comboPercentFor(distinctCount, tiers) : 0;
  const discountCents = combosEnabled
    ? computeComboDiscount(
        subtotalCents,
        distinctCount,
        tiers,
        maxComboDiscountCents,
      )
    : 0;
  const afterDiscountCents = subtotalCents - discountCents;
  const shippingCents = afterDiscountCents >= threshold ? 0 : flatShipping;
  const totalCents = afterDiscountCents + shippingCents;
  const cashbackCents = Math.round(totalCents * (cashbackPercent / 100));
  const itemCount = items.reduce((total, item) => total + item.quantity, 0);
  const missingForFreeShippingCents = Math.max(0, threshold - afterDiscountCents);
  const freeShippingProgress = threshold
    ? Math.min(100, Math.round((afterDiscountCents / threshold) * 100))
    : 100;

  return {
    subtotalCents,
    discountCents,
    afterDiscountCents,
    shippingCents,
    totalCents,
    cashbackCents,
    itemCount,
    distinctCount,
    comboPercent,
    comboTiers: tiers,
    maxComboDiscountCents,
    nextComboTier: combosEnabled ? nextComboTier(distinctCount, tiers) : null,
    missingForFreeShippingCents,
    freeShippingProgress,
    freeShippingThresholdCents: threshold,
    flatShippingCents: flatShipping,
    cashbackPercent,
  };
}
