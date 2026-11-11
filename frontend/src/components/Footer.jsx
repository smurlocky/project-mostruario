import { Link } from "react-router-dom";
import { usePreferences } from "../context/PreferencesContext";
import { useToast } from "../context/ToastContext";
import { Icon } from "./Icon";

export function Footer({ onOpenAccessibility }) {
  const { preferences, setPreference } = usePreferences();
  const { notify } = useToast();

  function toggleTransparency() {
    const next = !preferences.transparency;
    setPreference("transparency", next);
    notify(
      next
        ? "Modo transparência ativado. As técnicas de persuasão agora aparecem explicadas."
        : "Modo transparência desativado.",
      { tone: "info", duration: 6500 },
    );
  }

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="wordmark" to="/">
              <span className="wordmark__mark" aria-hidden="true">M</span>
              <span className="wordmark__text">
                <span className="wordmark__name">Mariá</span>
                <span className="wordmark__tagline">ateliê de moda · João Pessoa</span>
              </span>
            </Link>
            <p>
              Moda autoral em pequenas tiragens, feita por gente daqui. Provamos, ajustamos e
              conversamos com você antes de qualquer compra.
            </p>
            <a className="link-underline" href="mailto:oi@ateliemaria.com.br">
              oi@ateliemaria.com.br
            </a>
          </div>

          <div>
            <h2 className="footer-title">Navegue</h2>
            <ul className="footer-links">
              <li><Link to="/produtos">Coleção completa</Link></li>
              <li><Link to="/sobre">O ateliê</Link></li>
              <li><Link to="/sobre#como-comprar">Como comprar</Link></li>
              <li><Link to="/design-system">Design system</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="footer-title">Atendimento</h2>
            <ul className="footer-links">
              <li><a href="mailto:oi@ateliemaria.com.br">Fale com a gente</a></li>
              <li><a href="tel:+5583999990000">(83) 99999-0000</a></li>
              <li><Link to="/sobre#trocas">Trocas e devoluções</Link></li>
              <li><Link to="/acessibilidade">Acessibilidade</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="footer-title">Preferências</h2>
            <ul className="footer-links">
              <li>
                <button type="button" onClick={onOpenAccessibility}>
                  Ajustes de acessibilidade
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={toggleTransparency}
                  aria-pressed={preferences.transparency}
                >
                  <Icon name="eye" className="icon icon--sm" />
                  {preferences.transparency
                    ? "Desativar modo transparência"
                    : "Ativar modo transparência"}
                </button>
              </li>
              <li>
                <Link to="/acessibilidade#privacidade">Privacidade e dados</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Ateliê Mariá · João Pessoa, PB</span>
          <div className="footer-bottom__links">
            <Link to="/acessibilidade">Declaração de acessibilidade (WCAG 2.2 AA)</Link>
            <Link to="/design-system">Design system</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
