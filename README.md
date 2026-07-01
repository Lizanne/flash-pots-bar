# Flash Pots Bar — UIUX-62

React + TypeScript implementation of the Flash Pots in-game jackpot bar from UIUX-62. Ported from the single-file HTML exploration into a real component you can iterate on, type, and eventually drop into the host app.

## Run it

```bash
npm install
npm run dev
```

Opens at http://localhost:5173. The demo page renders the bar across four phones (360 / 390 × Option 1 / Option 2) with a single OPT toggle that flips opted-in across all of them.

```bash
npm run build      # type-check + production build
npm run typecheck  # type-check only
```

## What's in here

```
src/
  components/FlashPotsBar/
    FlashPotsBar.tsx          # The component
    FlashPotsBar.module.css   # Scoped styles + container queries
    icons.tsx                 # Inline SVG icons (no external assets)
    types.ts                  # Props and exported types
    index.ts                  # Barrel export
  App.tsx                     # State matrix demo page
  App.module.css              # Demo page styles
  global.css                  # Page-level resets + design tokens
  main.tsx                    # React entry
```

## Component API

```tsx
import { FlashPotsBar } from "./components/FlashPotsBar";

<FlashPotsBar
  optedIn={true}
  tier="Mini Pot"
  potValue="£654"
  betValue="£0.10"
  hideBehavior="reclaim"        // or "retain"
  contentHidden={false}          // only meaningful for "retain"
  onOptToggle={() => {}}
  onHide={() => {}}              // parent decides what hide actually does
  onShow={() => {}}              // for "retain" mode only
/>
```

### Hide behaviour

The component **does not** unmount itself. It emits `onHide` and the parent decides:

- **Option 1 (reclaim canvas):** parent unmounts the bar, resizes the game canvas.
- **Option 2 (retain shell):** parent passes back `contentHidden: true` and the bar renders its "Show Flash Pots" collapsed shell.

This keeps the component dumb about layout context and lets either behaviour ship without changing the component itself.

### Responsive

Driven by **container queries** (`container-type: inline-size`), not viewport media queries. The bar adapts to its own width — drops to the compact toggle variant below 390px container width. Same component works inside a docked sidebar or a fullscreen game shell.

## Design decisions baked in

- **Hide affordance:** icon-only eye-slash at 32×32. See PRD UIUX-62 for the rationale on labelled HIDE vs icon-only vs × vs ▾.
- **No external icons:** all SVGs are inline in `icons.tsx`. Zero asset pipeline dependency for host apps.
- **CSS Modules:** scoped styles, no naming collisions when this lands in a larger app.
- **TypeScript strict mode:** props are typed, callbacks are required where they need to be, optional where they don't.

## Likely next steps (for Claude Code)

1. **Design tokens** — pull `--fp-*` variables out into a shared tokens file so they can be themed.
2. **Reduced motion** — respect `prefers-reduced-motion` on the bolt drop-shadow glow and the celebration overlay.
3. **Tests** — Vitest + Testing Library; cover the four state combinations + keyboard interaction on the hide button.
4. **Settings flow** — build the permanent-hide Settings → Account screen and the opted-in confirmation modal from the PRD.
5. **Telemetry hooks** — add an `onTelemetry` prop or wire up to whatever event bus the casino client uses.
6. **First-session discovery aid** — time-boxed pulse animation around the hide button for first N sessions (see PRD).
7. **Tap-target audit** — verify the 32×32 hide button meets 44×44pt at all supported densities.

## Related files

- `../index.html` — the original single-file exploration with all three alt affordances (kebab, ×, collapse).
- `../../outputs/flash-pots-hide-widget-prd.md` — the PRD this component implements.
