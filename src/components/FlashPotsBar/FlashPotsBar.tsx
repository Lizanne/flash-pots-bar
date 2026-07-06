import { useId } from "react";
import styles from "./FlashPotsBar.module.css";
import {
  BetChevron,
  BoltIcon,
  EyeOpenIcon,
  EyeSlashIcon,
  PotChevron,
} from "./icons";
import type { FlashPotsBarProps } from "./types";

/**
 * Flash Pots Bar — in-game jackpot bar with player-controlled hide.
 *
 * Responsive via container queries: the bar adapts to its own width, not
 * the viewport. Below ~390px container width it drops to the compact
 * toggle variant; the rest of the layout is unchanged.
 *
 * Hide affordance is an icon-only eye-slash at 32×32. See PRD UIUX-62 for
 * the rationale on labelled HIDE vs icon-only.
 */
export function FlashPotsBar(props: FlashPotsBarProps) {
  const {
    optedIn,
    tier,
    potValue,
    betValue,
    hideBehavior,
    contentHidden = false,
    celebrating = false,
    onOptToggle,
    onHide,
    onShow,
    onPotClick,
    onBetClick,
    className,
  } = props;

  const labelId = useId();

  /* Pot pill renders the value the caller passes; chevron always points
     up per the current Figma frames (17665:10207 + 17664:8356). When pot
     details get expand/collapse behaviour, this becomes internal state. */
  const potChevDirection: "up" | "down" = "up";

  const isRetain = hideBehavior === "retain";
  const showCollapsed = isRetain && contentHidden;

  /* Both layers (full bar + collapsed shell) live in the DOM at once when
     hideBehavior is "retain", grid-stacked in the same cell. Crossfade
     is handled by .layerVisible / .layerHidden classes — see the CSS.
     For "reclaim" mode the parent unmounts the bar on hide, so we never
     need the collapsed layer here. */
  const barLayer = (
    <div
      className={`${styles.bar} ${styles.layer} ${
        showCollapsed ? styles.layerHidden : styles.layerVisible
      }`}
      aria-hidden={showCollapsed || undefined}
    >
      <div className={styles.row}>
        <button
          type="button"
          className={`${styles.pot}${celebrating ? ` ${styles.potGlow}` : ""}`}
          onClick={onPotClick}
          aria-labelledby={labelId}
          tabIndex={showCollapsed ? -1 : undefined}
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

        <button
          type="button"
          className={styles.hideBtn}
          onClick={(e) => {
            /* Drop focus before the layer swap so the incoming scrim
               button doesn't briefly receive it and flash a focus ring
               during the crossfade. */
            e.currentTarget.blur();
            onHide?.();
          }}
          aria-label={
            isRetain
              ? "Hide Flash Pots for this session"
              : "Hide Flash Pots for this game"
          }
          title="Hide Flash Pots"
          tabIndex={showCollapsed ? -1 : undefined}
        >
          <EyeSlashIcon />
        </button>

        {/* Right cluster: bet pill + toggle in both opt states. Layout is
            mirror-symmetric — only the toggle's class + knob/text order
            differs. Per Figma 17665:10207 the opted-out treatment drops
            the "Opt in / T&Cs" label cluster and the modal dim that used
            to push players toward opt-in. */}
        <div className={styles.right}>
          <button
            type="button"
            className={styles.bet}
            onClick={onBetClick}
            tabIndex={showCollapsed ? -1 : undefined}
          >
            <span>{betValue}</span>
            <BetChevron />
          </button>
          {optedIn ? (
            <button
              type="button"
              className={`${styles.toggle} ${styles.toggleOn}`}
              onClick={onOptToggle}
              aria-pressed={true}
              aria-label="Opt out of Flash Pots"
              tabIndex={showCollapsed ? -1 : undefined}
            >
              <span className={styles.toggleText}>ON</span>
              <span className={styles.toggleKnob} />
            </button>
          ) : (
            <button
              type="button"
              className={`${styles.toggle} ${styles.toggleOff}`}
              onClick={onOptToggle}
              aria-pressed={false}
              aria-label="Opt in to Flash Pots"
              tabIndex={showCollapsed ? -1 : undefined}
            >
              <span className={styles.toggleKnob} />
              <span className={styles.toggleText}>OFF</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div
      className={[styles.shell, className].filter(Boolean).join(" ")}
      data-opted-in={optedIn}
      data-celebrating={celebrating}
      data-hide-behavior={hideBehavior}
    >
      {barLayer}
      {isRetain && (
        <div
          className={`${styles.collapsed} ${styles.layer} ${
            showCollapsed ? styles.layerVisible : styles.layerHidden
          }`}
          aria-hidden={!showCollapsed || undefined}
        >
          <button
            type="button"
            className={styles.showBtn}
            onClick={(e) => {
              /* Drop focus before the layer swap so the incoming bar's
                 pot / bet / toggle buttons don't briefly receive it and
                 render a focus ring during the crossfade. */
              e.currentTarget.blur();
              onShow?.();
            }}
            aria-label="Show Flash Pots"
            tabIndex={showCollapsed ? undefined : -1}
          >
            <EyeOpenIcon size={20} />
            <span>Show Flash Pots</span>
          </button>
        </div>
      )}
    </div>
  );
}
