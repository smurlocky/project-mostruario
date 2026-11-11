export function Switch({ id, checked, onChange, title, description }) {
  return (
    <label className="switch" htmlFor={id}>
      <span className="switch__text">
        <span className="switch__title">{title}</span>
        {description ? <span className="switch__description">{description}</span> : null}
      </span>
      <span>
        <input
          id={id}
          type="checkbox"
          role="switch"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span className="switch__control" aria-hidden="true" />
      </span>
    </label>
  );
}
