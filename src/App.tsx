import { useState } from "react";
import { FlashPotsBar } from "./components/FlashPotsBar";
import type { HideBehavior } from "./components/FlashPotsBar";
import styles from "./App.module.css";

interface ScreenConfig {
  id: string;
  hideBehavior: HideBehavior;
  label: string;
  tabLabel: string;
}

const SCREENS: ScreenConfig[] = [
  { id: "opt1", hideBehavior: "reclaim", label: "Option 1 reclaim", tabLabel: "Reclaim" },
  { id: "opt2", hideBehavior: "retain",  label: "Option 2 retain",  tabLabel: "Retain"  },
];

/* Keep in sync with .barWrapper's grid-template-rows transition duration. */
const RECLAIM_EXIT_MS = 280;

export function App() {
  const [optedIn, setOptedIn] = useState(true);
  const [hiddenStates, setHiddenStates] = useState<Record<string, boolean>>({});
  const [exitingStates, setExitingStates] = useState<Record<string, boolean>>({});
  const [activeTab, setActiveTab] = useState<string>(SCREENS[0].id);

  const setHidden = (id: string, value: boolean) =>
    setHiddenStates((prev) => ({ ...prev, [id]: value }));

  const handleHide = (s: ScreenConfig) => {
    if (s.hideBehavior === "reclaim") {
      setExitingStates((prev) => ({ ...prev, [s.id]: true }));
      window.setTimeout(() => {
        setHiddenStates((prev) => ({ ...prev, [s.id]: true }));
        setExitingStates((prev) => ({ ...prev, [s.id]: false }));
      }, RECLAIM_EXIT_MS);
    } else {
      setHidden(s.id, true);
    }
  };

  const s = SCREENS.find((screen) => screen.id === activeTab) ?? SCREENS[0];
  const hidden = !!hiddenStates[s.id];
  const exiting = !!exitingStates[s.id];
  const widgetUnmounted = s.hideBehavior === "reclaim" && hidden;
  const reclaimHiding = s.hideBehavior === "reclaim" && (exiting || hidden);

  const bar = (
    <FlashPotsBar
      optedIn={optedIn}
      tier="Thunder"
      potValue="£501,000.51"
      betValue="£0.10"
      hideBehavior={s.hideBehavior}
      contentHidden={s.hideBehavior === "retain" && hidden}
      onOptToggle={() => setOptedIn((v) => !v)}
      onHide={() => handleHide(s)}
      onShow={() => setHidden(s.id, false)}
    />
  );

  return (
    <div className={styles.page}>
      <div className={styles.stage}>
        <div className={styles.phoneScale}>
          <div className={styles.phone}>
        <div
          className={
            reclaimHiding
              ? `${styles.game} ${styles.gameReclaimHidden}`
              : styles.game
          }
        />

        {!widgetUnmounted && (
          s.hideBehavior === "reclaim" ? (
            <div
              className={`${styles.barWrapper} ${exiting ? styles.barWrapperExiting : ""}`}
            >
              <div className={styles.barInner}>{bar}</div>
            </div>
          ) : (
            bar
          )
        )}

        <div
          className={
            reclaimHiding
              ? `${styles.netBar} ${styles.netBarHidden}`
              : styles.netBar
          }
        >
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

      <div
        className={styles.tabs}
        role="tablist"
        aria-label="Flash Pots hide behaviour"
      >
        {SCREENS.map((screen) => (
          <button
            key={screen.id}
            type="button"
            role="tab"
            aria-selected={activeTab === screen.id}
            className={
              activeTab === screen.id
                ? `${styles.tab} ${styles.tabActive}`
                : styles.tab
            }
            onClick={() => setActiveTab(screen.id)}
          >
            {screen.tabLabel}
          </button>
        ))}
      </div>
    </div>
  );
}
