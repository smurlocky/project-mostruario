import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { Icon } from "../components/Icon";

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Dialog({
  open,
  onClose,
  title,
  children,
  side = "center",
  labelledBy,
  describedBy,
  initialFocusRef,
  footer,
}) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const previousFocusRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const initialFocusRefValue = useRef(initialFocusRef);
  const generatedId = useId();
  const titleId = labelledBy || generatedId;

  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return undefined;

    previousFocusRef.current = document.activeElement;
    const panel = panelRef.current;
    const target =
      initialFocusRefValue.current?.current ||
      closeRef.current ||
      panel?.querySelector(FOCUSABLE);

    window.setTimeout(() => target?.focus?.(), 0);
    document.body.classList.add("no-scroll");

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current?.();
        return;
      }

      if (event.key !== "Tab" || !panel) return;

      const focusables = Array.from(panel.querySelectorAll(FOCUSABLE)).filter(
        (element) => element.offsetParent !== null || element === document.activeElement,
      );

      if (focusables.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.classList.remove("no-scroll");
      previousFocusRef.current?.focus?.();
    };
  }, [open]);

  if (!open) return null;

  const drawer = side === "right" || side === "left";
  const dialogClass = [
    "dialog",
    drawer && "dialog--drawer",
    side === "left" && "dialog--drawer-left",
  ]
    .filter(Boolean)
    .join(" ");

  return createPortal(
    <div
      className={dialogClass}
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCloseRef.current?.();
      }}
    >
      <div
        className="dialog__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={describedBy}
        ref={panelRef}
      >
        <div className="dialog__header">
          <h2 className="dialog__title" id={titleId}>
            {title}
          </h2>
          <button
            ref={closeRef}
            type="button"
            className="dialog__close"
            onClick={() => onCloseRef.current?.()}
            aria-label={`Fechar ${typeof title === "string" ? title : "janela"}`}
          >
            <Icon name="close" />
          </button>
        </div>
        <div className="dialog__body">{children}</div>
        {footer}
      </div>
    </div>,
    document.body,
  );
}
