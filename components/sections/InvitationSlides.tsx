'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  CouplePhoto,
  formatEventTime,
  formatEventVenue,
  getVenueDirectionsUrl,
  getVenueEmbedMapUrl,
  getVenueMapsUrl,
  wedding,
} from '@/data/weddingConfig';
import { downloadIcs, googleCalendarUrl } from '@/lib/calendar';
import { CountdownValues } from '@/hooks/useCountdown';
import { SlideToOpen } from '@/components/ui/SlideToOpen';

interface SlideMotionProps {
  isActive: boolean;
}

const activeTransition = {
  duration: 0.45,
  ease: [0.22, 1, 0.36, 1] as const,
};

export function CoverSlide({
  photo,
  onUnlock,
  isActive,
}: SlideMotionProps & { photo: CouplePhoto; onUnlock: () => void }) {
  return (
    <section className="slide-view cover-slide">
      <div className="cover-bg">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 440px"
          placeholder="blur"
          blurDataURL={photo.blurDataURL}
          style={{ objectFit: 'cover', objectPosition: photo.objectPosition }}
          className="cover-bg__img"
        />
        <div className="cover-bg__scrim" />
      </div>

      <motion.div
        className="cover-content"
        animate={{ scale: isActive ? 1 : 0.97 }}
        transition={activeTransition}
      >
        <div className="crest-wrap">
          <svg className="crest-ring" viewBox="0 0 120 120" aria-hidden="true">
            <circle
              cx="60"
              cy="60"
              r="54"
              fill="none"
              stroke="rgba(244, 214, 138, 0.55)"
              strokeWidth="1"
              strokeDasharray="4 5"
            />
            <circle
              cx="60"
              cy="60"
              r="46"
              fill="rgba(14, 9, 19, 0.55)"
              stroke="rgba(226, 190, 105, 0.85)"
              strokeWidth="1.2"
            />
          </svg>
          <span className="crest-monogram display-serif gold-shimmer">
            A<small>&amp;</small>K
          </span>
        </div>

        <div className="cover-text">
          <p className="eyebrow-gold">{wedding.blessing} · Shubh Vivah</p>
          <h1 className="cover-title display-serif gold-shimmer">
            Ashutosh
            <span className="cover-title__amp">&amp;</span>
            Khushi
          </h1>
          <div className="gold-divider">
            <span />
            <i>✦</i>
            <span />
          </div>
          <p className="cover-meta">
            <strong>{wedding.dateRange}</strong>
            <span>{wedding.city}</span>
          </p>
        </div>

        <div className="cover-footer">
          <SlideToOpen onUnlock={onUnlock} />
        </div>
      </motion.div>
    </section>
  );
}

export function BlessingsSlide({
  photo,
  isActive,
}: SlideMotionProps & { photo: CouplePhoto }) {
  return (
    <section className="slide-view blessings-slide">
      <div className="ambient-backdrop">
        <Image
          src={photo.src}
          alt=""
          fill
          sizes="440px"
          style={{ objectFit: 'cover', objectPosition: photo.objectPosition }}
          className="ambient-backdrop__img"
        />
        <div className="ambient-backdrop__scrim" />
      </div>

      <motion.div
        className="slide-body blessings-body"
        animate={{ scale: isActive ? 1 : 0.985 }}
        transition={activeTransition}
      >
        <div className="arch-portrait">
          <div className="arch-portrait__frame">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 768px) 62vw, 260px"
              placeholder="blur"
              blurDataURL={photo.blurDataURL}
              style={{ objectFit: 'cover', objectPosition: photo.objectPosition }}
            />
            <div className="arch-portrait__vignette" />
            <span className="arch-portrait__badge">✦ {photo.caption}</span>
          </div>
        </div>

        <div className="blessings-head">
          <p className="eyebrow-gold">{wedding.blessing}</p>
          <h2 className="section-heading display-serif gold-shimmer">
            Cordially Invited
          </h2>
          <p className="shloka-text">{wedding.shloka}</p>
        </div>

        <div className="gold-glass verse-card">
          <p className="verse-card__quote">“{wedding.verse}”</p>
          <div className="verse-card__rule" />
          <p className="verse-card__invite">{wedding.invitation}</p>
        </div>
      </motion.div>
    </section>
  );
}

