import React, { useState, useRef, useMemo, Suspense, lazy } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import gsap from 'gsap';
import { SITE_CONFIG } from './config/site';
import { unlockSfx, setSfxMuted } from './utils/soundFx';
import SplashScreen from './components/SplashScreen';
import PinScreen from './components/PinScreen';
import ConstellationScreen from './components/ConstellationScreen';
import LoveLetter from './components/LoveLetter';
import MemoryGalleryScreen from './components/MemoryGalleryScreen';
import NewYearWishScreen from './components/NewYearWishScreen';
import OpenWhenScreen from './components/OpenWhenScreen';
import NewYearCard from './components/NewYearCard';
import ClosingScreen from './components/ClosingScreen';
import SpotifyPlayer from './components/SpotifyPlayer';

const MidnightLotusScreen = lazy(() => import('./components/MidnightLotusScreen'));

const STAGES = [
  'splash',
  'pin',
  'lotus',
  'constellation',
  'letter',
  'memories',
  'wish',
  'openwhen',
  'wishcard',
  'closing',
];

function CelestialBackdrop() {
  const stars = useMemo(
    () =>
      Array.from({ length: 58 }, (_, i) => {
        const seed = (i * 9301 + 49297) % 233280;
        const r1 = seed / 233280;
        const r2 = ((seed * 3 + 17) % 233280) / 233280;
        const r3 = ((seed * 7 + 53) % 233280) / 233280;
        const isGold = i % 7 === 0;
        return {
          id: i,
          left: `${(r1 * 96 + 2).toFixed(2)}%`,
          top: `${(r2 * 94 + 2).toFixed(2)}%`,
          size: isGold ? 2.6 : 1 + r3 * 1.9,
          dur: `${(3.2 + r3 * 4.5).toFixed(2)}s`,
          delay: `${(r1 * 5.2).toFixed(2)}s`,
          isGold,
          minOp: (0.14 + r2 * 0.16).toFixed(2),
          maxOp: (0.65 + r3 * 0.35).toFixed(2),
        };
      }),
    []
  );

  return (
    <div className="sky-backdrop" aria-hidden="true">
      <div className="sky-moon-glow" />
      <div className="sky-stars">
        {stars.map((s) => (
          <span
            key={s.id}
            className={`sky-star${s.isGold ? ' sky-star--gold' : ''}`}
            style={{
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              '--twinkle-dur': s.dur,
              '--twinkle-delay': s.delay,
              '--min-op': s.minOp,
              '--max-op': s.maxOp,
            }}
          />
        ))}
        <div className="shooting-star" />
      </div>
      <div className="sky-grain" />
    </div>
  );
}

function ChapterBar({ stage }) {
  const index = STAGES.indexOf(stage);
  // Keep splash & lotus silent and distraction-free
  if (stage === 'splash' || stage === 'lotus') return null;

  return (
    <div className="chapter-bar" aria-label={`Halaman ${index + 1} dari ${STAGES.length}`}>
      {STAGES.slice(1).map((s, i) => {
        const realIdx = i + 1;
        const cls =
          realIdx === index
            ? 'chapter-dot chapter-dot--active'
            : realIdx < index
            ? 'chapter-dot chapter-dot--done'
            : 'chapter-dot';
        return <span key={s} className={cls} />;
      })}
    </div>
  );
}

