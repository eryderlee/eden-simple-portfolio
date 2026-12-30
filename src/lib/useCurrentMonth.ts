'use client';

import { useSyncExternalStore } from 'react';

/* The page is prerendered at build time, so reading the clock during render
   would make the server and browser disagree once the month rolls over.
   Hydration uses the build month (inlined by next.config.ts), then React
   re-renders straight away with the visitor's real month. */
const BUILD_MONTH = Number(process.env.NEXT_PUBLIC_BUILD_MONTH);

const subscribe = () => () => {};
const readClock = () => {
  const now = new Date();
  return now.getFullYear() * 12 + now.getMonth();
};
const readBuild = () => BUILD_MONTH;

export function useCurrentMonth(): { year: number; month: number } {
  const total = useSyncExternalStore(subscribe, readClock, readBuild);
  return { year: Math.floor(total / 12), month: total % 12 };
}
