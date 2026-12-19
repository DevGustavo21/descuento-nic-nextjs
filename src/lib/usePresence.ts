"use client";

import { useEffect, useState } from "react";

/**
 * Keeps an overlay mounted long enough to play its exit transition.
 * The enter transition is pure CSS (`starting:` / @starting-style), so it never
 * depends on animation frames firing; only the unmount is delayed here.
 */
export function usePresence(open: boolean, durationMs = 280) {
  const [mounted, setMounted] = useState(open);

  // Mount immediately when opening (adjusting state during render, not in an effect).
  if (open && !mounted) setMounted(true);

  useEffect(() => {
    if (open) return;
    const timer = window.setTimeout(() => setMounted(false), durationMs);
    return () => window.clearTimeout(timer);
  }, [open, durationMs]);

  return { mounted, visible: open };
}
