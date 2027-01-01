import { REGION_PHOTOS, type RegionPhotoKey } from "@/lib/region-photos";

// One region photo that loads at the size it is shown, and only when it is
// near the screen. `sizes` says how wide it is drawn at each screen width.
export default function RegionPhotoImg({
  region,
  sizes,
  alt = "",
  className,
}: {
  region: RegionPhotoKey;
  sizes: string;
  alt?: string;
  className?: string;
}) {
  const p = REGION_PHOTOS[region];
  return (
    <img
      {...(className ? { className } : {})}
      src={p.src}
      srcSet={p.srcSet}
      sizes={sizes}
      width={p.width}
      height={p.height}
      alt={alt}
      loading="lazy"
      decoding="async"
    />
  );
}
