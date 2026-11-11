import { Icon } from "../components/Icon";

export function Alert({ tone = "info", title, children, icon = "info", className = "" }) {
  const role = tone === "danger" ? "alert" : "status";

  return (
    <div className={`alert alert--${tone} ${className}`.trim()} role={role}>
      <Icon name={icon} className="icon icon--sm" />
      <div>
        {title ? <p className="alert__title">{title}</p> : null}
        {children ? <div>{children}</div> : null}
      </div>
    </div>
  );
}
