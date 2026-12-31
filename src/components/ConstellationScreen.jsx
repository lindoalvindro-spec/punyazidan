import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, ArrowRight, Check } from 'lucide-react';
import gsap from 'gsap';
import confetti from 'canvas-confetti';
import { playStarChime, playSparkleChord } from '../utils/soundFx';

const STARS = [
  { id: 0, x: 46, y: 108, word: 'Warm' },
  { id: 1, x: 96, y: 54, word: 'Strong' },
  { id: 2, x: 160, y: 34, word: 'Kind' },
  { id: 3, x: 224, y: 56, word: 'Steady' },
  { id: 4, x: 274, y: 110, word: 'Rare' },
];

export default function ConstellationScreen({ onComplete }) {
  const [litOrder, setLitOrder] = useState([]);
  const [solved, setSolved] = useState(false);
  const cardRef = useRef(null);
  const numeralRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, y: 28, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.85, ease: 'power3.out' }
    );
  }, []);

  const tapStar = (id) => {
    if (solved || litOrder.includes(id)) return;
    const next = [...litOrder, id];
    setLitOrder(next);
    playStarChime(next.length - 1);

    const starEl = document.getElementById(`c-star-dot-${id}`);
    if (starEl) {
      gsap.fromTo(
        starEl,
        { attr: { r: 4.8 } },
        { attr: { r: 9.2 }, duration: 0.24, yoyo: true, repeat: 1, ease: 'power2.out' }
      );
    }

    // Animate newly drawn golden line segment using strokeDashoffset
    if (next.length >= 2) {
      requestAnimationFrame(() => {
        const line = document.getElementById(`c-line-${next.length - 1}`);
        if (line && line.getTotalLength) {
          const len = line.getTotalLength();
          gsap.fromTo(
            line,
            { strokeDasharray: len, strokeDashoffset: len },
            { strokeDashoffset: 0, duration: 0.45, ease: 'power2.out' }
          );
        }
      });
    }

    if (numeralRef.current) {
      const progress = next.length / STARS.length;
      gsap.to(numeralRef.current, {
        opacity: 0.08 + progress * 0.92,
        duration: 0.55,
        ease: 'power2.out',
      });
    }

    if (next.length === STARS.length) {
      setTimeout(() => {
        setSolved(true);
        playSparkleChord();
        confetti({
          particleCount: 95,
          spread: 75,
          origin: { y: 0.55 },
          colors: ['#fae7be', '#e3c284', '#f4f7ff', '#c9b3f8', '#f2c4e2'],
          gravity: 0.72,
          scalar: 0.85,
        });
      }, 300);
    }
  };

  const revealAll = () => {
    if (solved) return;
    setLitOrder([0, 1, 2, 3, 4]);
    playSparkleChord();
    if (numeralRef.current) {
      gsap.to(numeralRef.current, { opacity: 1, duration: 0.6 });
    }
    setTimeout(() => setSolved(true), 320);
  };

  const progress = litOrder.length;

  return (
    <div className="stage">
      <div
        ref={cardRef}
        className="glass"
        style={{
          width: '100%',
          maxWidth: 374,
          padding: '24px 18px 20px',
          opacity: 0,
          textAlign: 'center',
        }}
      >
        <div className="chip" style={{ marginBottom: 10 }}>
          <Sparkles size={11} /> Interlude
        </div>

        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.95rem',
            fontWeight: 500,
            color: 'var(--moon-pure)',
            lineHeight: 1.1,
            marginBottom: 6,
          }}
        >
          Connect the Stars
        </h2>

        <p
          style={{
            fontSize: '0.79rem',
            color: 'var(--moon-muted)',
            lineHeight: 1.5,
            marginBottom: 14,
          }}
        >
          {solved
            ? 'Your little constellation is glowing above 2027.'
            : 'Ketuk titik-titik cahaya to light up the year 2027'}
        </p>

        {/* Interactive Constellation Canvas */}
        <div
          style={{
            position: 'relative',
            borderRadius: 20,
            border: '1px solid rgba(207, 217, 242, 0.14)',
            background:
              'radial-gradient(circle at 50% 42%, rgba(45, 66, 126, 0.36) 0%, rgba(5, 9, 24, 0.85) 75%)',
            padding: '6px 6px 12px',
            marginBottom: 16,
            overflow: 'hidden',
          }}
        >
          {/* Ambient numeral 18 illuminated as stars connect */}
          <div
            ref={numeralRef}
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              paddingTop: 32,
              pointerEvents: 'none',
              opacity: 0.08,
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '3.6rem',
                fontWeight: 500,
                letterSpacing: '0.06em',
                color: 'var(--gold-bright)',
                textShadow: solved
                  ? '0 0 28px rgba(227, 194, 132, 0.72), 0 0 60px rgba(156, 182, 235, 0.38)'
                  : '0 0 18px rgba(227, 194, 132, 0.35)',
                lineHeight: 1,
                transition: 'text-shadow 0.6s ease',
              }}
            >
              2027
            </span>
          </div>

          <svg
            viewBox="0 0 320 188"
            style={{ width: '100%', height: 'auto', display: 'block', position: 'relative', zIndex: 2 }}
          >
            {/* Faint dashed guide arc */}
            <path
              d="M 46 108 L 96 54 L 160 34 L 224 56 L 274 110"
              fill="none"
              stroke="rgba(207, 217, 242, 0.16)"
              strokeWidth="1"
              strokeDasharray="4 6"
            />

            {/* Active golden connecting lines following user tap order */}
            {litOrder.slice(1).map((id, idx) => {
              const prev = STARS[litOrder[idx]];
              const curr = STARS[id];
              return (
                <line
                  key={`${prev.id}-${curr.id}`}
                  id={`c-line-${idx + 1}`}
                  x1={prev.x}
                  y1={prev.y}
                  x2={curr.x}
                  y2={curr.y}
                  stroke="rgba(243, 217, 164, 0.92)"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  style={{ filter: 'drop-shadow(0 0 6px rgba(227,194,132,0.85))' }}
                />
              );
            })}

            {/* Final closing soft shimmer lines + shooting star streak when solved */}
            {solved && (
              <>
                <path
                  d="M 46 108 L 96 54 L 160 34 L 224 56 L 274 110"
                  fill="none"
                  stroke="rgba(250, 231, 190, 0.65)"
                  strokeWidth="1.2"
                  style={{ filter: 'drop-shadow(0 0 10px rgba(250,231,190,0.85))' }}
                />
                <line x1="20" y1="22" x2="88" y2="54" stroke="url(#shootGrad)" strokeWidth="1.5" strokeLinecap="round">
                  <animate attributeName="x1" values="-40;320" dur="1.1s" fill="freeze" />
                  <animate attributeName="x2" values="10;370" dur="1.1s" fill="freeze" />
                  <animate attributeName="y1" values="10;96" dur="1.1s" fill="freeze" />
                  <animate attributeName="y2" values="24;110" dur="1.1s" fill="freeze" />
                  <animate attributeName="opacity" values="0;1;1;0" dur="1.1s" fill="freeze" />
                </line>
                <defs>
                  <linearGradient id="shootGrad" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="rgba(255,255,255,0)" />
                    <stop offset="100%" stopColor="#fae7be" />
                  </linearGradient>
                </defs>
              </>
            )}

            {/* Star nodes — zero CSS transform drift, accessible as buttons */}
            {STARS.map((s) => {
              const isLit = litOrder.includes(s.id);
              return (
                <g
                  key={s.id}
                  id={`c-star-${s.id}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`Nyalakan bintang ${s.word}`}
                  onClick={() => tapStar(s.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      tapStar(s.id);
                    }
                  }}
                  style={{ cursor: solved ? 'default' : 'pointer', outline: 'none' }}
                >
                  {/* Generous invisible hit area for mobile taps */}
                  <circle cx={s.x} cy={s.y} r="24" fill="transparent" />

                  {/* Pulse ring using SVG animate (exact center at cx,cy — never drifts!) */}
                  {!isLit && (
                    <circle
                      cx={s.x}
                      cy={s.y}
                      r="11"
                      fill="none"
                      stroke="rgba(207, 217, 242, 0.38)"
                      strokeWidth="1"
                    >
                      <animate attributeName="r" values="9;16;9" dur="2.4s" repeatCount="indefinite" />
                      <animate attributeName="opacity" values="0.65;0.15;0.65" dur="2.4s" repeatCount="indefinite" />
                    </circle>
                  )}

                  {/* Outer glow when lit */}
                  {isLit && (
                    <circle
                      cx={s.x}
                      cy={s.y}
                      r="16"
                      fill="rgba(227, 194, 132, 0.24)"
                    />
                  )}

                  {/* Core star circle */}
                  <circle
                    id={`c-star-dot-${s.id}`}
                    cx={s.x}
                    cy={s.y}
                    r={isLit ? 6.2 : 4.8}
                    fill={isLit ? '#fae7be' : '#cfd9f2'}
                    style={{
                      filter: isLit
                        ? 'drop-shadow(0 0 10px rgba(250, 231, 190, 1))'
                        : 'drop-shadow(0 0 4px rgba(207, 217, 242, 0.6))',
                    }}
                  />
                </g>
              );
            })}
          </svg>

          {/* Word chips fit cleanly on 1 single line */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: 4,
              marginTop: 4,
              flexWrap: 'nowrap',
            }}
          >
            {STARS.map((s) => {
              const isLit = litOrder.includes(s.id);
              return (
                <span
                  key={s.id}
                  style={{
                    fontSize: '0.57rem',
                    letterSpacing: '0.05em',
                    textTransform: 'uppercase',
                    padding: '4px 6px',
                    borderRadius: 999,
                    whiteSpace: 'nowrap',
                    border: isLit
                      ? '1px solid rgba(227, 194, 132, 0.5)'
                      : '1px solid rgba(207, 217, 242, 0.12)',
                    background: isLit
                      ? 'rgba(227, 194, 132, 0.14)'
                      : 'rgba(255, 255, 255, 0.03)',
                    color: isLit ? 'var(--gold-bright)' : 'rgba(146, 164, 207, 0.4)',
                    transition: 'all 0.35s ease',
                  }}
                >
                  {isLit ? s.word : '· ·'}
                </span>
              );
            })}
          </div>
        </div>

        {/* Bottom action */}
        {solved ? (
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: '0.75rem',
                color: 'var(--gold-bright)',
                marginBottom: 12,
                fontWeight: 500,
              }}
            >
              <Check size={14} /> Your 2027 constellation is lit.
            </div>
            <button className="btn-primary" onClick={onComplete} style={{ width: '100%' }}>
              Open the Letter <ArrowRight size={15} />
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
            <span style={{ fontSize: '0.7rem', color: 'var(--moon-muted)', letterSpacing: '0.08em' }}>
              {progress} / {STARS.length} stars connected
            </span>
            <button className="btn-ghost" onClick={revealAll} style={{ width: '100%' }}>
              Light Up All Stars
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
