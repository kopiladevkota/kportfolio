import type { Picture as Pic } from '../content/types';

/** Responsive image from an exported set of widths (see content/images.ts). */
export function Picture({ pic, sizes, eager = false, className }: { pic: Pic; sizes: string; eager?: boolean; className?: string }) {
  const srcSet = pic.widths.map((w) => `${pic.src}-${w}.webp ${w}w`).join(', ');
  const fallback = `${pic.src}-${pic.widths[Math.min(1, pic.widths.length - 1)]}.webp`;
  return (
    <img
      className={className}
      src={fallback}
      srcSet={srcSet}
      sizes={sizes}
      width={pic.width}
      height={pic.height}
      alt={pic.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
    />
  );
}
