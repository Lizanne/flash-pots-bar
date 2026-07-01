/**
 * Inline SVG icons used by FlashPotsBar.
 *
 * Kept inline so the component has zero asset dependencies — drops into
 * any host app without a build-time SVG pipeline.
 */

export function EyeSlashIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M3 3l18 18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M10.6 6.2A10 10 0 0112 6c6.5 0 10 6 10 6a17 17 0 01-3.2 3.7M6.6 6.6C3.7 8.4 2 12 2 12s3.5 6 10 6c1.7 0 3.2-.4 4.5-1"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M9.5 9.5a3 3 0 004.2 4.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function ZapIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
    </svg>
  );
}

export function EyeOpenIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

/**
 * Bolt icon — the actual asset exported from Figma 17665:10207's
 * "Mini icon" node, saved to /public/bolt.png. Renders as a 24×32
 * image to match the Figma layout exactly. If you want to swap this
 * for an SVG later, the container in FlashPotsBar.module.css (.bolt)
 * is already 24×32 — replace this img and you're done.
 */
export function BoltIcon() {
  return (
    <img
      src="/bolt.png"
      alt=""
      width={24}
      height={32}
      style={{ objectFit: "contain", display: "block" }}
      aria-hidden="true"
      draggable={false}
    />
  );
}

export function PotChevron({ direction }: { direction: "up" | "down" }) {
  const d = direction === "up" ? "M3 13l5-5 5 5" : "M3 7l5 5 5-5";
  return (
    <svg width="20" height="20" viewBox="0 0 16 20" fill="none" aria-hidden="true">
      <path
        d={d}
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BetChevron() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M4 10l4-4 4 4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
