import { Link } from "react-router-dom";
import { Button, Dialog } from "../design-system";
import { Icon } from "./Icon";
import { AccessibilitySettings } from "./AccessibilitySettings";

export function AccessibilityPanel({ open, onClose }) {
  return (
    <Dialog open={open} onClose={onClose} title="Acessibilidade" side="right">
      <AccessibilitySettings />
      <div style={{ marginTop: "var(--space-5)" }}>
        <Button size="sm" as={Link} to="/acessibilidade" onClick={onClose}>
          <Icon name="accessibility" className="icon icon--sm" />
          Declaração completa de acessibilidade
        </Button>
      </div>
    </Dialog>
  );
}
