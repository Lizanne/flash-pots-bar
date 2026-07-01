/**
 * Flash Pots Bar — component types.
 *
 * The hide behaviour (Option 1 vs Option 2 from the PRD) lives in the parent.
 * The component itself simply emits `onHide` / `onShow`; the parent decides
 * whether to unmount the bar (Option 1 — reclaim canvas) or pass back
 * `contentHidden: true` so the bar renders its "Show Flash Pots" pill
 * (Option 2 — retain shell).
 */

export type HideBehavior = "reclaim" | "retain";

export interface FlashPotsBarProps {
  /** Whether the player is opted into Flash Pots. */
  optedIn: boolean;

  /** Pot tier name displayed in the pot pill (e.g. "Mini Pot"). */
  tier: string;

  /** Current pot value formatted for display (e.g. "£654"). */
  potValue: string;

  /** Player's current bet, formatted (e.g. "£0.10"). */
  betValue: string;

  /**
   * Which hide behaviour the parent will action when `onHide` fires.
   * The component uses this only for telemetry hints and aria copy —
   * the actual hide is implemented by the parent.
   */
  hideBehavior: HideBehavior;

  /**
   * Option 2 only: when true, the bar renders the collapsed shell with
   * a "Show Flash Pots" pill instead of the full bar. Ignored when
   * `hideBehavior === "reclaim"` because Option 1 unmounts entirely.
   */
  contentHidden?: boolean;

  /** Show celebration overlay (won state). */
  celebrating?: boolean;

  /** Fired when the player taps the opt toggle. */
  onOptToggle: () => void;

  /** Fired when the player taps the eye-slash hide button on the bar. */
  onHide: () => void;

  /** Fired when the player taps "Show Flash Pots" (Option 2 retain mode). */
  onShow?: () => void;

  /** Fired when the player taps the pot pill. */
  onPotClick?: () => void;

  /** Fired when the player taps the bet pill. */
  onBetClick?: () => void;

  /** Optional class on the outer container. */
  className?: string;
}
