/**
 * Build responsive WebP srcset from a base path like `/home-hero.webp`.
 * Expects companion files: `name-800.webp`, `name-1200.webp`, plus the full file.
 *
 * For lazy images, `src` prefers the 800w file so the first request stays small;
 * the browser upgrades via srcset when needed.
 */
export function responsiveWebp(
  src: string,
  options?: { preferSmall?: boolean },
): { src: string; srcSet: string; sizes: string } {
  const preferSmall = options?.preferSmall ?? true;
  const match = src.match(/^(.*\/)?([^/]+)\.webp$/);
  if (!match) {
    return { src, srcSet: src, sizes: '100vw' };
  }
  const dir = match[1] ?? '/';
  const name = match[2]!;
  const full = `${dir}${name}.webp`;
  const sm = `${dir}${name}-800.webp`;
  const md = `${dir}${name}-1200.webp`;

  return {
    src: preferSmall ? sm : full,
    srcSet: `${sm} 800w, ${md} 1200w, ${full} 1800w`,
    sizes: '(max-width: 600px) 100vw, (max-width: 1200px) 90vw, 1200px',
  };
}