export function CoupleSlide({
  groomPhoto,
  bridePhoto,
  isActive,
}: SlideMotionProps & { groomPhoto: CouplePhoto; bridePhoto: CouplePhoto }) {
  return (
    <section className="slide-view couple-slide">
      <motion.div
        className="slide-body couple-body"
        animate={{ scale: isActive ? 1 : 0.985 }}
        transition={activeTransition}
      >
        <div className="slide-header">
          <p className="eyebrow-gold">Two Families · One Sacred Union</p>
          <h2 className="section-heading display-serif gold-shimmer">
            The Bride &amp; Groom
          </h2>
        </div>

        <div className="couple-grid">
          <article className="gold-glass person-card person-card--groom">
            <div className="person-card__photo">
              <Image
                src={groomPhoto.src}
                alt={groomPhoto.alt}
                fill
                sizes="(max-width: 768px) 46vw, 200px"
                placeholder="blur"
                blurDataURL={groomPhoto.blurDataURL}
                style={{ objectFit: 'cover', objectPosition: groomPhoto.objectPosition }}
              />
              <div className="person-card__fade" />
              <span className="person-tag">Dulha</span>
            </div>
            <div className="person-card__info">
              <h3 className="display-serif gold-shimmer">Ashutosh</h3>
              <p className="person-parents">{wedding.couple.groomParents}</p>
              <p className="person-city">{wedding.couple.groomAddress}</p>
            </div>
          </article>

          <div className="couple-crest" aria-hidden="true">
            <span className="display-serif gold-shimmer">&amp;</span>
          </div>

          <article className="gold-glass person-card person-card--bride">
            <div className="person-card__photo">
              <Image
                src={bridePhoto.src}
                alt={bridePhoto.alt}
                fill
                sizes="(max-width: 768px) 46vw, 200px"
                placeholder="blur"
                blurDataURL={bridePhoto.blurDataURL}
                style={{ objectFit: 'cover', objectPosition: bridePhoto.objectPosition }}
              />
              <div className="person-card__fade" />
              <span className="person-tag">Dulhan</span>
            </div>
            <div className="person-card__info">
              <h3 className="display-serif gold-shimmer">Khushi</h3>
              <p className="person-parents">{wedding.couple.brideParents}</p>
              <p className="person-city">{wedding.couple.brideAddress}</p>
            </div>
          </article>
        </div>

        <div className="gold-glass grandparents-pill">
          <span className="eyebrow-gold">With Loving Blessings Of</span>
          <p>{wedding.couple.groomGrandparents}</p>
        </div>
      </motion.div>
    </section>
  );
}

