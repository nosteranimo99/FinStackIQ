"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useApp } from "./store";

/**
 * App state lives in localStorage, so the server can't render it. This hook rehydrates the
 * persisted store on the client and reports when it's ready, keeping SSR markup and the first
 * client render identical.
 */
export function useReady() {
  const ready = useSyncExternalStore(
    (cb) => useApp.persist.onFinishHydration(cb),
    () => useApp.persist.hasHydrated(),
    () => false,
  );
  useEffect(() => {
    if (!useApp.persist.hasHydrated()) void useApp.persist.rehydrate();
  }, []);
  return ready;
}
