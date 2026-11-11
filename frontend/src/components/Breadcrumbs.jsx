import { Fragment } from "react";
import { Link } from "react-router-dom";

export function Breadcrumbs({ items }) {
  return (
    <nav className="breadcrumbs" aria-label="Você está aqui">
      {items.map((item, index) => {
        const last = index === items.length - 1;
        return (
          <Fragment key={`${item.label}-${index}`}>
            {index > 0 ? (
              <span className="breadcrumbs__sep" aria-hidden="true">
                /
              </span>
            ) : null}
            {last || !item.to ? (
              <span aria-current={last ? "page" : undefined}>{item.label}</span>
            ) : (
              <Link to={item.to}>{item.label}</Link>
            )}
          </Fragment>
        );
      })}
    </nav>
  );
}
