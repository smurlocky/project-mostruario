import { useEffect, useRef, useState } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { AccessibilityPanel } from "./components/AccessibilityPanel";
import { CartDrawer } from "./components/CartDrawer";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { SkipLink } from "./components/SkipLink";
import { CartProvider } from "./context/CartContext";
import { PreferencesProvider } from "./context/PreferencesContext";
import { PrototypeVersionProvider } from "./context/PrototypeVersionContext";
import { StoreProvider } from "./context/StoreContext";
import { ToastProvider } from "./context/ToastContext";
import { AboutPage } from "./pages/AboutPage";
import { AccessibilityPage } from "./pages/AccessibilityPage";
import { CatalogPage } from "./pages/CatalogPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { DesignSystemPage } from "./pages/DesignSystemPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { OrderPage } from "./pages/OrderPage";
import { ProductPage } from "./pages/ProductPage";

function RouteFocus() {
  const { pathname, hash } = useLocation();
  const firstRender = useRef(true);

  useEffect(() => {
    function focusTarget() {
      if (hash) {
        const element = document.getElementById(hash.slice(1));
        if (element) {
          element.scrollIntoView({ block: "start" });
          if (!element.hasAttribute("tabindex")) element.setAttribute("tabindex", "-1");
          element.focus({ preventScroll: true });
          return;
        }
      }

      window.scrollTo({ top: 0, behavior: "auto" });
      document.getElementById("conteudo")?.focus({ preventScroll: true });
    }

    if (firstRender.current) {
      firstRender.current = false;
      if (hash) window.setTimeout(focusTarget, 0);
      return;
    }

    const timer = window.setTimeout(focusTarget, 0);
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}

function Shell() {
  const [accessibilityOpen, setAccessibilityOpen] = useState(false);
  const openAccessibility = () => setAccessibilityOpen(true);
  const closeAccessibility = () => setAccessibilityOpen(false);

  return (
    <BrowserRouter>
      <RouteFocus />
      <SkipLink />
      <Header onOpenAccessibility={openAccessibility} />

      <main id="conteudo" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/produtos" element={<CatalogPage />} />
          <Route path="/produtos/:slug" element={<ProductPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/pedido/:code" element={<OrderPage />} />
          <Route path="/sobre" element={<AboutPage />} />
          <Route path="/acessibilidade" element={<AccessibilityPage />} />
          <Route path="/design-system" element={<DesignSystemPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer onOpenAccessibility={openAccessibility} />
      <CartDrawer />
      <AccessibilityPanel open={accessibilityOpen} onClose={closeAccessibility} />
    </BrowserRouter>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <PreferencesProvider>
        <PrototypeVersionProvider>
          <StoreProvider>
            <CartProvider>
              <Shell />
            </CartProvider>
          </StoreProvider>
        </PrototypeVersionProvider>
      </PreferencesProvider>
    </ToastProvider>
  );
}
