import type { ReactNode } from "react";
import styles from "./Toast.module.css";

interface ToastProps {
  /** When true the toast is on-screen; when false it slides up and fades out. */
  open: boolean;
  /** Toast message. */
  children: ReactNode;
}

/** Circle-check confirmation icon (Figma "Icon / CircleCheck"). */
function CircleCheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.33" />
      <path
        d="M5.5 8.15 7.1 9.75 10.6 6.25"
        stroke="currentColor"
        strokeWidth="1.33"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Toast — light confirmation toast pinned near the top of the screen.
 * Matches Figma 17866:22192 (white card, 1px border, 12px radius, circle-
 * check icon + 14px medium copy). Stays mounted so it can transition in and
 * out; the parent owns show state and auto-dismiss timing.
 */
export function Toast({ open, children }: ToastProps) {
  return (
    <div
      className={`${styles.toast} ${open ? styles.open : styles.closed}`}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <span className={styles.icon}>
        <CircleCheckIcon />
      </span>
      <p className={styles.text}>{children}</p>
    </div>
  );
}
