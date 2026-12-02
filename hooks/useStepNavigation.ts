'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { Swiper as SwiperInstance } from 'swiper';

export function useStepNavigation(total: number) {
  const [step, setStep] = useState(0);
  const swiperRef = useRef<SwiperInstance | null>(null);

  const syncHash = useCallback((index: number) => {
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#step-${index + 1}`);
    }
  }, []);

  const go = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(total - 1, index));
      setStep(clamped);
      syncHash(clamped);
      if (swiperRef.current && swiperRef.current.activeIndex !== clamped) {
        swiperRef.current.slideTo(clamped, 580);
      }
    },
    [syncHash, total]
  );

  const handleSwiperInit = useCallback(
    (swiper: SwiperInstance) => {
      swiperRef.current = swiper;
      if (typeof window !== 'undefined') {
        const match = window.location.hash.match(/step-(\d+)/);
        if (match) {
          const initial = Math.max(0, Math.min(total - 1, Number(match[1]) - 1));
          if (initial !== 0) {
            swiper.slideTo(initial, 0);
            setStep(initial);
          }
        }
      }
    },
    [total]
  );

  const handleSlideChange = useCallback(
    (swiper: SwiperInstance) => {
      const idx = swiper.activeIndex;
      setStep(idx);
      syncHash(idx);
    },
    [syncHash]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(step + 1);
      if (e.key === 'ArrowLeft') go(step - 1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [go, step]);

  return {
    step,
    go,
    handleSwiperInit,
    handleSlideChange,
  };
}
