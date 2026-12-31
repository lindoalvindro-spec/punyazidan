import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import gsap from 'gsap';
import { playLotusShimmer, playHeartDive } from '../utils/soundFx';

function LotusFallbackSvg() {
  return (
    <svg viewBox="0 0 240 200" width="220" height="184" aria-hidden="true">
      <defs>
        <radialGradient id="lotusCore" cx="50%" cy="60%" r="45%">
          <stop offset="0%" stopColor="#fae7be" stopOpacity="0.95" />
          <stop offset="65%" stopColor="#9cb6eb" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#070d20" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="120" cy="112" r="78" fill="url(#lotusCore)" />
      {[-58, -32, 0, 32, 58].map((rot, idx) => (
        <ellipse
          key={idx}
          cx="120"
          cy="102"
          rx={idx === 2 ? 22 : 20}
          ry="52"
          fill="rgba(244, 247, 255, 0.85)"
          stroke="rgba(156, 182, 235, 0.6)"
          strokeWidth="1"
          transform={`rotate(${rot} 120 142)`}
        />
      ))}
      <circle cx="120" cy="128" r="14" fill="#e3c284" />
    </svg>
  );
}

export default function MidnightLotusScreen({ onNext }) {
  const canvasWrapRef = useRef(null);
  const controllerRef = useRef(null);
  const captionRef = useRef(null);
  const nextWrapRef = useRef(null);
  const diveVeilRef = useRef(null);
  const [bloomDone, setBloomDone] = useState(false);
  const [webglError, setWebglError] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    let active = true;

    // Gentle delayed entrance timed to the golden heart awakening
    gsap.fromTo(
      captionRef.current,
      { opacity: 0, y: 10 },
      { opacity: 0.92, y: 0, duration: 1.6, delay: 4.6, ease: 'power2.out' }
    );
    gsap.fromTo(
      nextWrapRef.current,
      { opacity: 0, y: 12 },
      { opacity: 0.72, y: 0, duration: 1.1, delay: 2.6, ease: 'power2.out' }
    );

    import('../three/createMidnightLotus.js')
      .then(({ createMidnightLotus }) => {
        if (!active || !canvasWrapRef.current) return;
        try {
          controllerRef.current = createMidnightLotus(canvasWrapRef.current, {
            onBloomComplete: () => {
              if (!active) return;
              setBloomDone(true);
              gsap.to(nextWrapRef.current, {
                opacity: 1,
                scale: 1,
                duration: 0.9,
                ease: 'power2.out',
              });
            },
          });
        } catch {
          if (active) setWebglError(true);
        }
      })
      .catch(() => {
        if (active) setWebglError(true);
      });

    return () => {
      active = false;
      if (controllerRef.current) {
        controllerRef.current.dispose();
        controllerRef.current = null;
      }
    };
  }, []);

  const handleReplay = () => {
    setBloomDone(false);
    if (controllerRef.current) {
      controllerRef.current.restart();
    }
    if (captionRef.current) {
      gsap.fromTo(
        captionRef.current,
        { opacity: 0, y: 8 },
        { opacity: 0.92, y: 0, duration: 1.4, delay: 4.2, ease: 'power2.out', overwrite: true }
      );
    }
  };

  const handleNext = () => {
    if (exiting) return;
    setExiting(true);
    playHeartDive();

    if (captionRef.current) {
      gsap.to(captionRef.current, { opacity: 0, y: 8, duration: 0.35, ease: 'power2.in' });
    }
    if (nextWrapRef.current) {
      gsap.to(nextWrapRef.current, { opacity: 0, scale: 0.94, duration: 0.25, ease: 'power2.in' });
    }

    if (diveVeilRef.current) {
      gsap.to(diveVeilRef.current, {
        opacity: 1,
        duration: 0.72,
        delay: 0.14,
        ease: 'power2.in',
      });
    }

    if (controllerRef.current && controllerRef.current.diveIntoHeart) {
      controllerRef.current.diveIntoHeart(() => onNext());
    } else {
      setTimeout(onNext, 650);
    }
  };

  return (
    <div
      className="stage stage--fullbleed"
      style={{
        position: 'relative',
        overflow: 'hidden',
        padding: '0 0 max(30px, env(safe-area-inset-bottom))',
      }}
    >
      {/* Full-stage silent 3D canvas */}
      <div
        ref={canvasWrapRef}
        onPointerDown={() => {
          if (!exiting) playLotusShimmer();
        }}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          touchAction: 'manipulation',
          cursor: 'pointer',
        }}
        aria-label="Animasi bunga Midnight Lotus mekar perlahan"
      >
        {webglError && <LotusFallbackSvg />}
      </div>

      {/* Golden heart-dive transition veil */}
      <div
        ref={diveVeilRef}
        style={{
          position: 'absolute',
          inset: 0,
          zIndex: 20,
          opacity: 0,
          pointerEvents: 'none',
          background:
            'radial-gradient(circle at 50% 48%, rgba(255, 240, 198, 0.96) 0%, rgba(232, 186, 128, 0.78) 38%, rgba(112, 92, 178, 0.85) 75%, #060a1c 100%)',
        }}
      />

      {/* Subtle top spacer + tiny replay trigger */}
      <div
        style={{
          position: 'relative',
          zIndex: 4,
          width: '100%',
          display: 'flex',
          justifyContent: 'flex-end',
          padding: 'max(18px, env(safe-area-inset-top)) 20px 0',
        }}
      >
        <button
          onClick={handleReplay}
          aria-label="Putar ulang animasi mekar"
          title="Mekarkan ulang"
          style={{
            width: 34,
            height: 34,
            borderRadius: '50%',
            border: '1px solid rgba(207, 217, 242, 0.18)',
            background: 'rgba(11, 18, 42, 0.45)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            color: 'rgba(207, 217, 242, 0.72)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.25s ease',
          }}
        >
          <RotateCcw size={13} />
        </button>
      </div>

      {/* Quiet caption + understated small Next button with soft bottom night scrim */}
      <div
        style={{
          position: 'relative',
          zIndex: 4,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
          padding: '46px 24px 36px',
          background:
            'linear-gradient(0deg, rgba(4, 7, 19, 0.94) 0%, rgba(4, 7, 19, 0.62) 55%, transparent 100%)',
          pointerEvents: 'none',
        }}
      >
        <p
          ref={captionRef}
          className="text-serif-italic"
          style={{
            opacity: 0,
            fontSize: '1.08rem',
            color: 'var(--moon-soft)',
            textAlign: 'center',
            letterSpacing: '0.02em',
            textShadow: '0 2px 18px rgba(4, 7, 19, 0.9)',
          }}
        >
          For you, blooming into a brand new 2027.
        </p>

        <div ref={nextWrapRef} style={{ opacity: 0, pointerEvents: 'auto' }}>
          <button
            onClick={handleNext}
            disabled={exiting}
            className="btn-ghost"
            style={{
              padding: '8px 18px',
              fontSize: '0.75rem',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              borderColor: bloomDone
                ? 'rgba(227, 194, 132, 0.55)'
                : 'rgba(207, 217, 242, 0.22)',
              color: bloomDone ? 'var(--gold-bright)' : 'var(--moon-soft)',
              background: 'rgba(11, 18, 42, 0.52)',
            }}
          >
            Next <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}
