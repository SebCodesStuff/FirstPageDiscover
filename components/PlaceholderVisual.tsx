import type { StaticImageData } from "next/image";
import mockChart from "../assets/placeholders/mock-chart.svg";
import mockDocument from "../assets/placeholders/mock-document.svg";
import mockMap from "../assets/placeholders/mock-map.svg";
import mockSearch from "../assets/placeholders/mock-search.svg";
import textureInk from "../assets/placeholders/texture-ink.webp";
import textureOlive from "../assets/placeholders/texture-olive.webp";
import textureSlate from "../assets/placeholders/texture-slate.webp";
import textureTeal from "../assets/placeholders/texture-teal.webp";

export const textures = {
  ink: textureInk,
  olive: textureOlive,
  slate: textureSlate,
  teal: textureTeal,
};

const mocks: Record<string, StaticImageData> = {
  chart: mockChart,
  document: mockDocument,
  map: mockMap,
  search: mockSearch,
};

/** Placeholder pairings, cycled by index. Swap these for real images later. */
export const visuals = [
  { texture: "teal", mock: "search" },
  { texture: "olive", mock: "document" },
  { texture: "slate", mock: "map" },
  { texture: "ink", mock: "chart" },
] as const;

export type Visual = (typeof visuals)[number];

export function textureStyle(name: keyof typeof textures) {
  return { backgroundImage: `url(${textures[name].src})` };
}

export function PlaceholderVisual({ visual, className }: { visual: Visual; className?: string }) {
  return (
    <div
      className={["visual", className].filter(Boolean).join(" ")}
      style={textureStyle(visual.texture)}
      aria-hidden="true"
    >
      <MockImage name={visual.mock} />
    </div>
  );
}

export function MockImage({ name }: { name: Visual["mock"] }) {
  // Decorative SVG, so next/image has nothing to optimise.
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="visual-mock" src={mocks[name].src} alt="" width={960} height={720} />;
}
