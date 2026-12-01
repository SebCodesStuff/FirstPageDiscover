import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon } from "@/components/Icon";
import { LeadForm } from "@/components/LeadForm";
import {
  apart,
  challenges,
  hero,
  partner,
  practices,
  practicesIntro,
  proof,
  services,
  servicesIntro,
  strategy,
  successes,
} from "@/lib/content";

export default function HomePage() {
  return (
    <main>
      <section
        className="hero"
        style={{ backgroundImage: `url("${hero.image}")` }}
      >
        <div className="hero-inner">
          <h1>{hero.title}</h1>
          <a className="button button-pill" href="#plan">
            Get Your Free Marketing Plan
          </a>
        </div>
      </section>

      <section className="band band-muted proof-band">
        <div className="proof-card">
          {proof.map((item) => (
            <article key={item.title}>
              <span className="proof-icon">
                <Icon name={item.icon} />
              </span>
              <h2>{item.title}</h2>
              <p>{item.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="band">
        <div className="narrow center">
          <h2 className="display">{partner.title}</h2>
          <p>{partner.body}</p>
        </div>
      </section>

      <section className="band band-muted">
        <div className="narrow">
          <h2 className="section-title">{apart.title}</h2>
          {apart.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>
      </section>

      <LeadForm />

      <section className="band band-muted">
        <div className="wrap">
          <h2 className="section-title">Legal Practices We Serve</h2>
          <p className="section-intro">{practicesIntro}</p>
          <div className="card-grid">
            {practices.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="section-title">Common Legal SEO Challenges</h2>
          <div className="card-grid">
            {challenges.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-muted">
        <div className="wrap">
          <h2 className="section-title">Services We Provide</h2>
          <p className="section-intro">{servicesIntro}</p>
          <div className="card-grid">
            {services.map((item) => (
              <article key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <h2 className="section-title">Past Success with Legal Firms</h2>
          <div className="card-grid successes">
            {successes.map((item) => (
              <article key={item.title}>
                <span className="success-icon">
                  <Icon name="chart" />
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band strategy">
        <div className="wrap">
          <h2 className="display">{strategy.title}</h2>
          <p className="section-intro">{strategy.intro}</p>
          <p className="strategy-lead">{strategy.leadIn}</p>
          <div className="card-grid steps">
            {strategy.steps.map((step) => (
              <article key={step.title}>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-muted" id="faq">
        <div className="wrap narrow-faq">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <FaqAccordion />
        </div>
      </section>

      <section className="closing">
        <a className="button" href="#plan">
          Get Your Free Marketing Plan
        </a>
      </section>
    </main>
  );
}
