/**
 * SVG asset registry — maps bgId → optimized SVG imports.
 *
 * vite-svg-loader with SVGO runs at build time:
 *   - `?component` → inline Vue component (for single-frame SVGs like background)
 *   - `?url` → optimized file URL (for multi-frame sprite sheets that need <image> clipping)
 *
 * The raw SVGs live in ../svg/ (symlink → resources/classic-skin-svgs/).
 */

// Multi-frame sprite sheets — imported as URLs for SVG <image> clipping
const svgUrls = import.meta.glob('../../svg/bmp*.svg', { query: 'url', import: 'default', eager: true }) as Record<string, string>

/** Map from bgId number → optimized SVG URL */
export const svgUrlMap: Map<number, string> = new Map()

for (const [path, url] of Object.entries(svgUrls)) {
  const match = path.match(/bmp0*(\d+)\.svg$/)
  if (match) {
    svgUrlMap.set(parseInt(match[1], 10), url)
  }
}

/** Lookup helper */
export function getSvgUrl(bgId: number): string | undefined {
  return svgUrlMap.get(bgId)
}
