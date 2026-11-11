import { classNames } from "../lib/format";

export function Button({
  as: Component = "button",
  variant = "primary",
  size = "md",
  block = false,
  loading = false,
  className = "",
  children,
  type = "button",
  ...rest
}) {
  const isNativeButton = Component === "button";
  const classes = classNames(
    "btn",
    variant !== "primary" && `btn--${variant}`,
    size !== "md" && `btn--${size}`,
    block && "btn--block",
    className,
  );

  return (
    <Component
      className={classes}
      {...(isNativeButton ? { type, disabled: rest.disabled || loading } : {})}
      {...rest}
      aria-busy={loading || undefined}
    >
      {loading ? <span className="btn__spinner" aria-hidden="true" /> : null}
      {children}
    </Component>
  );
}
