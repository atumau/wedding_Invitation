'use client';

interface SlideToOpenProps {
  onUnlock: () => void;
}

export function SlideToOpen({ onUnlock }: SlideToOpenProps) {
  return (
    <div className="slide-open-wrap">
      <button
        type="button"
        className="slide-cue-pill"
        onClick={onUnlock}
        aria-label="Swipe left or tap to begin the wedding invitation"
      >
        <span className="slide-cue-pill__glow" aria-hidden="true" />
        <span className="slide-cue-pill__crest" aria-hidden="true">
          ✦
        </span>
        <span className="slide-cue-pill__label">Swipe Left to Begin</span>
        <span className="slide-cue-pill__wave" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </button>
      <p className="slide-cue-note">
        Pure gesture experience · Slide across any screen
      </p>
    </div>
  );
}