export default function App() {
  // Flow: splash → pin → lotus (3D) → constellation → letter → memories (7 photos) → wish (2026→2027) → openwhen → wishcard → closing
  const [stage, setStage] = useState('splash');
  const [audioAvailable, setAudioAvailable] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  const [sfxMuted, setSfxMutedState] = useState(false);

  const toggleSfx = () => {
    setSfxMutedState((prev) => {
      const next = !prev;
      setSfxMuted(next);
      return next;
    });
  };

  const shellRef = useRef(null);
  const stageRef = useRef(null);
  const audioRef = useRef(null);

  const startAudioFromGesture = () => {
    const audio = audioRef.current;
    if (!audio || !audioAvailable) return;
    audio
      .play()
      .then(() => setAudioPlaying(true))
      .catch(() => setAudioPlaying(false));
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio || !audioAvailable) return;
    if (audioPlaying) {
      audio.pause();
      setAudioPlaying(false);
    } else {
      audio
        .play()
        .then(() => setAudioPlaying(true))
        .catch(() => setAudioPlaying(false));
    }
  };

  const transitionTo = (next) => {
    if (!stageRef.current) {
      setStage(next);
      return;
    }
    gsap.to(stageRef.current, {
      opacity: 0,
      y: 16,
      duration: 0.36,
      ease: 'power2.in',
      onComplete: () => {
        setStage(next);
        if (shellRef.current) shellRef.current.scrollTop = 0;
        window.scrollTo(0, 0);

        requestAnimationFrame(() => {
          if (stageRef.current) {
            gsap.fromTo(
              stageRef.current,
              { opacity: 0, y: -10 },
              { opacity: 1, y: 0, duration: 0.55, ease: 'power2.out' }
            );
          }
        });
      },
    });
  };

  const showPlayer = stage !== 'splash' && stage !== 'pin';

  return (
    <div className="app-shell">
      <CelestialBackdrop />

      {/* Shared Audio Element — gracefully stays silent if /bgm.mp3 hasn't been added yet */}
      <audio
        ref={audioRef}
        src={SITE_CONFIG.audio.src}
        preload="metadata"
        loop
        onCanPlay={() => setAudioAvailable(true)}
        onError={() => {
          setAudioAvailable(false);
          setAudioPlaying(false);
        }}
        onEnded={() => setAudioPlaying(false)}
      />

      <ChapterBar stage={stage} />

      {/* Subtle chime SFX mute toggle */}
      {stage !== 'splash' && (
        <button
          onClick={toggleSfx}
          aria-label={sfxMuted ? 'Nyalakan efek suara' : 'Bisukan efek suara'}
          title={sfxMuted ? 'Efek suara mati' : 'Efek suara aktif'}
          style={{
            position: 'absolute',
            top: 'max(18px, env(safe-area-inset-top))',
            left: 18,
            zIndex: 55,
            width: 34,
            height: 34,
            borderRadius: '50%',
            border: '1px solid rgba(207, 217, 242, 0.18)',
            background: 'rgba(11, 18, 42, 0.45)',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            color: sfxMuted ? 'rgba(146, 164, 207, 0.5)' : 'var(--gold-bright)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'all 0.25s ease',
          }}
        >
          {sfxMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
        </button>
      )}

      <div ref={shellRef} className="app-shell__scroll">
        <div ref={stageRef} className="app-shell__stage-wrap">
          {stage === 'splash' && (
            <SplashScreen
              onStart={() => {
                unlockSfx();
                transitionTo('pin');
              }}
            />
          )}

          {stage === 'pin' && (
            <PinScreen
              onUnlock={() => {
                startAudioFromGesture();
                transitionTo('lotus');
              }}
            />
          )}

          {stage === 'lotus' && (
            <Suspense
              fallback={
                <div className="stage" style={{ color: 'var(--moon-muted)', fontSize: '0.8rem' }}>
                  <span className="text-serif-italic" style={{ fontSize: '1.1rem' }}>
                    Preparing the midnight sky…
                  </span>
                </div>
              }
            >
              <MidnightLotusScreen onNext={() => transitionTo('constellation')} />
            </Suspense>
          )}

          {stage === 'constellation' && (
            <ConstellationScreen onComplete={() => transitionTo('letter')} />
          )}

          {stage === 'letter' && (
            <LoveLetter onNext={() => transitionTo('memories')} />
          )}

          {stage === 'memories' && (
            <MemoryGalleryScreen onNext={() => transitionTo('wish')} />
          )}

          {stage === 'wish' && (
            <NewYearWishScreen onNext={() => transitionTo('openwhen')} />
          )}

          {stage === 'openwhen' && (
            <OpenWhenScreen onNext={() => transitionTo('wishcard')} />
          )}

          {stage === 'wishcard' && (
            <NewYearCard
              onNext={() => transitionTo('closing')}
              onRestart={() => transitionTo('splash')}
            />
          )}

          {stage === 'closing' && (
            <ClosingScreen onRestart={() => transitionTo('splash')} />
          )}
        </div>
      </div>

      <SpotifyPlayer
        audioRef={audioRef}
        playing={audioPlaying}
        onTogglePlay={togglePlay}
        visible={showPlayer}
        available={audioAvailable}
      />
    </div>
  );
}
