import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { summarizeItems } from "../lib/pricing";
import { useStore } from "./StoreContext";
import { useToast } from "./ToastContext";
import { usePrototypeVersion } from "./PrototypeVersionContext";

const STORAGE_KEY = "maria:cart";
const CartContext = createContext(null);

function itemKey(item) {
  return `${item.productId}:${item.size}:${item.color}`;
}

function loadItems() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item) =>
        item &&
        Number.isInteger(item.productId) &&
        typeof item.slug === "string" &&
        typeof item.size === "string" &&
        typeof item.color === "string" &&
        Number.isInteger(item.priceCents) &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0,
    );
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const store = useStore();
  const { hasUnit2 } = usePrototypeVersion();
  const { notify } = useToast();
  const [items, setItems] = useState(loadItems);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* sem persistência: carrinho funciona em memória */
    }
  }, [items]);

  const openCart = useCallback(() => setDrawerOpen(true), []);
  const closeCart = useCallback(() => setDrawerOpen(false), []);

  const addItem = useCallback(
    (product, { size, color, quantity = 1 }) => {
      const key = itemKey({ productId: product.id, size, color });
      let added = false;
      let message = "";

      setItems((current) => {
        const existing = current.find((item) => itemKey(item) === key);
        if (existing) {
          const nextQuantity = Math.min(product.stock, existing.quantity + quantity);
          if (nextQuantity === existing.quantity) {
            message = `Você já tem o máximo disponível de ${product.name} no carrinho.`;
            return current;
          }
          added = true;
          message = `${product.name} atualizada no carrinho.`;
          return current.map((item) =>
            itemKey(item) === key ? { ...item, quantity: nextQuantity } : item,
          );
        }

        added = true;
        message = `${product.name} adicionada ao carrinho.`;
        return [
          ...current,
          {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            image: product.image,
            imageAlt: product.image_alt,
            priceCents: product.price_cents,
            originalPriceCents: product.original_price_cents,
            size,
            color,
            quantity: Math.min(product.stock, quantity),
            stock: product.stock,
          },
        ];
      });

      if (added) setDrawerOpen(true);
      notify(message, { tone: added ? "success" : "info" });
    },
    [notify],
  );

  const updateQuantity = useCallback((key, quantity) => {
    setItems((current) =>
      current.map((item) => {
        if (itemKey(item) !== key) return item;
        const next = Math.max(1, Math.min(item.stock, Math.round(quantity)));
        return next === item.quantity ? item : { ...item, quantity: next };
      }),
    );
  }, []);

  const removeItem = useCallback(
    (key) => {
      setItems((current) => {
        const item = current.find((entry) => itemKey(entry) === key);
        if (item) notify(`${item.name} removida do carrinho.`, { tone: "info" });
        return current.filter((entry) => itemKey(entry) !== key);
      });
    },
    [notify],
  );

  const clearCart = useCallback(() => setItems([]), []);

  const summary = useMemo(
    () =>
      summarizeItems(items, {
        freeShippingThresholdCents: store.free_shipping_threshold_cents,
        flatShippingCents: store.flat_shipping_cents,
        cashbackPercent: hasUnit2 ? store.cashback_percent : 0,
        comboTiers: store.combo_tiers,
        maxComboDiscountCents: store.max_combo_discount_cents,
        enableCombos: hasUnit2,
      }),
    [items, store, hasUnit2],
  );

  const value = useMemo(
    () => ({
      items,
      ...summary,
      drawerOpen,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      itemKey,
    }),
    [
      items,
      summary,
      drawerOpen,
      openCart,
      closeCart,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart deve ser usado dentro de CartProvider");
  return context;
}
