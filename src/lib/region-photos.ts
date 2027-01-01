// The four region photos, in the sizes the site really shows. The original
// .jpg files stay as the fallback. File names carry the width, and these
// files are cached for 30 days (public/_headers), so give a new photo a new
// name instead of overwriting one. Pure module with no imports.

export type RegionPhotoKey = "europe" | "uk" | "canada" | "usa";

type RegionPhoto = { src: string; srcSet: string; width: number; height: number };

const photo = (
  name: string,
  large: number,
  width: number,
  height: number,
): RegionPhoto => ({
  src: `/img/board/${name}-480.webp`,
  srcSet: `/img/board/${name}-480.webp 480w, /img/board/${name}-${large}.webp ${large}w`,
  width,
  height,
});

export const REGION_PHOTOS: Record<RegionPhotoKey, RegionPhoto> = {
  europe: photo("europe", 960, 480, 320),
  uk: photo("uk", 960, 480, 319),
  canada: photo("canada", 960, 480, 260),
  usa: photo("usa", 900, 480, 320),
};

// Region names differ by source: the airport list says "USA", board rows "US".
export function regionPhotoKey(region: string): RegionPhotoKey {
  if (region === "Europe") return "europe";
  if (region === "UK") return "uk";
  if (region === "Canada") return "canada";
  return "usa";
}
