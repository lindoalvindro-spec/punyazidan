import React, { useRef, useEffect } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { SITE_CONFIG } from '../config/site';

export default function SplashScreen({ onStart }) {
  const wrapRef = useRef(null);
  const itemsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        itemsRef.current.filter(Boolean),
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.95,
          stagger: 0.12,
          ease: 'power3.out',
          delay: 0.15,
        }
      );
      gsap.to('.splash-orbit', {
        rotation: 360,
        duration: 48,
        repeat: -1,
        ease: 'none',
      });
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  const handleStart = () => {
    gsap.to(wrapRef.current, {
      opacity: 0,
      y: -14,
      filter: 'blur(6px)',
      duration: 0.45,
      ease: 'power2.in',
      onComplete: onStart,
    });
  };

  return (
    <div ref={wrapRef} className="stage" style={{ paddingTop: 48, paddingBottom: 48, textAlign: 'center' }}>
      {/* Delicate Orbital Emblem + Giant 2027 */}
      <div
        ref={(el) => (itemsRef.current[0] = el)}
        style={{
          position: 'relative',
          width: 224,
          height: 224,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 24,
          opacity: 0,
        }}
      >
        <svg
          className="splash-orbit"
          viewBox="0 0 220 220"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
          aria-hidden="true"
        >
          <circle
            cx="110"
            cy="110"
            r="98"
            fill="none"
            stroke="rgba(227, 194, 132, 0.24)"
            strokeWidth="0.9"
            strokeDasharray="3 7"
          />
          <circle
            cx="110"
            cy="110"
            r="84"
            fill="none"
            stroke="rgba(207, 217, 242, 0.14)"
            strokeWidth="0.8"
          />
          <circle cx="110" cy="12" r="3" fill="#fae7be" style={{ filter: 'drop-shadow(0 0 6px #e3c284)' }} />
          <circle cx="208" cy="110" r="2" fill="#cfd9f2" />
          <circle cx="28" cy="162" r="2.2" fill="#e3c284" />
        </svg>

        <div
          style={{
            position: 'absolute',
            width: 164,
            height: 164,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(227, 194, 132, 0.18) 0%, rgba(74, 102, 174, 0.14) 48%, transparent 74%)',
          }}
        />

        <div style={{ position: 'relative', zIndex: 2, lineHeight: 0.92 }}>
          <div
            className="gold-shimmer-text"
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '4.1rem',
              fontWeight: 500,
              letterSpacing: '0.03em',
            }}
          >
            {SITE_CONFIG.year}
          </div>
          <div
            style={{
              marginTop: 8,
              fontSize: '0.58rem',
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color: 'var(--gold-main)',
              opacity: 0.88,
            }}
          >
            NEW YEAR · {SITE_CONFIG.previousYear}→{String(SITE_CONFIG.year).slice(-2)}
          </div>
        </div>
      </div>

      {/* Chapter Chip */}
      <div ref={(el) => (itemsRef.current[1] = el)} className="chip" style={{ opacity: 0, marginBottom: 18 }}>
        <Sparkles size={11} /> Happy New Year {SITE_CONFIG.year}
      </div>

      {/* Eyebrow & Name */}
      <div ref={(el) => (itemsRef.current[2] = el)} style={{ opacity: 0, marginBottom: 16 }}>
        <p
          style={{
            fontSize: '0.72rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--moon-muted)',
            marginBottom: 8,
          }}
        >
          A little note under the midnight sky for
        </p>
        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2.55rem',
            fontWeight: 500,
            color: 'var(--moon-pure)',
            lineHeight: 1.08,
            letterSpacing: '0.015em',
            textShadow: '0 6px 30px rgba(156, 182, 235, 0.28)',
            maxWidth: 340,
            margin: '0 auto',
          }}
        >
          {SITE_CONFIG.recipientName}
        </h1>
      </div>

      {/* Divider */}
      <div ref={(el) => (itemsRef.current[3] = el)} style={{ opacity: 0, width: '100%', marginBottom: 18 }}>
        <div className="gold-divider" />
      </div>

      {/* Quote */}
      <div
        ref={(el) => (itemsRef.current[4] = el)}
        style={{
          opacity: 0,
          maxWidth: 326,
          marginBottom: 14,
          padding: '16px 20px',
          borderRadius: 20,
          background: 'rgba(14, 22, 50, 0.48)',
          border: '1px solid rgba(207, 217, 242, 0.12)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
        }}
      >
        <p
          className="text-serif-italic"
          style={{
            fontSize: '1.14rem',
            lineHeight: 1.55,
            color: 'var(--moon-soft)',
          }}
        >
          “Happy New Year, {SITE_CONFIG.shortName}. Take a deep breath — halaman kecil ini dibuat pelan-pelan buat merayakan semua perjalananmu di 2026, dan menyambut 2027 dengan hati yang lebih tenang.”
        </p>
      </div>

      {/* Tagline */}
      <p
        ref={(el) => (itemsRef.current[5] = el)}
        style={{
          opacity: 0,
          fontSize: '0.74rem',
          color: 'var(--moon-muted)',
          letterSpacing: '0.04em',
          marginBottom: 28,
        }}
      >
        Open it slowly, and enjoy the quiet sky.
      </p>

      {/* CTA */}
      <div ref={(el) => (itemsRef.current[6] = el)} style={{ opacity: 0 }}>
        <button className="btn-primary" onClick={handleStart}>
          Open Page <ArrowRight size={15} />
        </button>
      </div>
    </div>
  );
}
