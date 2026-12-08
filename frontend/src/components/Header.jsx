import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Button, Dialog } from "../design-system";
import { useCart } from "../context/CartContext";
import { Icon } from "./Icon";
import { PromoBar } from "./PromoBar";
import { PrototypeVersionSwitcher } from "./PrototypeVersionSwitcher";

const NAV_ITEMS = [
  { to: "/produtos", label: "Coleção", end: false },
  { to: "/sobre", label: "O ateliê" },
  { to: "/acessibilidade", label: "Acessibilidade" },
];

function navClass({ isActive }) {
  return `site-nav__link${isActive ? " site-nav__link--active" : ""}`;
}

export function Header({ onOpenAccessibility }) {
  const { itemCount, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <PromoBar />
      <header className="site-header">
        <div className="container site-header__inner">
          <Link className="wordmark" to="/">
            <span className="wordmark__mark" aria-hidden="true">M</span>
            <span className="wordmark__text">
              <span className="wordmark__name">Mariá</span>
              <span className="wordmark__tagline">ateliê de moda · João Pessoa</span>
            </span>
          </Link>

          <nav className="site-nav" aria-label="Navegação principal">
            {NAV_ITEMS.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.end} className={navClass}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-button"
              onClick={onOpenAccessibility}
              aria-label="Abrir preferências de acessibilidade"
            >
              <Icon name="accessibility" />
            </button>

            <button
              type="button"
              className="cart-button"
              onClick={openCart}
            >
              <Icon name="bag" className="icon icon--sm" />
              <span className="cart-button__label">Carrinho</span>
              <span className="cart-button__count" aria-hidden="true">{itemCount}</span>
              <span className="visually-hidden">
                {itemCount === 1 ? "1 item no carrinho" : `${itemCount} itens no carrinho`}
              </span>
            </button>

            <button
              type="button"
              className="icon-button menu-button"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
            >
              <Icon name="menu" />
            </button>
          </div>
        </div>
        <div className="site-header__version-row">
          <PrototypeVersionSwitcher />
        </div>
      </header>

      <Dialog open={menuOpen} onClose={() => setMenuOpen(false)} title="Menu" side="left">
        <nav className="mobile-nav" id="menu-mobile" aria-label="Navegação principal (celular)">
          <NavLink
            className="mobile-nav__link"
            to="/"
            end
            onClick={() => setMenuOpen(false)}
          >
            Início
            <Icon name="arrow-right" className="icon icon--sm" />
          </NavLink>
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              className="mobile-nav__link"
              to={item.to}
              end={item.end}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
              <Icon name="arrow-right" className="icon icon--sm" />
            </NavLink>
          ))}
        </nav>

        <div className="mobile-nav__extra">
          <Button
            variant="secondary"
            block
            onClick={() => {
              setMenuOpen(false);
              onOpenAccessibility();
            }}
          >
            <Icon name="accessibility" className="icon icon--sm" />
            Ajustes de acessibilidade
          </Button>
          <Button block onClick={() => setMenuOpen(false)} as={Link} to="/produtos">
            Ver coleção
          </Button>
        </div>
      </Dialog>
    </>
  );
}
