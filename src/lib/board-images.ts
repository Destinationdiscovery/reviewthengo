// Responsive WebP copies of the region photos (480 and 960 wide).
export function boardSrcSet(jpg: string): string {
  const base = jpg.replace(/\.jpg$/, "");
  return `${base}-480.webp 480w, ${base}-960.webp 960w`;
}
export const BOARD_SIZES = "(max-width: 640px) 50vw, 320px";
