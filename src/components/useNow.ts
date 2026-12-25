"use client";
import { useSyncExternalStore } from "react";

// Rounded to the minute so the value stays stable between renders
const read = () => Math.floor(Date.now() / 60_000) * 60_000;
const subscribe = (tick: () => void) => {
  const id = setInterval(tick, 60_000);
  return () => clearInterval(id);
};

/** Current time in the browser; null in the static HTML, which is built once and served for weeks. */
export const useNow = () => useSyncExternalStore<number | null>(subscribe, read, () => null);
