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
const form = read("../components/LeadForm.tsx");
const explorer = read("../components/PracticeExplorer.tsx");

test("palette is warm paper, stone, and near-black ink", () => {
  assert.match(css, /--paper:\s*#fafaf9/i);
  assert.match(css, /--stone:\s*#f2f1f0/i);
  assert.match(css, /--ink:\s*#0f0e0d/i);
  assert.match(css, /--charcoal:\s*#1a1917/i);
  assert.doesNotMatch(css, /#182748|#d6874c|#B7F34A/i);
});

test("type pairs a display serif with a grotesque sans", () => {
  assert.match(layout, /Newsreader/);
  assert.match(layout, /Instrument_Sans/);
  assert.match(css, /font-family:\s*var\(--serif\)/);
  assert.match(css, /font-family:\s*var\(--sans\)/);
});

test("sections use open space and a compact nav", () => {
  assert.match(css, /--header:\s*72px/);
  assert.match(header, /header-brand/);
  assert.match(css, /padding:\s*128px 0/);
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
  assert.match(css, /#faq \.display\s*\{[^}]*text-align:\s*center/);
});

test("home alternates light and dark bands", () => {
  for (const band of ["band-ink", "band-charcoal", "band-stone"]) {
    assert.ok(page.includes(band), `missing ${band}`);
  }
});

test("hero puts copy on the left and the form on the right", () => {
  assert.match(css, /\.hero\s*\{[^}]*grid-template-columns:\s*1fr 1fr/);
  assert.ok(page.indexOf("hero.title") < page.indexOf("<LeadForm"));
  assert.match(form, /id="plan"/);
});

test("success figures are derived from the content titles", () => {
  assert.match(page, /headlineFigure\(item\.title\)/);
});

test("home keeps the same copy", () => {
  for (const token of [
    "hero.title",
    "proof.map",
    "partner.title",
    "partner.body",
    "apart.title",
    "apart.paragraphs",
    "practicesIntro",
    "PracticeExplorer",
    "challenges.map",
    "servicesIntro",
    "services.slice",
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

  assert.match(explorer, /practices\.map/);
  assert.match(page, /Reveal/);
});
