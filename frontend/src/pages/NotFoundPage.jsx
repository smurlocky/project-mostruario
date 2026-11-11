import { Link } from "react-router-dom";
import { Button } from "../design-system";
import { Icon } from "../components/Icon";
import { useDocumentTitle } from "../hooks/useDocumentTitle";

export function NotFoundPage() {
  useDocumentTitle("Página não encontrada");

  return (
    <div className="container">
      <div className="not-found">
        <span className="not-found__code" aria-hidden="true">404</span>
        <h1>Essa página saiu da vitrine</h1>
        <p className="lead">
          O endereço pode estar errado ou a página foi movida. Mas a coleção continua aqui.
        </p>
        <div className="cluster">
          <Button as={Link} to="/produtos">
            Ver coleção
            <Icon name="arrow-right" className="icon icon--sm" />
          </Button>
          <Button as={Link} to="/" variant="secondary">
            Voltar ao início
          </Button>
        </div>
      </div>
    </div>
  );
}
