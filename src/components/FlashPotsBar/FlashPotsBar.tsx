import { useId } from "react";
import styles from "./FlashPotsBar.module.css";
import { BetChevron, BoltIcon, EyeSlashIcon, PotChevron } from "./icons";
import type { FlashPotsBarProps } from "./types";

/**
 * Flash Pots Bar — in-game jackpot bar with player-controlled hide.
 *
 * Responsive via container queries: the bar adapts to its own width, not
 * the viewport. The right-hand action cluster is right-aligned and its
 * contents depend on opt state:
 *
 *   - Opted in  (Figma 17866:21940): bet pill + ON toggle. No hide.
 *   - Opted out (Figma 17864:18738): eye-slash hide + "Opt in / T&Cs"
 *     prompt + OFF toggle. No bet pill.
 *
 * The hide affordance is intentionally offered only while opted out — a
 * player who is in the pot keeps the bar; a player who has opted out can
 * reclaim the screen for the game.
 */
export function FlashPotsBar(props: FlashPotsBarProps) {
  const {
    optedIn,
    tier,
    potValue,
    betValue,
    celebrating = false,
    onOptToggle,
    onHide,
    onPotClick,
    onBetClick,
    onTermsClick,
    className,
  } = props;

  const labelId = useId();

  /* Pot pill chevron always points up per the current Figma frames.
     When pot details get expand/collapse behaviour, this becomes state. */
  const potChevDirection: "up" | "down" = "up";

  return (
    <div
      className={[styles.shell, className].filter(Boolean).join(" ")}
      data-opted-in={optedIn}
      data-celebrating={celebrating}
    >
      <div className={styles.bar}>
        <div className={styles.row}>
          <button
            type="button"
            className={`${styles.pot}${celebrating ? ` ${styles.potGlow}` : ""}`}
            onClick={onPotClick}
            aria-labelledby={labelId}
          >
            <span className={styles.bolt}>
              <BoltIcon />
            </span>
            <span className={styles.potText} id={labelId}>
              <span className={styles.potTier}>{tier}</span>
              <span className={styles.potValue}>{potValue}</span>
            </span>
            <span className={styles.potChev}>
              <PotChevron direction={potChevDirection} />
            </span>
          </button>

          {/* Right cluster — flex-grows and right-aligns per Figma. The
              hide button and toggle stay mounted across opt states so they
              can transition smoothly; only the bet pill / opt-in prompt
              cross-fade. */}
          <div className={styles.actions}>
            {/* Hide — opted-out only. Grows in with a fade + scale
                (Material-style) when the player opts out, rather than
                sliding open. */}
            {!optedIn && (
              <button
                type="button"
                className={styles.hideBtn}
                onClick={onHide}
                aria-label="Hide Flash Pots for this game"
                title="Hide Flash Pots"
              >
                <EyeSlashIcon size={20} />
              </button>
            )}

            {/* Swap slot: bet pill (opted in) ↔ opt-in prompt (opted out).
                Different element types, so each fades in on mount. */}
            {optedIn ? (
              <button
                key="bet"
                type="button"
                className={`${styles.bet} ${styles.swapItem}`}
                onClick={onBetClick}
              >
                <span>{betValue}</span>
                <BetChevron />
              </button>
            ) : (
              <div key="prompt" className={`${styles.optPrompt} ${styles.swapItem}`}>
                <span className={styles.optPromptLabel}>Opt in</span>
                <button
                  type="button"
                  className={styles.optPromptTerms}
                  onClick={onTermsClick}
                >
                  T&amp;Cs
                </button>
              </div>
            )}

            {/* Toggle — single element; knob slides and background
                cross-fades on opt change (Flash Pots hide-options polish). */}
            <button
              type="button"
              className={styles.toggle}
              data-on={optedIn}
              onClick={onOptToggle}
              aria-pressed={optedIn}
              aria-label={
                optedIn ? "Opt out of Flash Pots" : "Opt in to Flash Pots"
              }
            >
              <span className={styles.toggleText}>{optedIn ? "ON" : "OFF"}</span>
              <span className={styles.toggleKnob} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
