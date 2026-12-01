"use client";

import { FormEvent, useState } from "react";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

export function LeadForm() {
  const [submitted, setSubmitted] = useState(false);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="band plan" id="plan">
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
              <button type="submit">Get Started</button>
            </form>
          )}
        </div>
      </Reveal>
    </section>
  );
}
