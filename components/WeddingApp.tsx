'use client';

import { useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCreative } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-creative';

import {
  CouplePhoto,
  wedding,
  weddingPhotos,
} from '@/data/weddingConfig';
import { useAudio } from '@/hooks/useAudio';
import { useCountdown } from '@/hooks/useCountdown';
import { useStepNavigation } from '@/hooks/useStepNavigation';
import { GoldenAmbience } from '@/components/ui/GoldenAmbience';
import { TopHud } from '@/components/ui/TopHud';
import {
  BlessingsSlide,
  CelebrationsSlide,
  CountdownSlide,
  CoupleSlide,
  CoverSlide,
  FinaleSlide,
  StorySlide,
  VenueSlide,
} from '@/components/sections/InvitationSlides';

const STEP_NAMES = [
  'Entrance',
  'Blessings',
  'The Couple',
  'Our Story',
  'Ceremonies',
  'The Venue',
  'Countdown',
  'Save the Date',
];

function shuffleSecondaryPhotos(): CouplePhoto[] {
  const rest = weddingPhotos.slice(1);
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }
  return [weddingPhotos[0], ...rest];
}

export function WeddingApp() {
  const { step, go, handleSwiperInit, handleSlideChange } = useStepNavigation(
    STEP_NAMES.length
  );
  const countdown = useCountdown(wedding.baraatTargetISO);
  const audio = useAudio(wedding.music);

  // Keep cover photo deterministic to prevent post-hydration image flash; randomize slides 2–8 per session
  const [sectionPhotos, setSectionPhotos] = useState<CouplePhoto[]>(weddingPhotos);
  const [blessingsCount, setBlessingsCount] = useState(0);
  const [toast, setToast] = useState('');
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setSectionPhotos(shuffleSecondaryPhotos());
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (msg: string) => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast(msg);
    toastTimerRef.current = window.setTimeout(() => setToast(''), 2600);
  };

  const launchConfetti = () => {
    confetti({
      particleCount: 85,
      spread: 80,
      origin: { y: 0.76 },
      colors: ['#f6e19b', '#c89b3c', '#d97a8e', '#fff6da'],
    });
    if (navigator.vibrate) navigator.vibrate(18);
  };

  const handleUnlock = () => {
    audio.startIfIdle();
    launchConfetti();
    go(1);
  };

  const handleCelebrate = () => {
    audio.startIfIdle();
    launchConfetti();
    setBlessingsCount((c) => c + 1);
    showToast('Your warm blessings have been received ✨');
  };

  return (
    <main className="app-shell">
      <div className="app-frame">
        <GoldenAmbience />

        <TopHud
          stepNames={STEP_NAMES}
          activeStep={step}
          onSelectStep={(idx) => {
            audio.startIfIdle();
            go(idx);
          }}
          audioPlaying={audio.playing}
          audioTitle={wedding.musicTitle}
          onToggleAudio={audio.toggle}
        />

        <Swiper
          className="app-swiper"
          modules={[EffectCreative]}
          effect="creative"
          creativeEffect={{
            prev: {
              shadow: true,
              translate: ['-28%', 0, -140],
              opacity: 0.35,
              scale: 0.92,
            },
            next: {
              translate: ['100%', 0, 0],
              opacity: 1,
            },
          }}
          speed={520}
          grabCursor
          touchRatio={1.1}
          resistanceRatio={0.65}
          threshold={8}
          onSwiper={handleSwiperInit}
          onSlideChange={(swiper) => {
            handleSlideChange(swiper);
            audio.startIfIdle();
          }}
        >
          <SwiperSlide>
            <CoverSlide
              photo={sectionPhotos[0]}
              onUnlock={handleUnlock}
              isActive={step === 0}
            />
          </SwiperSlide>

          <SwiperSlide>
            <BlessingsSlide photo={sectionPhotos[1]} isActive={step === 1} />
          </SwiperSlide>

          <SwiperSlide>
            <CoupleSlide
              groomPhoto={sectionPhotos[2]}
              bridePhoto={sectionPhotos[3]}
              isActive={step === 2}
            />
          </SwiperSlide>

          <SwiperSlide>
            <StorySlide
              primaryPhoto={sectionPhotos[4]}
              secondaryPhoto={sectionPhotos[6]}
              isActive={step === 3}
            />
          </SwiperSlide>

          <SwiperSlide>
            <CelebrationsSlide bannerPhoto={sectionPhotos[5]} isActive={step === 4} />
          </SwiperSlide>

          <SwiperSlide>
            <VenueSlide isActive={step === 5} />
          </SwiperSlide>

          <SwiperSlide>
            <CountdownSlide
              photo={sectionPhotos[6]}
              countdown={countdown}
              isActive={step === 6}
            />
          </SwiperSlide>

          <SwiperSlide>
            <FinaleSlide
              photo={sectionPhotos[3]}
              onCelebrate={handleCelebrate}
              onRestart={() => go(0)}
              blessingsCount={blessingsCount}
              isActive={step === 7}
            />
          </SwiperSlide>
        </Swiper>

        {toast && (
          <div className="app-toast" role="status" aria-live="polite">
            {toast}
          </div>
        )}
      </div>
    </main>
  );
}
