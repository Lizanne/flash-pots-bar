/**
 * Flash Pots Bar — component types.
 *
 * The bar has a single hide behaviour (Option 1 — reclaim): the component
 * emits `onHide` and the parent unmounts the bar and lets the game canvas
 * reclaim the space. The hide affordance is only offered while the player
 * is opted out (see the opted-out Figma frame 17864:18738).
 */

export interface FlashPotsBarProps {
  /** Whether the player is opted into Flash Pots. */
  optedIn: boolean;

  /** Pot tier name displayed in the pot pill (e.g. "Mini Pot"). */
  tier: string;

  /** Current pot value formatted for display (e.g. "£654"). */
  potValue: string;

  /** Player's current bet, formatted (e.g. "£0.10"). Shown only when opted in. */
  betValue: string;

  /** Show celebration overlay (won state). */
  celebrating?: boolean;

  /** Fired when the player taps the opt toggle. */
  onOptToggle: () => void;

  /**
   * Fired when the player taps the eye-slash hide button. Only available in
   * the opted-out state. The parent unmounts the bar (reclaim) in response.
   */
  onHide: () => void;

  /** Fired when the player taps the pot pill. */
  onPotClick?: () => void;

  /** Fired when the player taps the bet pill. */
  onBetClick?: () => void;

  /** Fired when the player taps the "T&Cs" link (opted-out prompt). */
  onTermsClick?: () => void;

  /** Optional class on the outer container. */
  className?: string;
}
