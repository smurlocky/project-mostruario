import { useEffect, useState } from "react";

function compute(endsAt) {
  if (!endsAt) return null;
  const end = new Date(endsAt).getTime();
  if (Number.isNaN(end)) return null;
  const diff = end - Date.now();
  if (diff <= 0) {
    return { expired: true, days: 0, hours: 0, minutes: 0, totalMs: 0 };
  }
  return {
    expired: false,
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    totalMs: diff,
  };
}

export function useCountdown(endsAt) {
  const [remaining, setRemaining] = useState(() => compute(endsAt));

  useEffect(() => {
    setRemaining(compute(endsAt));
    if (!endsAt) return undefined;
    const timer = window.setInterval(() => setRemaining(compute(endsAt)), 60000);
    return () => window.clearInterval(timer);
  }, [endsAt]);

  return remaining;
}

export function countdownLabel(remaining) {
  if (!remaining) return "";
  if (remaining.expired) return "Promoção encerrada";
  if (remaining.days > 0) {
    return `${remaining.days} ${remaining.days === 1 ? "dia" : "dias"}`;
  }
  if (remaining.hours > 0) {
    return `${remaining.hours} ${remaining.hours === 1 ? "hora" : "horas"}`;
  }
  return `${remaining.minutes} min`;
}
