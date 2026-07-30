import { useRef, useState } from "react";
import { FlashPotsBar } from "./components/FlashPotsBar";
import { Toast } from "./components/Toast";
import styles from "./App.module.css";

/* Keep in sync with .barWrapper's grid-template-rows transition duration. */
const RECLAIM_EXIT_MS = 320;
/* How long the confirmation toast stays before auto-dismissing. */
const TOAST_MS = 5000;

const HIDE_TOAST_COPY =
  "You’ve hidden the Flash Pots bar for this game session. To permanently hide, please visit your account settings.";

/* Demo convenience: jump straight to a state via the URL so a specific
   frame can be shared or screenshotted — ?opt=out and ?hidden=1. */
const params = new URLSearchParams(window.location.search);
const INITIAL_OPTED_IN = params.get("opt") !== "out";
const INITIAL_HIDDEN = params.get("hidden") === "1";
const INITIAL_TOAST = params.get("toast") === "1";

export function App() {
  const [optedIn, setOptedIn] = useState(INITIAL_OPTED_IN);
  const [hidden, setHidden] = useState(INITIAL_HIDDEN);
  const [exiting, setExiting] = useState(false);
  const [toastOpen, setToastOpen] = useState(INITIAL_TOAST);
  const toastTimer = useRef<number>();

  const handleHide = () => {
    /* Play the collapse, then unmount so the game canvas reclaims the
       space. State flips after the transition finishes. */
    setExiting(true);
    window.setTimeout(() => {
      setHidden(true);
      setExiting(false);
    }, RECLAIM_EXIT_MS);

    /* Confirmation toast, auto-dismissed after TOAST_MS. */
    setToastOpen(true);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToastOpen(false), TOAST_MS);
  };

  const handleRestore = () => {
    setHidden(false);
    setExiting(false);
    setToastOpen(false);
    window.clearTimeout(toastTimer.current);
  };

  return (
    <div className={styles.page}>
      <div className={styles.stage}>
        <div className={styles.phoneScale}>
          <div className={styles.phone}>
            <div className={styles.game} />

            {!hidden && (
              <div
                className={`${styles.barWrapper} ${
                  exiting ? styles.barWrapperExiting : ""
                }`}
              >
                <div className={styles.barInner}>
                  <FlashPotsBar
                    optedIn={optedIn}
                    tier="Thunder"
                    potValue="£501,000.51"
                    betValue="£0.10"
                    onOptToggle={() => setOptedIn((v) => !v)}
                    onHide={handleHide}
                  />
                </div>
              </div>
            )}

            {/* Session strip is always visible — hiding the Flash Pots
                bar only reclaims the jackpot bar's space, not this. */}
            <div className={styles.netBar}>
              <div className={styles.netBarTime}>
                <svg className={styles.netBarIcon} viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M8 4.5V8L10.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span>00:02:11</span>
              </div>
              <span>Net: £0.00</span>
            </div>
          </div>
        </div>
      </div>

      {/* Demo-only affordance: once the bar reclaims the screen there is
          no in-product way to bring it back (that happens on the next
          game / session), so this lets you re-test the flow. */}
      {hidden && (
        <button type="button" className={styles.restore} onClick={handleRestore}>
          Show Flash Pots
          <span className={styles.restoreHint}>demo</span>
        </button>
      )}

      <Toast open={toastOpen}>{HIDE_TOAST_COPY}</Toast>
    </div>
  );
}
