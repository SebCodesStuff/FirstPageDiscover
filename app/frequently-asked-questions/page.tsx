import type { Metadata } from "next";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/Reveal";
import { sectionTitles } from "@/lib/brand-content";

export const metadata: Metadata = {
  title: sectionTitles.faq,
};

export default function FaqPage() {
  return (
    <main className="faq-page">
      <div className="narrow-faq">
        <Reveal>
          <h1>{sectionTitles.faq}</h1>
        </Reveal>
        <FaqAccordion />
      </div>
    </main>
  );
}
