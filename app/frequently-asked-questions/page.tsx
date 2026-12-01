import type { Metadata } from "next";
import { FaqAccordion } from "@/components/FaqAccordion";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
};

export default function FaqPage() {
  return (
    <main className="faq-page">
      <div className="wrap narrow-faq">
        <h1>Frequently Asked Questions</h1>
        <FaqAccordion />
      </div>
    </main>
  );
}
