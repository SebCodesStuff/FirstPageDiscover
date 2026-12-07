import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon } from "@/components/Icon";
import { LeadForm } from "@/components/LeadForm";
import { Reveal } from "@/components/Reveal";
import {
  apart,
  challenges,
  hero,
  partner,
  practices,
  practicesIntro,
  proof,
  sectionTitles,
  services,
  servicesIntro,
  site,
  strategy,
  successes,
} from "@/lib/brand-content";

export default function HomePage() {
  return (
    <main>
      <div className="home-track">
        <div className="home-track-content">
      <section className="hero">
        <div className="hero-inner">
          <h1 className="hero-rise">{hero.title}</h1>
        </div>
        <LeadForm />
      </section>
      <section className="band">
        <div className="wrap proof-grid">
          {proof.map((item, index) => (
            <Reveal as="article" key={item.title} delay={(index % 3) * 80}>
              <span className="proof-icon">
                <Icon name={item.icon} />
              </span>
              <h2>{item.title}</h2>
              <p>{item.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="band statement band-navy">
        <Reveal className="narrow center">
          <h2 className="display">{partner.title}</h2>
          <p>{partner.body}</p>
        </Reveal>
      </section>

      <section className="band">
        <div className="split">
          <Reveal>
            <h2 className="section-title">{apart.title}</h2>
          </Reveal>
          <div>
            {apart.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph.slice(0, 32)} delay={index * 80}>
                <p>{paragraph}</p>
                {index < apart.paragraphs.length - 1 ? <br /> : null}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <Reveal>
            <h2 className="section-title">{sectionTitles.industries}</h2>
            <p className="section-intro">{practicesIntro}</p>
          </Reveal>
          <div className="card-grid">
            {practices.map((item, index) => (
              <Reveal as="article" key={item.title} delay={(index % 3) * 70}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-navy">
        <div className="wrap">
          <Reveal>
            <h2 className="section-title">{sectionTitles.challenges}</h2>
          </Reveal>
          <div className="card-grid">
            {challenges.map((item, index) => (
              <Reveal as="article" key={item.title} delay={(index % 3) * 70}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <Reveal>
            <h2 className="section-title">{sectionTitles.services}</h2>
            <p className="section-intro">{servicesIntro}</p>
          </Reveal>
          <div className="card-grid">
            {services.map((item, index) => (
              <Reveal as="article" key={item.title} delay={(index % 3) * 70}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-navy">
        <div className="wrap">
          <Reveal>
            <h2 className="section-title">{sectionTitles.successes}</h2>
          </Reveal>
          <div className="card-grid">
            {successes.map((item, index) => (
              <Reveal as="article" key={item.title} delay={index * 80}>
                <span className="success-icon">
                  <Icon name="chart" />
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="band strategy">
        <div className="wrap">
          <Reveal>
            <h2 className="section-title">{strategy.title}</h2>
            <p className="section-intro">{strategy.intro}</p>
            <p className="strategy-lead">{strategy.leadIn}</p>
          </Reveal>
          <div className="card-grid steps">
            {strategy.steps.map((step, index) => (
              <Reveal as="article" key={step.title} delay={(index % 2) * 80}>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="band band-navy" id="faq">
        <div className="narrow-faq">
          <Reveal>
            <h2 className="section-title">{sectionTitles.faq}</h2>
          </Reveal>
          <FaqAccordion />
        </div>
      </section>

          <div className="closing-park" aria-hidden="true" />
        </div>
        <a className="button sticky-cta" href="#plan">
          {site.cta}
        </a>
      </div>
      <div className="closing-after" aria-hidden="true" />
    </main>
  );
}