export function StorySlide({
  primaryPhoto,
  secondaryPhoto,
  isActive,
}: SlideMotionProps & { primaryPhoto: CouplePhoto; secondaryPhoto: CouplePhoto }) {
  const [swapped, setSwapped] = useState(false);
  const front = swapped ? secondaryPhoto : primaryPhoto;
  const back = swapped ? primaryPhoto : secondaryPhoto;

  const chapters = [
    {
      num: '01',
      title: 'Two Blessed Homes',
      text: 'From Mansurabad, Prayagraj to Adampur, Pratapgarh — two families bound in affection.',
    },
    {
      num: '02',
      title: 'A Sacred Promise',
      text: 'Celebrated with garlands, ancestral prayers, and smiles shared beneath glowing lights.',
    },
    {
      num: '03',
      title: 'Forever Begins · Dec 2026',
      text: 'Stepping into a lifetime of togetherness surrounded by everyone we cherish.',
    },
  ];

  return (
    <section className="slide-view story-slide">
      <motion.div
        className="slide-body story-body"
        animate={{ scale: isActive ? 1 : 0.985 }}
        transition={activeTransition}
      >
        <div className="slide-header">
          <p className="eyebrow-gold">Written in the Stars</p>
          <h2 className="section-heading display-serif gold-shimmer">Our Journey</h2>
        </div>

        <div
          className="story-deck"
          onClick={() => setSwapped((v) => !v)}
          role="button"
          tabIndex={0}
          aria-label="Tap photo stack to switch memory"
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setSwapped((v) => !v);
            }
          }}
        >
          <div className="story-card story-card--back">
            <Image
              src={back.src}
              alt={back.alt}
              fill
              sizes="260px"
              placeholder="blur"
              blurDataURL={back.blurDataURL}
              style={{ objectFit: 'cover', objectPosition: back.objectPosition }}
            />
          </div>
          <motion.div
            key={front.id}
            className="story-card story-card--front"
            initial={{ scale: 0.94, rotate: -3 }}
            animate={{ scale: 1, rotate: -1.5 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          >
            <Image
              src={front.src}
              alt={front.alt}
              fill
              sizes="280px"
              placeholder="blur"
              blurDataURL={front.blurDataURL}
              style={{ objectFit: 'cover', objectPosition: front.objectPosition }}
            />
            <div className="story-card__scrim" />
            <span className="story-card__caption">
              ✦ {front.caption} <small>Tap to flip</small>
            </span>
          </motion.div>
        </div>

        <div className="story-timeline">
          {chapters.map((item) => (
            <div className="timeline-item" key={item.num}>
              <span className="timeline-item__node">{item.num}</span>
              <div className="gold-glass timeline-item__card">
                <h3 className="display-serif">{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export function CelebrationsSlide({
  bannerPhoto,
  isActive,
}: SlideMotionProps & { bannerPhoto: CouplePhoto }) {
  return (
    <section className="slide-view events-slide">
      <motion.div
        className="slide-body events-body"
        animate={{ scale: isActive ? 1 : 0.985 }}
        transition={activeTransition}
      >
        <div className="events-hero">
          <Image
            src={bannerPhoto.src}
            alt={bannerPhoto.alt}
            fill
            sizes="(max-width: 768px) 92vw, 400px"
            placeholder="blur"
            blurDataURL={bannerPhoto.blurDataURL}
            style={{ objectFit: 'cover', objectPosition: bannerPhoto.objectPosition }}
          />
          <div className="events-hero__scrim" />
          <div className="events-hero__text">
            <p className="eyebrow-gold">Three Days of Celebration</p>
            <h2 className="section-heading display-serif gold-shimmer">
              Wedding Itinerary
            </h2>
          </div>
        </div>

        <div className="events-stack">
          {wedding.events.map((event, idx) => {
            const formattedDate = new Date(`${event.date}T12:00:00`).toLocaleDateString(
              'en-IN',
              { day: 'numeric', month: 'short', year: 'numeric' }
            );
            const isMain = event.id === 'baraat';
            return (
              <article
                key={event.id}
                className={`gold-glass ceremony-card ${isMain ? 'is-featured' : ''}`}
              >
                <div className="ceremony-card__num display-serif">0{idx + 1}</div>
                <div className="ceremony-card__body">
                  <div className="ceremony-card__meta">
                    <span className="eyebrow-gold">
                      {event.day} · {formattedDate}
                    </span>
                    {isMain && <span className="featured-tag">Main Event</span>}
                  </div>
                  <h3 className="display-serif gold-shimmer">{event.name}</h3>
                  <p className="ceremony-card__time">{formatEventTime(event)}</p>
                  <p className="ceremony-card__venue">{formatEventVenue(event)}</p>
                  <span className="ceremony-card__attire">
                    Attire: {event.dressCode}
                  </span>
                </div>
                <button
                  type="button"
                  className="cal-save-pill"
                  aria-label={`Download ${event.name} calendar event`}
                  onClick={() => downloadIcs([event])}
                >
                  Save
                </button>
              </article>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

export function VenueSlide({ isActive }: SlideMotionProps) {
  return (
    <section className="slide-view venue-slide">
      <motion.div
        className="slide-body venue-body"
        animate={{ scale: isActive ? 1 : 0.985 }}
        transition={activeTransition}
      >
        <div className="slide-header">
          <p className="eyebrow-gold">Find Your Way</p>
          <h2 className="section-heading display-serif gold-shimmer">
            The Royal Venue
          </h2>
        </div>

        <div className="gold-glass venue-showcase">
          <div className="venue-map-box swiper-no-swiping">
            <iframe
              className="venue-map-iframe"
              title="Prem Vatika, Bypass, Samhai, Mansurabad, Prayagraj map"
              src={getVenueEmbedMapUrl()}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <div className="venue-info">
            <span className="eyebrow-gold">Wedding Destination</span>
            <h3 className="display-serif gold-shimmer">{wedding.venue.name}</h3>
            <p className="venue-info__addr">{wedding.venue.address}</p>

            <div className="baraat-note">
              <strong>Baraat Departure</strong>
              <span>{wedding.venue.baraatStart}</span>
            </div>

            <div className="venue-actions">
              <a
                className="gold-pill-btn"
                href={getVenueMapsUrl()}
                target="_blank"
                rel="noreferrer"
              >
                Open Google Maps
              </a>
              <a
                className="gold-outline-btn"
                href={getVenueDirectionsUrl()}
                target="_blank"
                rel="noreferrer"
              >
                Get Directions
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

export function CountdownSlide({
  photo,
  countdown,
  isActive,
}: SlideMotionProps & { photo: CouplePhoto; countdown: CountdownValues }) {
  const units = [
    { label: 'Hours', val: countdown.hours },
    { label: 'Minutes', val: countdown.minutes },
    { label: 'Seconds', val: countdown.seconds },
  ];

  return (
    <section className="slide-view countdown-slide">
      <div className="ambient-backdrop">
        <Image
          src={photo.src}
          alt=""
          fill
          sizes="440px"
          style={{ objectFit: 'cover', objectPosition: photo.objectPosition }}
          className="ambient-backdrop__img"
        />
        <div className="ambient-backdrop__scrim ambient-backdrop__scrim--deep" />
      </div>

      <motion.div
        className="slide-body countdown-body"
        animate={{ scale: isActive ? 1 : 0.985 }}
        transition={activeTransition}
      >
        <div className="slide-header">
          <p className="eyebrow-gold">Until the Baraat Sets Off</p>
          <h2 className="section-heading display-serif gold-shimmer">
            Counting Every Beat
          </h2>
        </div>

        <div className="astrolabe">
          <div className="astrolabe__ring astrolabe__ring--outer" />
          <div className="astrolabe__ring astrolabe__ring--inner" />
          <div className="astrolabe__core gold-glass">
            <span className="astrolabe__lotus">❀</span>
            {countdown.isOver ? (
              <strong className="astrolabe__done display-serif gold-shimmer">
                Shubh
                <br />
                Vivah!
              </strong>
            ) : (
              <>
                <strong className="astrolabe__days display-serif gold-shimmer">
                  {countdown.ready ? countdown.days : '—'}
                </strong>
                <span className="astrolabe__label">Days Remaining</span>
              </>
            )}
          </div>
        </div>

        <div className="countdown-tiles">
          {units.map((u) => (
            <div className="gold-glass countdown-tile" key={u.label}>
              <b className="display-serif gold-shimmer">
                {countdown.ready ? String(u.val).padStart(2, '0') : '00'}
              </b>
              <small>{u.label}</small>
            </div>
          ))}
        </div>

        <div className="gold-glass milestone-strip">
          <span>Dec 4 · 11 AM</span>
          <i>✦</i>
          <span>Dec 5 · 6 PM</span>
          <i>✦</i>
          <span>Dec 6 · 9 AM</span>
        </div>
      </motion.div>
    </section>
  );
}

export function FinaleSlide({
  photo,
  onCelebrate,
  onRestart,
  blessingsCount,
  isActive,
}: SlideMotionProps & {
  photo: CouplePhoto;
  onCelebrate: () => void;
  onRestart: () => void;
  blessingsCount: number;
}) {
  const [sharedMsg, setSharedMsg] = useState('');

  const handleShare = async () => {
    try {
      if (navigator.share) {
        await navigator.share({
          title: wedding.couple.headline,
          text: wedding.invitation,
          url: window.location.href,
        });
        setSharedMsg('Invitation shared!');
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setSharedMsg('Link copied to clipboard');
      }
    } catch {
      // User dismissed share sheet
    }
    window.setTimeout(() => setSharedMsg(''), 2400);
  };

  return (
    <section className="slide-view finale-slide">
      <motion.div
        className="slide-body finale-body"
        animate={{ scale: isActive ? 1 : 0.985 }}
        transition={activeTransition}
      >
        <div className="finale-portrait">
          <div className="finale-portrait__halo" />
          <div className="finale-portrait__circle">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="180px"
              placeholder="blur"
              blurDataURL={photo.blurDataURL}
              style={{ objectFit: 'cover', objectPosition: photo.objectPosition }}
            />
          </div>
          <span className="finale-seal display-serif">A &amp; K</span>
        </div>

        <div className="finale-copy">
          <p className="eyebrow-gold">Save the Date</p>
          <h2 className="finale-title display-serif gold-shimmer">
            Celebrate With Us
          </h2>
          <p className="finale-names">{wedding.couple.headline}</p>
          <p className="finale-date">
            {wedding.dateRange} · {wedding.venue.name}, Prayagraj
          </p>
        </div>

        <div className="finale-actions">
          <button
            type="button"
            className="gold-pill-btn finale-actions__full"
            onClick={() => downloadIcs([...wedding.events])}
          >
            Save All Ceremonies (.ics)
          </button>

          <div className="finale-actions__pair">
            <a
              className="gold-outline-btn"
              href={googleCalendarUrl(wedding.events[1])}
              target="_blank"
              rel="noreferrer"
            >
              Google Calendar
            </a>
            <button
              type="button"
              className="gold-outline-btn"
              onClick={handleShare}
            >
              {sharedMsg || 'Share Invitation'}
            </button>
          </div>

          <button
            type="button"
            className="gold-glass blessing-btn"
            onClick={onCelebrate}
          >
            <span className="blessing-btn__spark">✨</span>
            <span>
              Shower Your Blessings
              {blessingsCount > 0 ? ` (${blessingsCount})` : ''}
            </span>
          </button>
        </div>

        <div className="finale-footer">
          <p className="finale-thanks">{wedding.thankYou}</p>
          <button type="button" className="replay-pill" onClick={onRestart}>
            Return to Entrance
          </button>
        </div>
      </motion.div>
    </section>
  );
}
