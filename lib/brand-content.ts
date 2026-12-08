import * as discoverContent from "./content";
import * as legalContent from "./content-legal";

const brand = (process.env.BRAND ?? "").trim().toUpperCase();
export const useLegal = brand === "LEGAL";

if (brand !== "DISCOVER" && !useLegal) {
  throw new Error(`Set BRAND in .env to DISCOVER or legal. Received "${process.env.BRAND ?? ""}".`);
}

export const hero = useLegal ? legalContent.hero : discoverContent.hero;
export const proof = useLegal ? legalContent.proof : discoverContent.proof;
export const partner = useLegal ? legalContent.partner : discoverContent.partner;
export const apart = useLegal ? legalContent.apart : discoverContent.apart;
export const practicesIntro = useLegal ? legalContent.practicesIntro : discoverContent.practicesIntro;
export const practices = useLegal ? legalContent.practices : discoverContent.practices;
export const challenges = useLegal ? legalContent.challenges : discoverContent.challenges;
export const servicesIntro = useLegal ? legalContent.servicesIntro : discoverContent.servicesIntro;
export const services = useLegal ? legalContent.services : discoverContent.services;
export const successes = useLegal ? legalContent.successes : discoverContent.successes;
export const strategy = useLegal ? legalContent.strategy : discoverContent.strategy;
export const faqs = useLegal ? legalContent.faqs : discoverContent.faqs;
export const site = useLegal ? legalContent.site : discoverContent.site;
export const copyrightLine = useLegal ? legalContent.copyrightLine : discoverContent.copyrightLine;
export const sectionTitles = useLegal ? legalContent.sectionTitles : discoverContent.sectionTitles;
export const leadForm = useLegal ? legalContent.leadForm : discoverContent.leadForm;
