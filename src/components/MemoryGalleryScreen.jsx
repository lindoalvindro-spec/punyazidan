import React, { useState, useRef, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles, Maximize2, X } from 'lucide-react';
import gsap from 'gsap';
import { SITE_CONFIG } from '../config/site';
import { playSoftTap } from '../utils/soundFx';

export default function MemoryGalleryScreen({ onNext }) {
  const photos = SITE_CONFIG.photos;
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const wrapRef = useRef(null);
  const photoRef = useRef(null);
  const touchStartX = useRef(null);

  const current = photos[index];

  useEffect(() => {
    gsap.fromTo(
      wrapRef.current,
      { opacity: 0, y: 24, scale: 0.97 },
      { opacity: 1, y: 0, scale: 1, duration: 0.72, ease: 'power3.out' }
    );
  }, []);

  useEffect(() => {
    if (photoRef.current) {
      gsap.fromTo(
        photoRef.current,
        { opacity: 0.15, scale: 1.03 },
        { opacity: 1, scale: 1, duration: 0.42, ease: 'power2.out' }
      );
    }
  }, [index]);

  const go = (nextIdx) => {
    playSoftTap();
    const wrapped = (nextIdx + photos.length) % photos.length;
    setIndex(wrapped);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 42) {
      go(dx < 0 ? index + 1 : index - 1);
    }
  };

  return (
    <div className="stage stage--scroll" style={{ paddingBottom: 88 }}>
      <div ref={wrapRef} style={{ width: '100%', maxWidth: 382, opacity: 0 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 14 }}>
          <div className="chip" style={{ marginBottom: 10 }}>
            <Sparkles size={11} /> 2026 in Frames
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.95rem',
              fontWeight: 500,
              color: 'var(--moon-pure)',
              lineHeight: 1.1,
              marginBottom: 4,
            }}
          >
            Moments We Kept
          </h2>
          <p style={{ fontSize: '0.75rem', color: 'var(--moon-muted)', lineHeight: 1.45 }}>
            Geser atau pilih thumbnail — ketuk foto untuk melihat penuh
          </p>
        </div>

        {/* Main Editorial Photo Card */}
        <div
          className="glass"
          style={{
            padding: '12px 12px 16px',
            borderRadius: 26,
            border: '1px solid rgba(227, 194, 132, 0.28)',
            marginBottom: 12,
          }}
        >
          {/* Image Frame (portrait 4:5 balances 3:4 & tall photos nicely) */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onClick={() => setLightbox(true)}
            style={{
              position: 'relative',
              width: '100%',
              maxHeight: '46vh',
              aspectRatio: '4 / 5',
              borderRadius: 18,
              overflow: 'hidden',
              background: '#080e24',
              cursor: 'zoom-in',
              margin: '0 auto 10px',
              border: '1px solid rgba(244, 247, 255, 0.1)',
            }}
          >
            <img
              ref={photoRef}
              key={current.id}
              src={current.src}
              alt={current.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: current.objectPosition || 'center center',
                display: 'block',
              }}
            />

            {/* Soft bottom vignette for badge legibility */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background:
                  'linear-gradient(180deg, rgba(4,7,19,0.28) 0%, transparent 24%, transparent 64%, rgba(4,7,19,0.72) 100%)',
                pointerEvents: 'none',
              }}
            />

            {/* Counter badge */}
            <div
              style={{
                position: 'absolute',
                top: 10,
                left: 10,
                padding: '4px 10px',
                borderRadius: 999,
                background: 'rgba(6, 11, 28, 0.65)',
                border: '1px solid rgba(227, 194, 132, 0.35)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                fontSize: '0.62rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: 'var(--gold-bright)',
              }}
            >
              {current.tag}
            </div>

            {/* Expand icon */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightbox(true);
              }}
              aria-label="Perbesar foto"
              style={{
                position: 'absolute',
                top: 10,
                right: 10,
                width: 30,
                height: 30,
                borderRadius: '50%',
                border: '1px solid rgba(244, 247, 255, 0.25)',
                background: 'rgba(6, 11, 28, 0.62)',
                color: 'var(--moon-pure)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
              }}
            >
              <Maximize2 size={13} />
            </button>

            {/* Prev / Next arrows overlaid cleanly */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(index - 1);
              }}
              aria-label="Foto sebelumnya"
              style={{
                position: 'absolute',
                left: 8,
                top: '50%',
                transform: 'translateY(-50%)',
                width: 34,
                height: 34,
                borderRadius: '50%',
                border: '1px solid rgba(244, 247, 255, 0.22)',
                background: 'rgba(6, 11, 28, 0.56)',
                color: 'var(--moon-pure)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
              }}
            >
              <ChevronLeft size={17} />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                go(index + 1);
              }}
              aria-label="Foto berikutnya"
              style={{
                position: 'absolute',
                right: 8,
                top: '50%',
                transform: 'translateY(-50%)',
                width: 34,
                height: 34,
                borderRadius: '50%',
                border: '1px solid rgba(244, 247, 255, 0.22)',
                background: 'rgba(6, 11, 28, 0.56)',
                color: 'var(--moon-pure)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
              }}
            >
              <ChevronRight size={17} />
            </button>

            {/* Bottom title overlay inside frame */}
            <div
              style={{
                position: 'absolute',
                bottom: 10,
                left: 12,
                right: 12,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                pointerEvents: 'none',
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.35rem',
                  fontWeight: 500,
                  color: 'var(--moon-pure)',
                  textShadow: '0 2px 12px rgba(0, 0, 0, 0.85)',
                }}
              >
                {current.title}
              </span>
              <span
                style={{
                  fontSize: '0.66rem',
                  color: 'var(--gold-bright)',
                  letterSpacing: '0.1em',
                }}
              >
                {index + 1} / {photos.length}
              </span>
            </div>
          </div>

          {/* Caption */}
          <p
            className="text-serif-italic"
            style={{
              fontSize: '1.02rem',
              lineHeight: 1.54,
              color: 'var(--moon-soft)',
              textAlign: 'center',
              padding: '0 6px',
              minHeight: 68,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            “{current.caption}”
          </p>
        </div>

        {/* Filmstrip Thumbnail Selector (All 7 photos visible / scrollable) */}
        <div
          className="gallery-thumb-strip"
          style={{
            display: 'flex',
            gap: 8,
            overflowX: 'auto',
            padding: '2px 2px 6px',
            marginBottom: 12,
          }}
        >
          {photos.map((p, i) => {
            const active = i === index;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => go(i)}
                aria-label={`Lihat foto ${p.title}`}
                style={{
                  flex: '0 0 46px',
                  height: 58,
                  padding: 0,
                  borderRadius: 10,
                  overflow: 'hidden',
                  border: active
                    ? '2px solid var(--gold-bright)'
                    : '1px solid rgba(207, 217, 242, 0.2)',
                  opacity: active ? 1 : 0.52,
                  transform: active ? 'translateY(-2px)' : 'none',
                  boxShadow: active ? '0 0 14px rgba(227, 194, 132, 0.35)' : 'none',
                  background: '#080e24',
                  cursor: 'pointer',
                  transition: 'all 0.22s ease',
                }}
              >
                <img
                  src={p.src}
                  alt=""
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: p.objectPosition || 'center',
                    display: 'block',
                  }}
                />
              </button>
            );
          })}
        </div>

        <button className="btn-primary" onClick={onNext} style={{ width: '100%' }}>
          Release a 2027 Wish <ArrowRight size={15} />
        </button>
      </div>

      {/* Fullscreen Lightbox */}
      {lightbox && (
        <div
          onClick={() => setLightbox(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 140,
            background: 'rgba(3, 6, 18, 0.92)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 18,
          }}
        >
          <button
            type="button"
            onClick={() => setLightbox(false)}
            aria-label="Tutup foto"
            style={{
              position: 'absolute',
              top: 'max(18px, env(safe-area-inset-top))',
              right: 18,
              width: 36,
              height: 36,
              borderRadius: '50%',
              border: '1px solid rgba(207, 217, 242, 0.25)',
              background: 'rgba(14, 22, 50, 0.72)',
              color: 'var(--moon-pure)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={16} />
          </button>

          <img
            src={current.src}
            alt={current.title}
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: '100%',
              maxHeight: '72vh',
              borderRadius: 16,
              border: '1px solid rgba(227, 194, 132, 0.3)',
              boxShadow: '0 24px 64px rgba(0, 0, 0, 0.8)',
              objectFit: 'contain',
              marginBottom: 14,
            }}
          />

          <div
            onClick={(e) => e.stopPropagation()}
            style={{ textAlign: 'center', maxWidth: 340 }}
          >
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.35rem',
                color: 'var(--gold-bright)',
                marginBottom: 4,
              }}
            >
              {current.title}
            </div>
            <p className="text-serif-italic" style={{ fontSize: '0.96rem', color: 'var(--moon-soft)', lineHeight: 1.5 }}>
              “{current.caption}”
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
