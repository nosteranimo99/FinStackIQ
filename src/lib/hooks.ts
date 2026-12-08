"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useApp } from "./store";

/** The store lives in localStorage, so the server can't render it. Rehydrate on the client and say when it's ready. */
export function useAppReady() {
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
