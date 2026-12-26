import type { BrandLogo } from '@/content/products';

/**
 * Logo ufficiale di una marca in un colore solo: il file fa da maschera, il colore lo dà la classe di sfondo
 * (bg-negro, bg-blanco). L'altezza la decide chi lo usa; la larghezza segue le proporzioni del file.
 * Decorativo: il nome della marca è sempre scritto anche in testo.
 */
export function BrandLogoMark({ logo, className = '' }: { logo: BrandLogo; className?: string }) {
  const mask = `url(${logo.src}) left center / contain no-repeat`;
  return (
    <span
      aria-hidden="true"
      className={`block ${className}`.trim()}
      style={{ aspectRatio: `${logo.width} / ${logo.height}`, mask, WebkitMask: mask }}
    />
  );
}
