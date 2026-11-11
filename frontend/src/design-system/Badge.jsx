import { classNames } from "../lib/format";

export function Badge({ tone = "neutral", className = "", children, ...rest }) {
  return (
    <span className={classNames("badge", tone !== "neutral" && `badge--${tone}`, className)} {...rest}>
      {children}
    </span>
  );
}
