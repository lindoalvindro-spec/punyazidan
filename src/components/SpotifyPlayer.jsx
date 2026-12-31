import React, { useState, useRef, useEffect } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';
import gsap from 'gsap';
import { SITE_CONFIG } from '../config/site';

function VinylDisc({ size = 34, spinning = false }) {
  return (
    <div
      className={spinning ? 'anim-spin' : 'anim-spin anim-spin-paused'}
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        flexShrink: 0,
        position: 'relative',
        background:
          'repeating-radial-gradient(circle at center, #0e152c 0px, #0e152c 2px, #192549 3px, #0c1226 4px)',
        border: '1px solid rgba(227, 194, 132, 0.45)',
        boxShadow: '0 0 14px rgba(227, 194, 132, 0.16), inset 0 0 8px rgba(0, 0, 0, 0.7)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: Math.round(size * 0.46),
          height: Math.round(size * 0.46),
          borderRadius: '50%',
          background: 'radial-gradient(circle at 35% 30%, #f8e5bd, #b98f46)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#0a0f22',
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: size >= 50 ? '0.68rem' : '0.48rem',
          letterSpacing: '0.02em',
        }}
      >
        27
      </div>
    </div>
  );
}

export default function SpotifyPlayer({ audioRef, playing, onTogglePlay, visible = false, available = false }) {
  const [muted, setMuted] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const widgetRef = useRef(null);
  const pillRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTime = () => {
      const cur = audio.currentTime || 0;
      const tot = audio.duration || 0;
      setCurrentTime(cur);
      setProgress(tot ? (cur / tot) * 100 : 0);
    };
    const handleMeta = () => setDuration(audio.duration || 0);

    audio.addEventListener('timeupdate', handleTime);
    audio.addEventListener('loadedmetadata', handleMeta);
    return () => {
      audio.removeEventListener('timeupdate', handleTime);
      audio.removeEventListener('loadedmetadata', handleMeta);
    };
  }, [audioRef]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = muted;
    }
  }, [muted, audioRef]);

  useEffect(() => {
    if (expanded && widgetRef.current) {
      gsap.fromTo(
        widgetRef.current,
        { opacity: 0, scale: 0.9, y: 18 },
        { opacity: 1, scale: 1, y: 0, duration: 0.35, ease: 'power3.out' }
      );
    } else if (!expanded && pillRef.current && visible && available) {
      gsap.fromTo(
        pillRef.current,
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
      );
    }
  }, [expanded, visible, available]);

  if (!visible || !available) return null;

  const formatTime = (time) => {
    if (!time || Number.isNaN(time)) return '0:00';
    const m = Math.floor(time / 60);
    const s = Math.floor(time % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    audio.currentTime = ratio * duration;
  };

  const handleRestart = (e) => {
    e.stopPropagation();
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    if (!playing) onTogglePlay();
  };

  const minimize = () => {
    if (widgetRef.current) {
      gsap.to(widgetRef.current, {
        opacity: 0,
        scale: 0.92,
        y: 16,
        duration: 0.22,
        ease: 'power2.in',
        onComplete: () => setExpanded(false),
      });
    } else {
      setExpanded(false);
    }
  };

  return (
    <div className="player-anchor">
      {!expanded ? (
        <div
          ref={pillRef}
          onClick={() => setExpanded(true)}
          style={{
            background: 'rgba(8, 13, 32, 0.82)',
            backdropFilter: 'blur(18px)',
            WebkitBackdropFilter: 'blur(18px)',
            border: '1px solid rgba(227, 194, 132, 0.28)',
            borderRadius: 999,
            padding: '6px 12px 6px 7px',
            boxShadow: '0 10px 30px rgba(2, 5, 16, 0.6)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            cursor: 'pointer',
            userSelect: 'none',
          }}
        >
          <VinylDisc size={32} spinning={playing} />

          <div style={{ paddingRight: 4, minWidth: 0 }}>
            <div
              style={{
                fontSize: '0.74rem',
                fontWeight: 600,
                color: 'var(--moon-pure)',
                lineHeight: 1.15,
                whiteSpace: 'nowrap',
              }}
            >
              {SITE_CONFIG.audio.title}
            </div>
            <div
              style={{
                fontSize: '0.62rem',
                color: 'var(--gold-main)',
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                marginTop: 2,
              }}
            >
              {playing ? (
                <span style={{ display: 'inline-flex', alignItems: 'flex-end', gap: 2, height: 10 }}>
                  {[0, 0.18, 0.34].map((d, i) => (
                    <span
                      key={i}
                      style={{
                        width: 2,
                        borderRadius: 2,
                        background: 'var(--gold-bright)',
                        animation: `eqBar 0.9s ${d}s ease-in-out infinite`,
                      }}
                    />
                  ))}
                </span>
              ) : null}
              <span>{playing ? 'Memutar' : 'Dijeda'}</span>
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onTogglePlay();
            }}
            aria-label={playing ? 'Jeda lagu' : 'Putar lagu'}
            style={{
              width: 28,
              height: 28,
              borderRadius: '50%',
              border: 'none',
              background: 'linear-gradient(135deg, #f8e5bd, #d2aa62)',
              color: '#0b1024',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              flexShrink: 0,
            }}
          >
            {playing ? <Pause size={12} fill="#0b1024" /> : <Play size={12} fill="#0b1024" style={{ marginLeft: 1 }} />}
          </button>

          <ChevronUp size={15} color="#92a4cf" />
        </div>
      ) : (
        <div
          ref={widgetRef}
          style={{
            width: '100%',
            background: 'rgba(8, 13, 32, 0.94)',
            backdropFilter: 'blur(22px)',
            WebkitBackdropFilter: 'blur(22px)',
            border: '1px solid rgba(227, 194, 132, 0.32)',
            borderRadius: 24,
            padding: '14px 16px',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.72)',
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            position: 'relative',
          }}
        >
          <button
            onClick={minimize}
            aria-label="Kecilkan pemutar lagu"
            style={{
              position: 'absolute',
              top: 10,
              right: 10,
              width: 24,
              height: 24,
              borderRadius: '50%',
              border: '1px solid rgba(207, 217, 242, 0.14)',
              background: 'rgba(255, 255, 255, 0.05)',
              color: 'var(--moon-muted)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <ChevronDown size={14} />
          </button>

          <VinylDisc size={62} spinning={playing} />

          <div style={{ flex: 1, minWidth: 0, paddingRight: 20 }}>
            <div
              style={{
                fontSize: '0.86rem',
                fontWeight: 600,
                color: 'var(--moon-pure)',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {SITE_CONFIG.audio.title}
            </div>
            <div
              style={{
                fontSize: '0.7rem',
                color: 'var(--moon-muted)',
                marginBottom: 8,
              }}
            >
              {SITE_CONFIG.audio.artist}
            </div>

            {/* Seek bar */}
            <div
              onClick={handleSeek}
              style={{
                height: 4,
                background: 'rgba(207, 217, 242, 0.16)',
                borderRadius: 99,
                cursor: 'pointer',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${progress}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #e3c284, #fae7be)',
                  borderRadius: 99,
                  transition: 'width 0.1s linear',
                }}
              />
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.6rem',
                color: 'var(--moon-muted)',
                marginTop: 4,
              }}
            >
              <span>{formatTime(currentTime)}</span>
              <span>{formatTime(duration)}</span>
            </div>

            {/* Controls */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: 6,
              }}
            >
              <button
                onClick={handleRestart}
                aria-label="Ulangi lagu"
                style={{ background: 'none', border: 'none', color: 'var(--moon-soft)', cursor: 'pointer', padding: 4 }}
              >
                <RotateCcw size={15} />
              </button>

              <button
                onClick={onTogglePlay}
                aria-label={playing ? 'Jeda lagu' : 'Putar lagu'}
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: '50%',
                  border: 'none',
                  background: 'linear-gradient(135deg, #f8e5bd, #d2aa62)',
                  color: '#0b1024',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                {playing ? <Pause size={15} fill="#0b1024" /> : <Play size={15} fill="#0b1024" style={{ marginLeft: 1 }} />}
              </button>

              <button
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? 'Nyalakan suara' : 'Bisukan suara'}
                style={{
                  background: 'none',
                  border: 'none',
                  color: muted ? 'var(--gold-main)' : 'var(--moon-soft)',
                  cursor: 'pointer',
                  padding: 4,
                }}
              >
                {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
