import { usePrototypeVersion } from "../context/PrototypeVersionContext";

const OPTIONS = [
  {
    value: "base",
    label: "Base",
    description: "Sem as alterações dos cards das Unidades II e III.",
  },
  {
    value: "unit2",
    label: "Unidade II",
    description: "Descontos e combos, prova social, promoções e cashback.",
  },
  {
    value: "unit3",
    label: "Unidade III",
    description:
      "Tudo da Unidade II + orientação de tamanho, estoque sem apelo de urgência e checkout em três etapas.",
  },
];

export function PrototypeVersionSwitcher() {
  const { version, setVersion } = usePrototypeVersion();
  const selected = OPTIONS.find((option) => option.value === version) || OPTIONS[2];

  return (
    <div className="prototype-version container">
      <fieldset className="prototype-version__group">
        <legend>Versão do protótipo</legend>
        <div className="prototype-version__options">
          {OPTIONS.map((option) => (
            <label className="prototype-version__option" key={option.value}>
              <input
                type="radio"
                name="prototype-version"
                value={option.value}
                checked={version === option.value}
                onChange={() => setVersion(option.value)}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <p className="prototype-version__description" aria-live="polite">
        {selected.description}
      </p>
    </div>
  );
}
