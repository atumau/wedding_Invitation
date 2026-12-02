'use client';

interface TopHudProps {
  stepNames: string[];
  activeStep: number;
  onSelectStep: (index: number) => void;
  audioPlaying: boolean;
  audioTitle: string;
  onToggleAudio: () => void;
}

export function TopHud({
  stepNames,
  activeStep,
  onSelectStep,
  audioPlaying,
  audioTitle,
  onToggleAudio,
}: TopHudProps) {
  return (
    <header className="top-hud">
      <div
        className="story-bars"
        role="tablist"
        aria-label="Invitation sections"
      >
        {stepNames.map((name, idx) => {
          const isActive = idx === activeStep;
          const isDone = idx < activeStep;
          return (
            <button
              key={name}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Jump to ${name}`}
              onClick={() => onSelectStep(idx)}
              className={`story-bar ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}`}
            >
              <span className="story-bar__fill" />
            </button>
          );
        })}
      </div>

      <div className="top-hud__row">
        <div className="step-badge">
          <span className="step-badge__num">
            {String(activeStep + 1).padStart(2, '0')} / {String(stepNames.length).padStart(2, '0')}
          </span>
          <span className="step-badge__dot" aria-hidden="true" />
          <span className="step-badge__name">{stepNames[activeStep]}</span>
        </div>

        <button
          type="button"
          data-audio-toggle="true"
          className={`music-pill ${audioPlaying ? 'is-playing' : ''}`}
          onClick={onToggleAudio}
          aria-label={audioPlaying ? `Pause ${audioTitle}` : `Play ${audioTitle}`}
        >
          <span className="music-eq" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="music-pill__label">
            {audioPlaying ? audioTitle : 'Tap for Music'}
          </span>
        </button>
      </div>
    </header>
  );
}
