import records from "./koroshi-photos.json";
import type { MediaAsset } from "./projects";

export const photoGroups = [
  { slug: "outerwear", title: "Jackets & Outerwear", description: "Jackets and outer layers." },
  { slug: "shirts", title: "Shirts", description: "Short- and long-sleeve shirts." },
  { slug: "t-shirts", title: "T-Shirts", description: "Short-sleeve, long-sleeve and sleeveless T-shirts." },
  { slug: "polos", title: "Polos", description: "Short- and long-sleeve polos." },
  { slug: "sweatshirts", title: "Sweatshirts", description: "Sweatshirts and hoodies." },
  { slug: "knitwear", title: "Knitwear", description: "Knitted layers." },
  { slug: "bottoms", title: "Bottoms", description: "Shorts and trousers." },
  { slug: "swimwear", title: "Swimwear", description: "Swim shorts." },
  { slug: "underwear", title: "Underwear", description: "Boxers and essentials." },
  { slug: "accessories", title: "Accessories", description: "Caps, belts and socks." },
] as const;

export const photos = records;

function groupForPhoto(code: string) {
  const kind = code.slice(4, 6);
  if (kind === "JA") return "outerwear";
  if (kind === "CC" || kind === "CL") return "shirts";
  if (kind === "MC" || kind === "ML" || kind === "MS") return "t-shirts";
  if (kind === "PC" || kind === "PL") return "polos";
  if (kind === "SU") return "sweatshirts";
  if (kind === "TR") return "knitwear";
  if (kind === "PS") return "bottoms";
  if (kind === "WA") return "swimwear";
  if (kind === "UN") return "underwear";
  return "accessories";
}

function asMedia(items: typeof photos): MediaAsset[] {
  return items.map((photo) => ({
    src: photo.image,
    alt: `Koroshi ${photo.code} — ${photo.title}`,
    caption: `${photo.code} — ${photo.title}`,
    aspect: "portrait",
    fit: "contain",
    source: "official-brand-source",
    provenance: { pageUrl: photo.sourceUrl, imageUrl: photo.imageUrl },
  }));
}

export function groupPhotos(slug: string) {
  return photos.filter((photo) => groupForPhoto(photo.code) === slug);
}

export function photoMedia(slug: string): MediaAsset[] {
  return asMedia(groupPhotos(slug));
}

// One exact official image per available style code. Technical PDFs, sketches and
// cropped source exports are intentionally excluded from this public archive.
export const allKoroshiPhotoMedia = photoGroups.flatMap(({ slug }) => asMedia(groupPhotos(slug)));
