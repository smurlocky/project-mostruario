import { Button, Switch } from "../design-system";
import { usePreferences } from "../context/PreferencesContext";
import { useToast } from "../context/ToastContext";

const TEXT_SIZES = [
  { value: 1, label: "Padrão" },
  { value: 1.125, label: "112,5%" },
  { value: 1.25, label: "125%" },
  { value: 1.5, label: "150%" },
];

export function AccessibilitySettings({ showIntro = true }) {
  const { preferences, setPreference, resetPreferences } = usePreferences();
  const { notify } = useToast();

  return (
    <div className="stack">
      {showIntro ? (
        <p className="muted" style={{ fontSize: "var(--text-sm)" }}>
          Ajuste a experiência do mostruário. As preferências ficam salvas apenas neste
          navegador e podem ser restauradas quando quiser.
        </p>
      ) : null}

      <fieldset className="settings-group" style={{ border: 0, paddingInline: 0 }}>
        <legend className="settings-group__title">Tamanho do texto</legend>
        <p className="settings-group__hint">
          Aumenta todo o conteúdo sem quebrar a navegação. O zoom do navegador também
          funciona.
        </p>
        <div className="segmented" role="radiogroup" aria-label="Tamanho do texto">
          {TEXT_SIZES.map((option) => (
            <label key={option.value}>
              <input
                type="radio"
                name="text-scale"
                value={option.value}
                checked={preferences.textScale === option.value}
                onChange={() => setPreference("textScale", option.value)}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <Switch
        id="high-contrast"
        checked={preferences.highContrast}
        onChange={(value) => setPreference("highContrast", value)}
        title="Alto contraste"
        description="Fundo branco, textos pretos e bordas mais grossas para facilitar a leitura."
      />

      <Switch
        id="reduce-motion"
        checked={preferences.reduceMotion}
        onChange={(value) => setPreference("reduceMotion", value)}
        title="Reduzir animações"
        description="Desliga transições e movimentos decorativos."
      />

      <Switch
        id="transparency"
        checked={preferences.transparency}
        onChange={(value) => {
          setPreference("transparency", value);
          notify(
            value
              ? "Modo transparência ativado: você verá explicações sobre as técnicas de persuasão usadas na página."
              : "Modo transparência desativado.",
            { tone: "info", duration: 6500 },
          );
        }}
        title="Modo transparência"
        description="Mostra, junto de cada escolha de design, qual técnica de psicologia do consumo foi aplicada."
      />

      <div className="cluster" style={{ marginTop: "var(--space-2)" }}>
        <Button
          variant="secondary"
          size="sm"
          onClick={() => {
            resetPreferences();
            notify("Preferências restauradas para o padrão.", { tone: "info" });
          }}
        >
          Restaurar padrão
        </Button>
      </div>
    </div>
  );
}
