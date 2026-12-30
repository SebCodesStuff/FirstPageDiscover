import type { StaticImageData } from "next/image";
import mockChart from "../assets/placeholders/mock-chart.svg";
import mockDocument from "../assets/placeholders/mock-document.svg";
import mockMap from "../assets/placeholders/mock-map.svg";
import mockSearch from "../assets/placeholders/mock-search.svg";
import leather from "../assets/placeholders/texture-leather.webp";
import mahogany from "../assets/placeholders/texture-mahogany.webp";
import walnut from "../assets/placeholders/texture-walnut.webp";
import wool from "../assets/placeholders/texture-wool.webp";

/**
 * Seamless material photos from polyhaven.com (CC0). `tile` is the repeat size;
 * `shade` is the dark overlay opacity from the top-left corner to the far side,
 * which adds depth and keeps white text readable.
 */
const textures = {
  wool: { image: wool, tile: 800, shade: [0.78, 0.2] },
  walnut: { image: walnut, tile: 1100, shade: [0.5, 0.2] },
  mahogany: { image: mahogany, tile: 1000, shade: [0.65, 0.3] },
  leather: { image: leather, tile: 900, shade: [0.6, 0.15] },
};

const mocks: Record<string, StaticImageData> = {
  chart: mockChart,
  document: mockDocument,
  map: mockMap,
  search: mockSearch,
};

/** Placeholder pairings, cycled by index. Swap these for real images later. */
export const visuals = [
  { texture: "walnut", mock: "search" },
  { texture: "mahogany", mock: "document" },
  { texture: "leather", mock: "map" },
  { texture: "wool", mock: "chart" },
] as const;

export type Visual = (typeof visuals)[number];

export function textureStyle(name: keyof typeof textures) {
  const { image, tile, shade } = textures[name];
  const [from, to] = shade.map((opacity) => `rgba(15, 14, 13, ${opacity})`);
  return {
    backgroundImage: `linear-gradient(115deg, ${from}, ${to} 70%), url(${image.src})`,
    backgroundSize: `cover, ${tile}px`,
  };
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
