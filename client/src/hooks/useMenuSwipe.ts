import { useEffect } from "react";

// Phones only: narrow screens, plus phones held sideways (wide but short)
const PHONE_QUERY =
  "(max-width: 767px), (pointer: coarse) and (max-height: 500px)";
const MIN_DISTANCE = 60; // px the finger must travel sideways
const MAX_DURATION = 600; // ms, so slow drags don't count

// While the menu is closed, places where a sideways drag means something else
const IGNORED_TARGETS =
  "[role='dialog'], input, textarea, select, [contenteditable='true']";

/**
 * On phones, swiping left opens the menu and swiping right closes it.
 * Pass a stable setIsOpen (a useState setter is fine).
 */
export function useMenuSwipe(
  isOpen: boolean,
  setIsOpen: (open: boolean) => void
) {
  useEffect(() => {
    let start: { x: number; y: number; time: number } | null = null;

    const onTouchStart = (e: TouchEvent) => {
      start = null;
      const target = e.target as Element | null;
      if (
        e.touches.length !== 1 ||
        !window.matchMedia(PHONE_QUERY).matches ||
        (window.visualViewport?.scale ?? 1) > 1.01 || // panning a zoomed page
        // The open menu is itself a dialog, so only filter while it is closed
        (!isOpen && target?.closest?.(IGNORED_TARGETS))
      ) {
        return;
      }
      const { clientX: x, clientY: y } = e.touches[0];
      start = { x, y, time: Date.now() };
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!start) return;
      const { clientX, clientY } = e.changedTouches[0];
      const moved = clientX - start.x;
      const distance = isOpen ? moved : -moved; // right closes, left opens
      const vertical = Math.abs(clientY - start.y);
      const duration = Date.now() - start.time;
      start = null;
      // Must be clearly sideways so normal scrolling never triggers it
      if (
        distance >= MIN_DISTANCE &&
        distance > vertical * 2 &&
        duration <= MAX_DURATION
      ) {
        setIsOpen(!isOpen);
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
  }, [isOpen, setIsOpen]);
}
