import { useEffect } from "react";

// Phones only: narrow screens, plus phones held sideways (wide but short)
const PHONE_QUERY =
  "(max-width: 767px), (pointer: coarse) and (max-height: 500px)";
const MIN_DISTANCE = 60; // px the finger must travel left
const MAX_DURATION = 600; // ms, so slow drags don't count

// Places where a sideways drag already means something else
const IGNORED_TARGETS =
  "[role='dialog'], input, textarea, select, [contenteditable='true']";

/** Calls onSwipeLeft when a phone user swipes left. Pass a stable callback. */
export function useSwipeLeft(onSwipeLeft: () => void) {
  useEffect(() => {
    let start: { x: number; y: number; time: number } | null = null;

    const onTouchStart = (e: TouchEvent) => {
      start = null;
      const target = e.target as Element | null;
      if (
        e.touches.length !== 1 ||
        !window.matchMedia(PHONE_QUERY).matches ||
        (window.visualViewport?.scale ?? 1) > 1.01 || // panning a zoomed page
        target?.closest?.(IGNORED_TARGETS)
      ) {
        return;
      }
      const { clientX: x, clientY: y } = e.touches[0];
      start = { x, y, time: Date.now() };
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!start) return;
      const { clientX, clientY } = e.changedTouches[0];
      const left = start.x - clientX;
      const vertical = Math.abs(clientY - start.y);
      const duration = Date.now() - start.time;
      start = null;
      // Must be clearly sideways so normal scrolling never opens the menu
      if (
        left >= MIN_DISTANCE &&
        left > vertical * 2 &&
        duration <= MAX_DURATION
      ) {
        onSwipeLeft();
      }
    };

    const onTouchCancel = () => {
      start = null;
    };

    // Passive listeners keep scrolling smooth
    const options = { passive: true };
    document.addEventListener("touchstart", onTouchStart, options);
    document.addEventListener("touchend", onTouchEnd, options);
    document.addEventListener("touchcancel", onTouchCancel, options);
    return () => {
      document.removeEventListener("touchstart", onTouchStart);
      document.removeEventListener("touchend", onTouchEnd);
      document.removeEventListener("touchcancel", onTouchCancel);
    };
  }, [onSwipeLeft]);
}
