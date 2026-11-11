const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const longDate = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

const shortDate = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
});

export function formatBRL(cents) {
  return currency.format((Number(cents) || 0) / 100);
}

export function formatDate(iso, style = "long") {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return (style === "short" ? shortDate : longDate).format(date);
}

export function formatRating(value) {
  return Number(value || 0).toFixed(1).replace(".", ",");
}

export function formatPercent(value) {
  return `${Math.round(value)}%`;
}

export function discountPercent(price, original) {
  if (!original || original <= price) return 0;
  return Math.round((1 - price / original) * 100);
}

export function installmentText(priceCents, maxInstallments = 3) {
  const installment = Math.round(priceCents / maxInstallments);
  return `em até ${maxInstallments}x de ${formatBRL(installment)} sem juros`;
}

export function plural(count, singular, pluralForm) {
  return `${count} ${count === 1 ? singular : pluralForm}`;
}

export function classNames(...values) {
  return values.filter(Boolean).join(" ");
}

export function onlyDigits(value) {
  return String(value || "").replace(/\D+/g, "");
}

export function maskZip(value) {
  const digits = onlyDigits(value).slice(0, 8);
  return digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
}

export function maskPhone(value) {
  const digits = onlyDigits(value).slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value || "").trim());
}
