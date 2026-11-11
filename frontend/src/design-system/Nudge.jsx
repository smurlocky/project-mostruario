import { Icon } from "../components/Icon";
import { usePreferences } from "../context/PreferencesContext";

export function Nudge({ children, className = "" }) {
  const { preferences } = usePreferences();

  if (!preferences.transparency) return null;

  return (
    <p className={`nudge ${className}`.trim()}>
      <Icon name="eye" className="icon icon--sm" />
      <span>
        <strong>Transparência: </strong>
        {children}
      </span>
    </p>
  );
}
