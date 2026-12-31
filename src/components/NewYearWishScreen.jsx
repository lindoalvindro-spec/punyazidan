import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import confetti from 'canvas-confetti';
import { SITE_CONFIG } from '../config/site';
import { playSparkleChord } from '../utils/soundFx';

export default function NewYearWishScreen({ onNext }) {
  const [released, setReleased] = useState(false);
  const [releasing, setReleasing] = useState(false);
  const cardRef = useRef(null);
  const lanternRef = useRef(null);
  const haloRef = useRef(null);
  const yearRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 28, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.82, ease: 'power3.out' }
      );
      gsap.to(lanternRef.current, {
        y: -8,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to(haloRef.current, {
        scale: 1.18,
        opacity: 0.85,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, cardRef);
    return () => ctx.revert();
  }, []);

  const launchFireworks = () => {
    const colors = ['#fae7be', '#e3c284', '#f4f7ff', '#9cb6eb', '#e8c4ea'];
    confetti({
      particleCount: 90,
      spread: 85,
      origin: { x: 0.35, y: 0.45 },
      colors,
      gravity: 0.72,
      scalar: 0.85,
    });
    setTimeout(() => {
      confetti({
        particleCount: 90,
        spread: 85,
        origin: { x: 0.65, y: 0.42 },
        colors,
        gravity: 0.72,
        scalar: 0.85,
      });
    }, 240);
    setTimeout(() => {
      confetti({
        particleCount: 70,
        spread: 110,
        origin: { x: 0.5, y: 0.52 },
        colors,
        gravity: 0.62,
        scalar: 0.9,
      });
    }, 520);
  };

  const releaseWish = () => {
    if (released || releasing) return;
    setReleasing(true);

    const tl = gsap.timeline();
    tl.to(lanternRef.current, {
      y: -36,
      scale: 1.08,
      duration: 0.55,
      ease: 'power2.out',
    });
    tl.to(
      yearRef.current,
      {
        opacity: 0,
        scale: 0.85,
        duration: 0.25,
        onComplete: () => {
          setReleased(true);
          playSparkleChord();
          launchFireworks();
        },
      },
      '-=0.18'
    );
    tl.fromTo(
      yearRef.current,
      { opacity: 0, scale: 1.2 },
      { opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.6)' }
    );
    tl.to(lanternRef.current, {
      y: -6,
      scale: 1,
      duration: 0.65,
      ease: 'power2.inOut',
    });
  };

  return (
    <div className="stage" style={{ position: 'relative' }}>
      {/* Warm midnight lantern glow overlay */}
      <div
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          zIndex: 0,
          background: released
            ? 'radial-gradient(circle at 50% 42%, rgba(250, 224, 158, 0.22) 0%, rgba(156, 182, 235, 0.1) 46%, transparent 72%)'
            : 'radial-gradient(circle at 50% 44%, rgba(255, 198, 102, 0.14) 0%, rgba(2, 4, 12, 0.52) 60%, rgba(2, 4, 10, 0.72) 100%)',
          transition: 'all 1s ease',
        }}
      />

      <div
        ref={cardRef}
        className="glass"
        style={{
          width: '100%',
          maxWidth: 368,
          padding: '30px 22px 24px',
          textAlign: 'center',
          opacity: 0,
          position: 'relative',
          zIndex: 2,
        }}
      >
        <div className="chip" style={{ marginBottom: 14 }}>
          <Sparkles size={11} /> Midnight Wish
        </div>

        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2.1rem',
            fontWeight: 500,
            color: 'var(--moon-pure)',
            lineHeight: 1.1,
            marginBottom: 8,
          }}
        >
          {released ? 'Welcome to 2027' : 'Lepaskan Satu Harapan'}
        </h2>

        <p
          style={{
            fontSize: '0.8rem',
            color: released ? 'var(--gold-bright)' : 'var(--moon-soft)',
            lineHeight: 1.55,
            marginBottom: 24,
            minHeight: 40,
            transition: 'color 0.5s ease',
          }}
        >
          {released
            ? `Cheers to a brighter year ahead, ${SITE_CONFIG.shortName}. May all your quiet prayers find their way.`
            : 'Close your eyes for a second, think of one wish for 2027, then tap the sky lantern.'}
        </p>

        {/* Glowing Midnight Sky Lantern */}
        <div
          onClick={releaseWish}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              releaseWish();
            }
          }}
          aria-label="Lepaskan lentera tahun baru 2027"
          style={{
            position: 'relative',
            width: 220,
            height: 226,
            margin: '0 auto 22px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: released ? 'default' : 'pointer',
          }}
        >
          {/* Ambient golden halo */}
          <div
            ref={haloRef}
            style={{
              position: 'absolute',
              width: 196,
              height: 196,
              borderRadius: '50%',
              background: released
                ? 'radial-gradient(circle, rgba(255, 226, 152, 0.42) 0%, rgba(196, 154, 240, 0.16) 45%, transparent 74%)'
                : 'radial-gradient(circle, rgba(255, 200, 110, 0.34) 0%, rgba(255, 146, 56, 0.1) 46%, transparent 72%)',
              filter: 'blur(6px)',
              pointerEvents: 'none',
            }}
          />

          {/* Orbiting tiny sparks */}
          <span className="anim-spark" style={{ position: 'absolute', top: 22, left: 32, color: '#fae7be', fontSize: '0.8rem' }}>✦</span>
          <span className="anim-spark" style={{ position: 'absolute', top: 44, right: 26, color: '#cfd9f2', fontSize: '0.68rem', animationDelay: '0.8s' }}>✦</span>
          <span className="anim-spark" style={{ position: 'absolute', bottom: 48, left: 26, color: '#e3c284', fontSize: '0.65rem', animationDelay: '1.5s' }}>✦</span>
          <span className="anim-spark" style={{ position: 'absolute', bottom: 38, right: 34, color: '#fae7be', fontSize: '0.78rem', animationDelay: '0.4s' }}>✦</span>

          {/* Lantern SVG & Year Numeral */}
          <div
            ref={lanternRef}
            style={{
              position: 'relative',
              width: 138,
              height: 184,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Top rim */}
            <div
              style={{
                width: 68,
                height: 8,
                borderRadius: '99px 99px 4px 4px',
                background: 'linear-gradient(90deg, #b5893f, #fae7be, #b5893f)',
                opacity: 0.9,
              }}
            />
            {/* Glowing paper lantern body */}
            <div
              style={{
                width: 132,
                height: 148,
                borderRadius: '44% 44% 34% 34% / 36% 36% 52% 52%',
                background: released
                  ? 'radial-gradient(circle at 50% 62%, #fff9e6 0%, #f8d486 38%, #c99247 78%, #6d4323 100%)'
                  : 'radial-gradient(circle at 50% 70%, #fff4cf 0%, #f2b75e 40%, #9b5928 82%, #2b1d28 100%)',
                border: '1px solid rgba(255, 240, 200, 0.62)',
                boxShadow: released
                  ? '0 0 42px rgba(250, 214, 134, 0.65), inset 0 -18px 28px rgba(255, 246, 214, 0.55)'
                  : '0 0 28px rgba(235, 168, 72, 0.42), inset 0 -16px 24px rgba(255, 212, 130, 0.35)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              {/* Subtle vertical bamboo ribs */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderLeft: '1px solid rgba(90, 50, 20, 0.14)',
                  borderRight: '1px solid rgba(90, 50, 20, 0.14)',
                  width: '54%',
                  margin: '0 auto',
                  borderRadius: '48%',
                  pointerEvents: 'none',
                }}
              />

              <div ref={yearRef} style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
                <div
                  style={{
                    fontSize: '0.54rem',
                    letterSpacing: '0.2em',
                    textTransform: 'uppercase',
                    color: '#3b2210',
                    fontWeight: 700,
                    marginBottom: 2,
                    opacity: 0.78,
                  }}
                >
                  {released ? 'HAPPY NEW YEAR' : 'CLOSING'}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '2.55rem',
                    fontWeight: 700,
                    lineHeight: 0.92,
                    color: '#221308',
                    textShadow: '0 1px 8px rgba(255, 244, 210, 0.6)',
                  }}
                >
                  {released ? SITE_CONFIG.year : SITE_CONFIG.previousYear}
                </div>
              </div>
            </div>
            {/* Bottom warm flame base */}
            <div
              style={{
                width: 48,
                height: 7,
                borderRadius: '0 0 99px 99px',
                background: 'linear-gradient(90deg, #91662b, #e3c284, #91662b)',
                boxShadow: '0 6px 14px rgba(255, 198, 92, 0.65)',
              }}
            />
          </div>
        </div>

        {released && (
          <div className="chip" style={{ marginBottom: 16 }}>
            2026 → 2027 · Wish Released
          </div>
        )}

        {!released ? (
          <button className="btn-primary" onClick={releaseWish} style={{ width: '100%' }}>
            <Sparkles size={15} /> Release Sky Lantern
          </button>
        ) : (
          <button className="btn-primary" onClick={onNext} style={{ width: '100%' }}>
            Open 4 Envelopes <ArrowRight size={15} />
          </button>
        )}
      </div>
    </div>
  );
}
