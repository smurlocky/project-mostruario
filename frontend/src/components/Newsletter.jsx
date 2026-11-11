import { useState } from "react";
import { Button } from "../design-system";
import { useToast } from "../context/ToastContext";
import { isValidEmail } from "../lib/format";
import { Icon } from "./Icon";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const { notify } = useToast();

  function handleSubmit(event) {
    event.preventDefault();
    setStatus("");

    if (!isValidEmail(email)) {
      setError("Digite um e-mail válido, como nome@exemplo.com.");
      return;
    }

    setError("");
    setEmail("");
    setStatus("Pronto! Você vai receber as novidades do ateliê. Este envio é uma demonstração.");
    notify("Inscrição registrada (demonstração).", { tone: "success" });
  }

  return (
    <section className="newsletter" aria-labelledby="newsletter-title">
      <div>
        <h2 id="newsletter-title">Novidades sem barulho</h2>
        <p>
          Uma mensagem a cada nova coleção, com os bastidores das peças e os horários de
          provador. Sem spam, combinado?
        </p>
      </div>

      <form className="newsletter__form" onSubmit={handleSubmit} noValidate>
        <label className="field__label" htmlFor="newsletter-email">
          Seu e-mail
        </label>
        <div className="newsletter__row">
          <input
            id="newsletter-email"
            className="input"
            type="email"
            name="email"
            autoComplete="email"
            placeholder="nome@exemplo.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (error) setError("");
            }}
            aria-invalid={error ? "true" : undefined}
            aria-describedby={error ? "newsletter-error" : "newsletter-hint"}
          />
          <Button type="submit">
            Quero receber
            <Icon name="mail" className="icon icon--sm" />
          </Button>
        </div>
        {error ? (
          <p className="field__error" id="newsletter-error">
            <Icon name="info" className="icon icon--sm" />
            {error}
          </p>
        ) : (
          <p className="field__hint" id="newsletter-hint">
            Usamos seu e-mail apenas para novidades. Você pode sair quando quiser.
          </p>
        )}
        <p role="status" aria-live="polite" className="field__hint" style={{ color: "var(--color-success)" }}>
          {status}
        </p>
      </form>
    </section>
  );
}
