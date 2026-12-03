"use client";

import { FormEvent, useState } from "react";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import deskmeetingSrc from "../assets/deskmeeting.jpg";

const RECIPIENT = "stephen@firstpagelegal.com";
const SUBJECT = "Lead Aquisition for First Page Discover";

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
      const response = await fetch(`https://formsubmit.co/ajax/${RECIPIENT}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          _subject: SUBJECT,
          _template: "table",
          _captcha: "false",
          _replyto: email,
          "First Name": String(data.get("firstName") ?? ""),
          "Last Name": String(data.get("lastName") ?? ""),
          "Work Email": email,
          "Company Name": String(data.get("company") ?? ""),
          "Monthly Ad Spend": String(data.get("adSpend") ?? ""),
        }),
      });
      const result = (await response.json().catch(() => null)) as {
        success?: string | boolean;
        message?: string;
      } | null;
      if (String(result?.success) !== "true") {
        const needsActivation = /needs activation/i.test(result?.message ?? "");
        throw new Error(
          needsActivation
            ? "Check Spam and All Mail at stephen@firstpagelegal.com for a message from FormSubmit, click Activate Form, then submit again."
            : "We couldn’t send that. Please try again.",
        );
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "We couldn’t send that. Please try again.");
    } finally {
      setPending(false);
    }
  }

  return (
    <section className="band plan" id="plan" style={{ backgroundImage: `url(${deskmeetingSrc.src})` }}>
      <Reveal className="plan-card">
        <div className="plan-aside">
          <h2>Get Your Free Marketing Plan</h2>
          <span className="plan-icon">
            <Icon name="book" />
          </span>
        </div>
        <div className="plan-form">
          {submitted ? (
            <p className="plan-thanks" role="status">
              Thanks. We’ll review your firm and follow up about a marketing plan.
            </p>
          ) : (
            <form onSubmit={onSubmit}>
              <label>
                <span>
                  First Name <span className="req">*</span>
                </span>
                <input name="firstName" type="text" required autoComplete="given-name" />
              </label>
              <label>
                <span>
                  Last Name <span className="req">*</span>
                </span>
                <input name="lastName" type="text" required autoComplete="family-name" />
              </label>
              <label>
                <span>
                  Work Email <span className="req">*</span>
                </span>
                <input name="email" type="email" required autoComplete="email" />
              </label>
              <label>
                Company Name
                <input name="company" type="text" autoComplete="organization" />
              </label>
              <label>
                Monthly Ad Spend (optional)
                <input name="adSpend" type="text" />
              </label>
              {error ? (
                <p className="plan-error" role="alert">
                  {error}
                </p>
              ) : null}
              <button type="submit" disabled={pending}>
                {pending ? "Sending…" : "Get Started"}
              </button>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  );
}
