import React, { useRef, useEffect } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import gsap from 'gsap';
import confetti from 'canvas-confetti';
import { SITE_CONFIG } from '../config/site';

export default function NewYearCard({ onNext, onRestart }) {
  const cardRef = useRef(null);
  const summitPhoto = SITE_CONFIG.photos[0]; // memory-2.jpg (Penanggungan 1653 MDPL)

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.05 });
    tl.fromTo(
      cardRef.current,
      { opacity: 0, y: 18, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 0.52, ease: 'power3.out' }
    );
    tl.fromTo(
      '.wish-reveal',
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, stagger: 0.06, duration: 0.42, ease: 'power2.out' },
      '-=0.32'
    );

    const timer = setTimeout(() => {
      confetti({
        particleCount: 70,
        spread: 85,
        origin: { y: 0.5 },
        colors: ['#fae7be', '#e3c284', '#f4f7ff', '#9cb6eb'],
        gravity: 0.65,
        scalar: 0.8,
      });
    }, 650);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="stage">
      <div ref={cardRef} style={{ width: '100%', maxWidth: 368, opacity: 0 }}>
        {/* Keepsake Card Outer Frame */}
        <div
          className="glass"
          style={{
            padding: 10,
            borderRadius: 28,
            border: '1px solid rgba(227, 194, 132, 0.3)',
            marginBottom: 14,
          }}
        >
          {/* Inner Editorial Hairline Border */}
          <div
            style={{
              borderRadius: 20,
              border: '1px solid rgba(227, 194, 132, 0.22)',
              padding: '22px 18px 20px',
              textAlign: 'center',
              position: 'relative',
              background:
                'radial-gradient(circle at 50% 0%, rgba(56, 82, 148, 0.38) 0%, rgba(10, 16, 38, 0.92) 55%, rgba(5, 9, 24, 0.98) 100%)',
              overflow: 'hidden',
            }}
          >
            {/* Corner tiny stars */}
            <span style={{ position: 'absolute', top: 12, left: 14, color: 'rgba(227,194,132,0.5)', fontSize: '0.68rem' }}>✦</span>
            <span style={{ position: 'absolute', top: 12, right: 14, color: 'rgba(227,194,132,0.5)', fontSize: '0.68rem' }}>✦</span>
            <span style={{ position: 'absolute', bottom: 12, left: 14, color: 'rgba(227,194,132,0.5)', fontSize: '0.68rem' }}>✦</span>
            <span style={{ position: 'absolute', bottom: 12, right: 14, color: 'rgba(227,194,132,0.5)', fontSize: '0.68rem' }}>✦</span>

            {/* Arched Keepsake Summit Portrait (Penanggungan 1653 MDPL) */}
            <div
              className="wish-reveal"
              style={{
                width: 118,
                height: 144,
                margin: '0 auto 14px',
                borderRadius: '62px 62px 16px 16px',
                padding: 4,
                border: '1px solid rgba(227, 194, 132, 0.55)',
                background: 'rgba(227, 194, 132, 0.08)',
                boxShadow: '0 10px 28px rgba(0, 0, 0, 0.45), 0 0 24px rgba(227, 194, 132, 0.14)',
              }}
            >
              <img
                src={summitPhoto.src}
                alt={summitPhoto.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center 42%',
                  borderRadius: '58px 58px 12px 12px',
                  display: 'block',
                }}
              />
            </div>

            <p
              className="wish-reveal"
              style={{
                fontSize: '0.6rem',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
                color: 'var(--gold-main)',
                marginBottom: 4,
              }}
            >
              Happy New Year · {SITE_CONFIG.year}
            </p>

            <h1
              className="wish-reveal"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.9rem',
                fontWeight: 500,
                color: 'var(--moon-pure)',
                lineHeight: 1.08,
                marginBottom: 12,
              }}
            >
              {SITE_CONFIG.recipientName}
            </h1>

            <div className="wish-reveal gold-divider" style={{ marginBottom: 14 }} />

            <p
              className="wish-reveal text-serif-italic"
              style={{
                fontSize: '1.0rem',
                lineHeight: 1.56,
                color: 'var(--moon-soft)',
                marginBottom: 16,
                padding: '0 2px',
              }}
            >
              “Thank you for being one of the brightest parts of 2026. Semoga di tahun 2027 ini langkahmu selalu dimudahkan, your heart stays calm, and every quiet dream you carry finally finds its way home.”
            </p>

            <div className="wish-reveal">
              <p
                style={{
                  fontSize: '0.65rem',
                  letterSpacing: '0.06em',
                  color: 'var(--moon-muted)',
                  marginBottom: 6,
                  lineHeight: 1.45,
                }}
              >
                From someone who is always cheering for you
              </p>
              <p
                style={{
                  fontFamily: 'var(--font-script)',
                  fontSize: '1.42rem',
                  color: 'var(--gold-bright)',
                }}
              >
                Cheers to 2027, {SITE_CONFIG.shortName}
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
          <button className="btn-primary" onClick={onNext} style={{ width: '100%', padding: '12px 24px' }}>
            See Closing <ArrowRight size={15} />
          </button>
          <button className="btn-ghost" onClick={onRestart} style={{ padding: '8px 18px', fontSize: '0.75rem' }}>
            <RotateCcw size={12} /> Replay from Start
          </button>
        </div>
      </div>
    </div>
  );
}
