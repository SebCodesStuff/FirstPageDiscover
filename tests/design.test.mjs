import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

function read(path) {
  return readFileSync(new URL(path, import.meta.url), "utf8");
}

const css = read("../app/globals.css");
const layout = read("../app/layout.tsx");
const page = read("../app/page.tsx");
const header = read("../components/SiteHeader.tsx");
const reveal = read("../components/Reveal.tsx");
const content = read("../lib/content.ts");

test("palette is off-white, navy, slate, and lime", () => {
  assert.match(css, /--paper:\s*#F5F7F4/i);
  assert.match(css, /--navy:\s*#101C2C/i);
  assert.match(css, /--slate:\s*#526477/i);
  assert.match(css, /--lime:\s*#B7F34A/i);
  assert.match(css, /background:\s*var\(--paper\)/);
  assert.match(css, /background:\s*var\(--navy\)/);
  assert.match(css, /background:\s*var\(--slate\)/);
  assert.match(css, /var\(--lime\)/);
  assert.doesNotMatch(css, /#03a9f4|#348dd1|#45a8d6|#182748|#d6874c|#141414/i);
});

test("type follows a tight grotesque like the reference nav", () => {
  assert.match(layout, /general-sans/i);
  assert.doesNotMatch(layout, /Open\+Sans/);
  assert.match(css, /General Sans/);
  assert.match(css, /letter-spacing:\s*-0\.03em/);
});

test("sections use open space and a compact nav", () => {
  assert.match(css, /--header:\s*64px/);
  assert.match(header, /header-brand/);
  assert.match(css, /padding:\s*140px 0/);
});

test("scroll reveals rise in like the reference motion", () => {
  assert.match(css, /\.reveal\b/);
  assert.match(css, /\.reveal-in/);
  assert.match(css, /translateY\(18px\)/);
  assert.match(css, /cubic-bezier\(0\.16,\s*1,\s*0\.3,\s*1\)/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(reveal, /IntersectionObserver/);
  assert.match(reveal, /prefers-reduced-motion/);
});

test("faq block is centered", () => {
  const column = css.match(/\.narrow-faq\s*\{[^}]+\}/)?.[0] ?? "";
  assert.match(column, /margin:\s*0 auto/);
  assert.match(css, /\.faq-page h1\s*\{[^}]*text-align:\s*center/);
  assert.match(css, /#faq \.section-title\s*\{[^}]*text-align:\s*center/);
});

test("home uses slate contrast bands and a navy highlight band", () => {
  assert.match(page, /band-slate/);
  assert.match(page, /band-navy/);
});

test("home keeps the same copy and drops the blue photo hero", () => {
  for (const token of [
    "hero.title",
    "hero.image",
    "proof.map",
    "partner.title",
    "partner.body",
    "apart.title",
    "apart.paragraphs",
    "practicesIntro",
    "practices.map",
    "challenges.map",
    "servicesIntro",
    "services.map",
    "successes.map",
    "strategy.title",
    "strategy.intro",
    "strategy.leadIn",
    "strategy.steps",
    "FaqAccordion",
    "LeadForm",
    "sectionTitles.industries",
    "sectionTitles.challenges",
    "sectionTitles.services",
    "sectionTitles.successes",
    "sectionTitles.faq",
    "site.cta",
  ]) {
    assert.ok(page.includes(token), `missing ${token}`);
  }

  for (const token of [
    "Get Your Free Marketing Plan",
    "Industries We Serve",
    "Common SEO Challenges",
    "Services We Provide",
    "Past Success Stories",
    "Frequently Asked Questions",
  ]) {
    assert.ok(content.includes(token), `missing ${token} from content.ts`);
  }

  assert.match(page, /Reveal/);
  assert.doesNotMatch(page, /backgroundImage/);
});
