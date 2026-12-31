import React, { useState, useRef, useEffect } from 'react';
import { Lock, AlertCircle, Delete } from 'lucide-react';
import gsap from 'gsap';
import { SITE_CONFIG } from '../config/site';
import { playSoftTap, playLotusShimmer } from '../utils/soundFx';

export default function PinScreen({ onUnlock }) {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);
  const correctPin = SITE_CONFIG.pin;
  const cardRef = useRef(null);
  const dotsRef = useRef([]);
  const lockRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(
      cardRef.current,
      { opacity: 0, y: 30, scale: 0.96 },
      { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: 'power3.out' }
    );
    tl.fromTo(
      lockRef.current,
      { scale: 0.5, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(2)' },
      '-=0.4'
    );
  }, []);

  const verify = (value) => {
    if (value === correctPin) {
      playLotusShimmer();
      gsap.to(lockRef.current, {
        scale: 1.15,
        boxShadow: '0 0 36px rgba(250, 231, 190, 0.55)',
        duration: 0.3,
      });
      gsap.to(cardRef.current, {
        opacity: 0,
        y: -22,
        scale: 1.03,
        duration: 0.5,
        ease: 'power2.in',
        delay: 0.25,
        onComplete: onUnlock,
      });
    } else {
      setError(true);
      setPin('');
      // Proper GSAP keyframes shake animation
      gsap.fromTo(
        cardRef.current,
        { x: 0 },
        {
          keyframes: [
            { x: -12, duration: 0.06 },
            { x: 12, duration: 0.07 },
            { x: -9, duration: 0.07 },
            { x: 9, duration: 0.07 },
            { x: -4, duration: 0.06 },
            { x: 0, duration: 0.06 },
          ],
          ease: 'power2.out',
        }
      );
    }
  };

  const press = (num) => {
    if (pin.length >= 6) return;
    playSoftTap();
    const next = pin + num;
    setPin(next);
    setError(false);

    const dot = dotsRef.current[next.length - 1];
    if (dot) {
      gsap.fromTo(dot, { scale: 0.65 }, { scale: 1, duration: 0.25, ease: 'back.out(3)' });
    }

    if (next.length === 6) {
      setTimeout(() => verify(next), 180);
    }
  };

  const erase = () => {
    setPin((prev) => prev.slice(0, -1));
    setError(false);
  };

  const clear = () => {
    setPin('');
    setError(false);
  };

  const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'del'];

  return (
    <div className="stage">
      <div
        ref={cardRef}
        className="glass"
        style={{
          width: '100%',
          maxWidth: 348,
          padding: '26px 22px 22px',
          opacity: 0,
        }}
      >
        {/* Celestial Lock Medallion */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 14 }}>
          <div
            ref={lockRef}
            style={{
              width: 50,
              height: 50,
              borderRadius: '50%',
              background:
                'radial-gradient(circle at 35% 30%, rgba(250, 231, 190, 0.22), rgba(26, 40, 84, 0.9))',
              border: '1px solid rgba(227, 194, 132, 0.45)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--gold-bright)',
              boxShadow: '0 0 28px rgba(227, 194, 132, 0.16)',
            }}
          >
            <Lock size={20} strokeWidth={1.8} />
          </div>
        </div>

        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.95rem',
            fontWeight: 500,
            color: 'var(--moon-pure)',
            textAlign: 'center',
            lineHeight: 1.1,
            marginBottom: 6,
          }}
        >
          Private Page
        </h1>

        <p
          style={{
            fontSize: '0.77rem',
            color: 'var(--moon-muted)',
            textAlign: 'center',
            marginBottom: 18,
            letterSpacing: '0.02em',
          }}
        >
          Masukkan 6 angka khusus to unlock this page
        </p>

        {/* PIN Star Dots */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: 9, marginBottom: 10 }}>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const filled = pin.length > i;
            return (
              <div
                key={i}
                ref={(el) => (dotsRef.current[i] = el)}
                style={{
                  width: 36,
                  height: 40,
                  borderRadius: 11,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: filled
                    ? 'rgba(227, 194, 132, 0.14)'
                    : 'rgba(255, 255, 255, 0.03)',
                  border: filled
                    ? '1px solid rgba(250, 231, 190, 0.65)'
                    : '1px solid rgba(207, 217, 242, 0.18)',
                  boxShadow: filled ? '0 0 14px rgba(227, 194, 132, 0.22)' : 'none',
                  transition: 'all 0.2s ease',
                  color: 'var(--gold-bright)',
                  fontSize: '0.86rem',
                }}
              >
                {filled ? '✦' : ''}
              </div>
            );
          })}
        </div>

        {/* Reserved Error Slot (prevents keypad shift/clipping on wrong PIN) */}
        <div
          style={{
            minHeight: 34,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 10,
          }}
        >
          {error && (
            <div
              style={{
                background: 'rgba(244, 130, 150, 0.12)',
                color: '#f9c2cc',
                padding: '6px 12px',
                borderRadius: 10,
                fontSize: '0.72rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                border: '1px solid rgba(244, 130, 150, 0.28)',
                width: '100%',
              }}
            >
              <AlertCircle size={13} /> Not quite right — coba ulangi pelan-pelan ya.
            </div>
          )}
        </div>

        {/* Keypad */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 8,
          }}
        >
          {keys.map((k) => {
            const isAction = k === 'C' || k === 'del';
            return (
              <button
                key={k}
                onClick={() => {
                  if (k === 'C') clear();
                  else if (k === 'del') erase();
                  else press(k);
                }}
                aria-label={k === 'del' ? 'Hapus satu angka' : k === 'C' ? 'Hapus semua' : `Angka ${k}`}
                style={{
                  height: 46,
                  borderRadius: 14,
                  border: isAction
                    ? '1px solid rgba(227, 194, 132, 0.2)'
                    : '1px solid rgba(207, 217, 242, 0.14)',
                  background: isAction
                    ? 'rgba(227, 194, 132, 0.06)'
                    : 'rgba(244, 247, 255, 0.045)',
                  color: isAction ? 'var(--gold-main)' : 'var(--moon-pure)',
                  fontFamily: isAction ? 'var(--font-body)' : 'var(--font-display)',
                  fontSize: isAction ? '0.8rem' : '1.45rem',
                  fontWeight: 500,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'transform 0.12s ease, background 0.18s ease, border-color 0.18s ease',
                }}
                onPointerDown={(e) => {
                  e.currentTarget.style.transform = 'scale(0.93)';
                  e.currentTarget.style.background = 'rgba(227, 194, 132, 0.16)';
                }}
                onPointerUp={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.background = isAction
                    ? 'rgba(227, 194, 132, 0.06)'
                    : 'rgba(244, 247, 255, 0.045)';
                }}
                onPointerLeave={(e) => {
                  e.currentTarget.style.transform = 'scale(1)';
                  e.currentTarget.style.background = isAction
                    ? 'rgba(227, 194, 132, 0.06)'
                    : 'rgba(244, 247, 255, 0.045)';
                }}
              >
                {k === 'del' ? <Delete size={17} strokeWidth={1.7} /> : k}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
