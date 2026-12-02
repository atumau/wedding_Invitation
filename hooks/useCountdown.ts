'use client';

import { useEffect, useState } from 'react';

export interface CountdownValues {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isOver: boolean;
  ready: boolean;
}

export function useCountdown(targetISO: string): CountdownValues {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const targetMs = new Date(targetISO).getTime();
  const delta = now === null ? 0 : Math.max(0, targetMs - now);

  return {
    days: Math.floor(delta / 86400000),
    hours: Math.floor((delta % 86400000) / 3600000),
    minutes: Math.floor((delta % 3600000) / 60000),
    seconds: Math.floor((delta % 60000) / 1000),
    isOver: now !== null && delta === 0,
    ready: now !== null,
  };
}
