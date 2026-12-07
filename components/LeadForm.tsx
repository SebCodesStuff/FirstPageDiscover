"use client";

import { FormEvent, useState } from "react";
import { leadForm, site } from "@/lib/brand-content";
import { Icon } from "./Icon";
import deskmeetingSrc from "../assets/deskmeeting.jpg";

export function LeadForm() {
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setPending(true);

    const data = new FormData(event.currentTarget);
    const email = String(data.get("email") ?? "");

    try {
      const fields = Object.fromEntries(
        leadForm.fields.map((field) => [
          field.emailLabel,
          field.name === "email" ? email : String(data.get(field.name) ?? ""),
        ]),
      );
      const response = await fetch(`https://formsubmit.co/ajax/${leadForm.recipient}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: leadForm.subject,
          _template: "table",
          _captcha: "false",
          _replyto: email,
          ...fields,
        }),
      });
      const result = (await response.json().catch(() => null)) as {
        success?: string | boolean;
        message?: string;
      } | null;
      if (String(result?.success) !== "true") {
        const needsActivation = /needs activation/i.test(result?.message ?? "");
        throw new Error(needsActivation ? leadForm.activationError : leadForm.error);
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : leadForm.error);
    } finally {
      setPending(false);
    }
  }

  return (
    <div
      className="hero-plan hero-rise hero-rise-3"
      id="plan"
      style={{ backgroundImage: `url(${deskmeetingSrc.src})` }}
    >
      <div className="plan-card">
        <div className="plan-aside">
          <h2>{site.cta}</h2>
          <span className="plan-icon">
            <Icon name="book" />
          </span>
        </div>
        <div className="plan-form">
          {submitted ? (
            <p className="plan-thanks" role="status">
              {leadForm.thanks}
            </p>
          ) : (
            <form onSubmit={onSubmit}>
              {leadForm.fields.map((field) => (
                <label key={field.name}>
                  <span>
                    {field.label}
                    {field.required ? (
                      <>
                        {" "}
                        <span className="req">{leadForm.requiredMark}</span>
                      </>
                    ) : null}
                  </span>
                  <input
                    name={field.name}
                    type={field.type}
                    required={field.required}
                    autoComplete={field.autoComplete || undefined}
                  />
                </label>
              ))}
              {error ? (
                <p className="plan-error" role="alert">
                  {error}
                </p>
              ) : null}
              <button type="submit" disabled={pending}>
                {pending ? leadForm.sending : leadForm.submit}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
