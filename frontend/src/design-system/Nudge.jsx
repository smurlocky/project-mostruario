import { Icon } from "../components/Icon";
import { usePreferences } from "../context/PreferencesContext";
import { usePrototypeVersion } from "../context/PrototypeVersionContext";

export function Nudge({ children, className = "", minVersion = "unit2" }) {
  const { preferences } = usePreferences();
  const { hasUnit2, hasUnit3 } = usePrototypeVersion();
  const versionEnabled = minVersion === "unit3" ? hasUnit3 : hasUnit2;

  if (!preferences.transparency || !versionEnabled) return null;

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
