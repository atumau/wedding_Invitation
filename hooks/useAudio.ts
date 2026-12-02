'use client';

import { Howl } from 'howler';
import { useCallback, useEffect, useRef, useState } from 'react';

export function useAudio(src: string) {
  const [playing, setPlaying] = useState(false);

  const howlRef = useRef<Howl | null>(null);
  const isPlayingRef = useRef(false);
  const userPausedRef = useRef(false);
  const wasPlayingOnHideRef = useRef(false);

  const attemptPlay = useCallback(() => {
    const howl = howlRef.current;
    if (!howl || isPlayingRef.current || userPausedRef.current) return;
    if (!howl.playing()) {
      howl.play();
    }
  }, []);

  useEffect(() => {
    if (!src) return;

    const howl = new Howl({
      src: [src],
      loop: true,
      html5: true,
      preload: true,
      volume: 0.85,
      onplay: () => {
        isPlayingRef.current = true;
        setPlaying(true);
      },
      onpause: () => {
        isPlayingRef.current = false;
        setPlaying(false);
      },
      onstop: () => {
        isPlayingRef.current = false;
        setPlaying(false);
      },
      onplayerror: () => {
        isPlayingRef.current = false;
        setPlaying(false);
        howl.once('unlock', () => {
          if (!userPausedRef.current && !howl.playing()) {
            howl.play();
          }
        });
      },
    });

    howlRef.current = howl;

    // Attempt immediate autoplay on mount
    if (!userPausedRef.current) {
      howl.play();
    }

    // Fallback unlock on the very first touch/click/key anywhere if browser blocked unmuted autoplay
    const handleFirstGesture = (e: Event) => {
      const target = e.target as Element | null;
      if (target?.closest?.('[data-audio-toggle="true"]')) return;
      if (!isPlayingRef.current && !userPausedRef.current) {
        attemptPlay();
      }
    };

    const events: Array<keyof WindowEventMap> = [
      'pointerdown',
      'touchstart',
      'click',
      'keydown',
    ];
    events.forEach((evt) =>
      window.addEventListener(evt, handleFirstGesture, { capture: true, passive: true })
    );

    const onVisibility = () => {
      if (document.hidden) {
        if (isPlayingRef.current) {
          wasPlayingOnHideRef.current = true;
          howl.pause();
        }
      } else if (wasPlayingOnHideRef.current && !userPausedRef.current) {
        wasPlayingOnHideRef.current = false;
        howl.play();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      events.forEach((evt) =>
        window.removeEventListener(evt, handleFirstGesture, { capture: true })
      );
      document.removeEventListener('visibilitychange', onVisibility);
      isPlayingRef.current = false;
      howl.unload();
      howlRef.current = null;
    };
  }, [attemptPlay, src]);

  const toggle = useCallback(() => {
    const howl = howlRef.current;
    if (!howl) return;

    if (isPlayingRef.current || howl.playing()) {
      userPausedRef.current = true;
      howl.pause();
      isPlayingRef.current = false;
      setPlaying(false);
    } else {
      userPausedRef.current = false;
      howl.play();
    }
  }, []);

  const startIfIdle = useCallback(() => {
    if (!userPausedRef.current && !isPlayingRef.current) {
      attemptPlay();
    }
  }, [attemptPlay]);

  return {
    playing,
    toggle,
    startIfIdle,
  };
}
