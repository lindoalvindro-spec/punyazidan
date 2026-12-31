import React, { useRef, useEffect } from 'react';
import { RotateCcw } from 'lucide-react';
import gsap from 'gsap';
import { SITE_CONFIG } from '../config/site';

function LineArtLotus() {
  return (
    <svg
      viewBox="0 0 220 150"
      width="98"
      height="66"
      aria-hidden="true"
      style={{ filter: 'drop-shadow(0 0 20px rgba(201, 152, 238, 0.28))' }}
    >
      <defs>
        <linearGradient id="lotusStrokeOuter" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f5cfe8" />
          <stop offset="48%" stopColor="#8d8ce6" />
          <stop offset="100%" stopColor="#2d3b8f" />
        </linearGradient>
        <linearGradient id="lotusStrokeMid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fae2ee" />
          <stop offset="52%" stopColor="#a79cf0" />
          <stop offset="100%" stopColor="#564bb0" />
        </linearGradient>
        <linearGradient id="lotusStrokeCenter" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff4de" />
          <stop offset="46%" stopColor="#f5c6a8" />
          <stop offset="100%" stopColor="#c4783e" />
        </linearGradient>
        <radialGradient id="lotusCenterGlow" cx="50%" cy="62%" r="45%">
          <stop offset="0%" stopColor="#ffd786" stopOpacity="0.6" />
          <stop offset="55%" stopColor="#c28cf0" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#070d20" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="110" cy="88" r="56" fill="url(#lotusCenterGlow)" />
      <ellipse cx="110" cy="126" rx="70" ry="6" fill="none" stroke="rgba(167,156,240,0.3)" strokeWidth="0.9" />
      <ellipse cx="110" cy="126" rx="44" ry="4" fill="none" stroke="rgba(250,226,174,0.38)" strokeWidth="0.85" />
      <path d="M110 118 C60 124, 34 112, 24 96 C54 94, 86 106, 110 118 Z" fill="rgba(28,88,100,0.22)" stroke="#4c9da6" strokeWidth="1" />
      <path d="M110 118 C160 124, 186 112, 196 96 C166 94, 134 106, 110 118 Z" fill="rgba(28,88,100,0.22)" stroke="#4c9da6" strokeWidth="1" />
      <path d="M110 116 C64 114, 38 92, 34 68 C62 72, 88 92, 110 116 Z" fill="rgba(116,102,216,0.16)" stroke="url(#lotusStrokeOuter)" strokeWidth="1.2" />
      <path d="M110 116 C156 114, 182 92, 186 68 C158 72, 132 92, 110 116 Z" fill="rgba(116,102,216,0.16)" stroke="url(#lotusStrokeOuter)" strokeWidth="1.2" />
      <path d="M110 116 C78 100, 62 66, 68 38 C88 54, 102 82, 110 116 Z" fill="rgba(214,174,238,0.18)" stroke="url(#lotusStrokeMid)" strokeWidth="1.2" />
      <path d="M110 116 C142 100, 158 66, 152 38 C132 54, 118 82, 110 116 Z" fill="rgba(214,174,238,0.18)" stroke="url(#lotusStrokeMid)" strokeWidth="1.2" />
      <path d="M110 116 C92 86, 92 42, 110 20 C128 42, 128 86, 110 116 Z" fill="rgba(250,214,162,0.22)" stroke="url(#lotusStrokeCenter)" strokeWidth="1.3" />
      <circle cx="110" cy="86" r="4.5" fill="#fae7be" />
    </svg>
  );
}

export default function ClosingScreen({ onRestart }) {
  const cardRef = useRef(null);
  const horizonPhoto = SITE_CONFIG.photos[6]; // memory-5.jpg (cropped above the clouds, ZIDAN 99)

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 26, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: 'power3.out' }
    );
  }, []);

  return (
    <div className="stage stage--scroll" style={{ paddingTop: 42, paddingBottom: 32 }}>
      <div
        ref={cardRef}
        className="glass"
        style={{
          width: '100%',
          maxWidth: 368,
          padding: '16px 16px 18px',
          textAlign: 'center',
          opacity: 0,
        }}
      >
        <div className="anim-float" style={{ marginBottom: 0, display: 'flex', justifyContent: 'center' }}>
          <LineArtLotus />
        </div>

        <p
          className="text-serif-italic"
          style={{
            fontSize: '0.84rem',
            color: 'var(--gold-main)',
            marginBottom: 1,
          }}
        >
          Stepping into {SITE_CONFIG.year} under the midnight sky
        </p>

        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.8rem',
            fontWeight: 500,
            color: 'var(--moon-pure)',
            marginBottom: 10,
          }}
        >
          Above the Clouds
        </h2>

        {/* Panoramic Keepsake Window (memory-5.jpg cropped cleanly) */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            aspectRatio: '16 / 10',
            borderRadius: 16,
            overflow: 'hidden',
            border: '1px solid rgba(227, 194, 132, 0.3)',
            marginBottom: 12,
            boxShadow: '0 12px 28px rgba(0, 0, 0, 0.48)',
          }}
        >
          <img
            src={horizonPhoto.src}
            alt={horizonPhoto.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 82%',
              display: 'block',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, transparent 58%, rgba(5, 9, 24, 0.72) 100%)',
              pointerEvents: 'none',
            }}
          />
          <span
            style={{
              position: 'absolute',
              bottom: 8,
              right: 10,
              fontSize: '0.58rem',
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: 'var(--gold-bright)',
            }}
          >
            {SITE_CONFIG.previousYear} → {SITE_CONFIG.year}
          </span>
        </div>

        {/* Flower Meaning / New Year Reflection Card */}
        <div
          style={{
            padding: '10px 12px',
            borderRadius: 14,
            background: 'rgba(227, 194, 132, 0.06)',
            border: '1px solid rgba(227, 194, 132, 0.24)',
            marginBottom: 10,
          }}
        >
          <div
            style={{
              fontSize: '0.56rem',
              letterSpacing: '0.18em',
              textTransform: 'uppercase',
              color: 'var(--gold-main)',
              marginBottom: 3,
            }}
          >
            New Chapter · {SITE_CONFIG.year}
          </div>
          <p
            className="text-serif-italic"
            style={{ fontSize: '0.92rem', color: 'var(--gold-bright)', lineHeight: 1.42 }}
          >
            “Like the Midnight Lotus rising calmly out of dark water, may {SITE_CONFIG.year} be the year everything you quietly hoped for starts to bloom in its own perfect time.”
          </p>
        </div>

        <p
          style={{
            fontSize: '0.76rem',
            lineHeight: 1.56,
            color: 'var(--moon-soft)',
            marginBottom: 10,
          }}
        >
          Terima kasih sudah menjadi bagian terbaik dari 2026. Happy New Year {SITE_CONFIG.year}, {SITE_CONFIG.recipientName}. Let&apos;s keep growing, keep smiling, and climb higher together.
        </p>

        <div className="gold-divider" style={{ marginBottom: 8 }} />

        <p
          style={{
            fontFamily: 'var(--font-script)',
            fontSize: '1.18rem',
            color: 'var(--gold-bright)',
            marginBottom: 12,
          }}
        >
          — Under the same midnight sky
        </p>

        <button className="btn-ghost" onClick={onRestart} style={{ width: '100%', padding: '9px 18px' }}>
          <RotateCcw size={13} /> Replay from Start
        </button>
      </div>
    </div>
  );
}
