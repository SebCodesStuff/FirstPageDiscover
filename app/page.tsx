import { FaqAccordion } from "@/components/FaqAccordion";
import { Icon } from "@/components/Icon";
import { LeadForm } from "@/components/LeadForm";
import { MockImage, PlaceholderVisual, textureStyle, visuals } from "@/components/PlaceholderVisual";
import { PracticeExplorer } from "@/components/PracticeExplorer";
import { Reveal } from "@/components/Reveal";
import {
  apart,
  challenges,
  hero,
  partner,
  practicesIntro,
  proof,
  sectionTitles,
  services,
  servicesIntro,
  site,
  strategy,
  successes,
} from "@/lib/brand-content";
import { headlineFigure } from "@/lib/figure";

const FEATURED_SERVICES = 3;

export default function HomePage() {
  return (
    <main>
      <div className="home-track">
        <div className="home-track-content">
          <section className="hero">
            <div className="hero-copy">
              <h1 className="hero-rise">{hero.title}</h1>
            </div>
            <LeadForm />
          </section>

          <section className="band band-ink">
            <div className="wrap ledger">
              {proof.map((item) => (
                <Reveal as="article" key={item.title} className="ledger-row">
                  <h2 className="ledger-value">{item.title}</h2>
                  <div className="ledger-label">
                    <span className="ledger-icon">
                      <Icon name={item.icon} />
                    </span>
                    <p>{item.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </section>

          <section className="band band-stone">
            <div className="wrap feature">
              <Reveal>
                <PlaceholderVisual visual={visuals[2]} className="feature-visual" />
              </Reveal>
              <Reveal className="feature-copy" delay={80}>
                <h2 className="display">{partner.title}</h2>
                <p>{partner.body}</p>
              </Reveal>
            </div>
          </section>

          <section className="band">
            <div className="wrap split">
              <Reveal className="split-aside">
                <h2 className="section-title">{apart.title}</h2>
              </Reveal>
              <div className="rule-list">
                {apart.paragraphs.map((paragraph) => (
                  <Reveal key={paragraph.slice(0, 32)} className="rule-item">
                    <p className="lede">{paragraph}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="band band-ruled">
            <div className="wrap">
              <Reveal className="section-head">
                <h2 className="section-title">{sectionTitles.industries}</h2>
                <p className="section-intro">{practicesIntro}</p>
              </Reveal>
              <PracticeExplorer />
            </div>
          </section>

          <section className="band band-charcoal">
            <div className="wrap split">
              <Reveal className="split-aside">
                <h2 className="section-title">{sectionTitles.challenges}</h2>
              </Reveal>
              <div className="rule-list">
                {challenges.map((item) => (
                  <Reveal as="article" key={item.title} className="rule-item rule-pair">
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="band">
            <div className="wrap">
              <Reveal className="center-head">
                <h2 className="display">{sectionTitles.services}</h2>
                <p>{servicesIntro}</p>
              </Reveal>
              <div className="panel-grid">
                {services.slice(0, FEATURED_SERVICES).map((item, index) => {
                  const visual = visuals[index % visuals.length];
                  return (
                    <Reveal as="article" key={item.title} delay={index * 80} className="panel">
                      <div className="panel-art" style={textureStyle(visual.texture)} aria-hidden="true" />
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                      <div className="panel-shot" aria-hidden="true">
                        <MockImage name={visual.mock} />
                      </div>
                    </Reveal>
                  );
                })}
              </div>
              <div className="hairline-grid">
                {services.slice(FEATURED_SERVICES).map((item, index) => (
                  <Reveal as="article" key={item.title} delay={(index % 3) * 70}>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="band band-ink">
            <div className="wrap">
              <Reveal>
                <h2 className="section-title">{sectionTitles.successes}</h2>
              </Reveal>
              <div className="ledger ledger-headed">
                {successes.map((item) => {
                  const figure = headlineFigure(item.title);
                  return (
                    <Reveal as="article" key={item.title} className="ledger-row">
                      <div className="ledger-story">
                        <h3>{item.title}</h3>
                        <p>{item.body}</p>
                      </div>
                      {figure ? (
                        <p className="ledger-value ledger-figure" aria-hidden="true">
                          {figure}
                        </p>
                      ) : null}
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </section>

          <section className="band band-stone">
            <div className="wrap">
              <Reveal className="section-head section-head-serif">
                <h2 className="display">{strategy.title}</h2>
                <p className="section-intro">{strategy.intro}</p>
              </Reveal>
              <div className="step-grid">
                <Reveal className="step step-lead">
                  <p style={textureStyle("walnut")}>{strategy.leadIn}</p>
                </Reveal>
                {strategy.steps.map((step, index) => (
                  <Reveal as="article" key={step.title} delay={((index + 1) % 4) * 60} className="step">
                    <h3>{step.title}</h3>
                    <p>{step.body}</p>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          <section className="band" id="faq">
            <div className="narrow-faq">
              <Reveal>
                <h2 className="display">{sectionTitles.faq}</h2>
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
