import type { Metadata } from "next";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
};

export default function FaqPage() {
  return (
    <main className="faq-page">
      <div className="narrow-faq">
        <Reveal>
          <h1>Frequently Asked Questions</h1>
        </Reveal>
        <FaqAccordion />
      </div>
    </main>
  );
}
