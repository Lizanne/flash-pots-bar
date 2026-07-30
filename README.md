# Flash Pots Bar — UIUX-62

React + TypeScript implementation of the Flash Pots in-game jackpot bar from UIUX-62. Ported from the single-file HTML exploration into a real component you can iterate on, type, and eventually drop into the host app.

## Run it

```bash
npm install
npm run dev
```

Opens at http://localhost:5173. The demo page renders a single phone with the bar in its **reclaim** hide behaviour. Toggle the in-bar ON/OFF switch to flip opt state (the hide button only appears while opted out). Tapping hide plays the reclaim transition and the game canvas takes over the space; a demo-only "Show Flash Pots" pill brings it back.

Jump straight to a state via URL params (handy for sharing / screenshots):

- `?opt=out` — start opted out
- `?hidden=1` — start with the bar already reclaimed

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
  components/Toast/
    Toast.tsx                 # Light confirmation toast (Figma 17866:22192)
    Toast.module.css          # Scoped styles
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
  betValue="£0.10"              // shown only when opted in
  onOptToggle={() => {}}
  onHide={() => {}}             // opted-out only — parent unmounts the bar
  onTermsClick={() => {}}       // opted-out "T&Cs" link (optional)
/>
```

### State-dependent layout

The right-hand action cluster is right-aligned and its contents switch on opt state, matching the two Figma frames:

- **Opted in** (17866:21940): bet pill + **ON** toggle. No hide button.
- **Opted out** (17864:18738): eye-slash **hide** button + "Opt in / T&Cs" prompt + **OFF** toggle. No bet pill.

Switching opt state is animated, not popped: the toggle is a single element whose knob slides and track colour cross-fades; the hide button grows in with a Material-style fade + scale from centre (emphasised-decelerate easing) rather than sliding open; the bet pill and opt-in prompt fade in as they swap. Honours `prefers-reduced-motion`. Pot tier/value font sizes are fixed at 14/16 (opted-in Figma) in both states so the text never resizes on toggle.

### Hide behaviour (reclaim)

The hide affordance is only offered while opted out. The component **does not** unmount itself — it emits `onHide` and the parent unmounts the bar so the **game canvas reclaims the space**. The demo (`App.tsx`) plays a coordinated 320ms exit: the bar collapses its height while tucking down + fading. The bottom session strip stays put — hiding reclaims only the jackpot bar's space. `prefers-reduced-motion` is honoured.

On hide, a light confirmation `Toast` (Figma 17866:22192) slides in near the top — *"You've hidden the Flash Pots bar for this game session. To permanently hide, please visit your account settings."* — and auto-dismisses after 5s. Append `?toast=1` to preview it.

### Responsive

Driven by **container queries** (`container-type: inline-size`), not viewport media queries. The bar adapts to its own width — the labelled ON/OFF toggle stays through the normal phone range and only drops to the knob-only variant below 340px container width. Same component works inside a docked sidebar or a fullscreen game shell.

## Design decisions baked in

- **Hide affordance:** icon-only eye-slash at 40×40, opted-out only. See PRD UIUX-62 for the rationale on labelled HIDE vs icon-only vs × vs ▾.
- **No external icons:** all SVGs are inline in `icons.tsx`. Zero asset pipeline dependency for host apps.
- **CSS Modules:** scoped styles, no naming collisions when this lands in a larger app.
- **TypeScript strict mode:** props are typed, callbacks are required where they need to be, optional where they don't.

## Likely next steps (for Claude Code)

1. **Design tokens** — pull `--fp-*` variables out into a shared tokens file so they can be themed.
2. **Reduced motion** — respect `prefers-reduced-motion` on the bolt drop-shadow glow and the celebration overlay.
3. **Tests** — Vitest + Testing Library; cover the opted-in / opted-out layouts + keyboard interaction on the hide button.
4. **Settings flow** — build the permanent-hide Settings → Account screen and the opted-in confirmation modal from the PRD.
5. **Telemetry hooks** — add an `onTelemetry` prop or wire up to whatever event bus the casino client uses.
6. **First-session discovery aid** — time-boxed pulse animation around the hide button for first N sessions (see PRD).
7. **Tap-target audit** — the 40×40 hide button is still under 44×44pt; verify against supported densities.

## Related files

- `../index.html` — the original single-file exploration with all three alt affordances (kebab, ×, collapse).
- `../../outputs/flash-pots-hide-widget-prd.md` — the PRD this component implements.
