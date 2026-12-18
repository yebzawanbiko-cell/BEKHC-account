import { useEffect, useRef, useState } from 'react';
import { CHURCH_INFO } from '../data/churchData';
import { MovementEmblem, type MovementElementId } from './MovementEmblem';

interface SplashIntroProps {
  isOpen: boolean;
  onComplete: () => void;
}

type Scene =
  | 'ripple'
  | 'statement'
  | 'highlight'
  | 'flash'
  | 'orbit'
  | 'wave'
  | 'finale'
  | 'exit';

const ORBIT_BEATS: { id: MovementElementId; label: string }[] = [
  { id: 'word', label: 'የሕይወት ቃል' },
  { id: 'gospel', label: 'የወንጌል ተልዕኮ' },
  { id: 'prayer', label: 'ጸሎት እና መነቃቃት' },
  { id: 'unity', label: 'አንድነት እና ኅብረት' },
];

const SURROUND_TILES: { id: MovementElementId; posClass: string; delay: string }[] = [
  { id: 'word', posClass: '-top-14 left-1 sm:-top-16 sm:-left-6', delay: '0ms' },
  { id: 'gospel', posClass: '-top-14 right-1 sm:-top-16 sm:-right-6', delay: '80ms' },
  { id: 'prayer', posClass: 'top-4 -left-14 sm:-left-20', delay: '160ms' },
  { id: 'worship', posClass: 'top-4 -right-14 sm:-right-20', delay: '220ms' },
];

export function SplashIntro({ isOpen, onComplete }: SplashIntroProps) {
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const [scene, setScene] = useState<Scene>('ripple');
  const [orbitIndex, setOrbitIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) {
      setScene('ripple');
      setOrbitIndex(0);
      return;
    }

    const reduceMotion =
      typeof window !== 'undefined' &&
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches);
    if (reduceMotion) {
      setScene('finale');
      const exitT = window.setTimeout(() => setScene('exit'), 2000);
      const doneT = window.setTimeout(() => onCompleteRef.current(), 2450);
      return () => {
        window.clearTimeout(exitT);
        window.clearTimeout(doneT);
      };
    }

    setScene('ripple');
    setOrbitIndex(0);

    // Relaxed, easy-to-read pacing with an extended final church seal hold:
    // 0.00s - 1.10s: Grid pulse
    // 1.10s - 2.25s: Kinetic phrase ("የሕይወት ቃል")
    // 2.25s - 3.95s: Highlight pill pop ("ለትውልድ")
    // 3.95s - 5.45s: Clean white flash ("በአንድ ልብ")
    // 5.45s - 10.85s: Kale Heywet elements showcase (~1.35s each)
    // 10.85s - 13.35s: Seamless continuous water wave ("በጸሎት · በፍቅር · በተልዕኮ")
    // 13.35s - 17.55s: Movement tiles + church seal finale (~4.2s hold)
    // 17.55s - 18.20s: Smooth fade-out into landing page
    const timers: number[] = [
      window.setTimeout(() => setScene('statement'), 1100),
      window.setTimeout(() => setScene('highlight'), 2250),
      window.setTimeout(() => setScene('flash'), 3950),
      window.setTimeout(() => {
        setScene('orbit');
        setOrbitIndex(0);
      }, 5450),
      window.setTimeout(() => setOrbitIndex(1), 6800),
      window.setTimeout(() => setOrbitIndex(2), 8150),
      window.setTimeout(() => setOrbitIndex(3), 9500),
      window.setTimeout(() => setScene('wave'), 10850),
      window.setTimeout(() => setScene('finale'), 13350),
      window.setTimeout(() => setScene('exit'), 17550),
      window.setTimeout(() => onCompleteRef.current(), 18200),
    ];

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const isLightScene = scene === 'flash' || scene === 'wave' || scene === 'finale' || scene === 'exit';
  const currentOrbit = ORBIT_BEATS[orbitIndex] ?? ORBIT_BEATS[0];

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden select-none transition-opacity duration-600 ease-out ${
        scene === 'exit' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      } ${isLightScene ? 'bg-white text-[#2B3175]' : 'bg-[#2E347A] text-white'}`}
      role="dialog"
      aria-label="መግቢያ"
    >
      {/* Clean square grid on dark scenes, clean solid canvas on light scenes (no circle pattern) */}
      {!isLightScene && (
        <div
          className="pointer-events-none absolute inset-0 bg-kinetic-grid"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 50%, rgba(114, 125, 232, 0.25) 0%, rgba(36, 41, 104, 0.92) 72%), linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
            backgroundSize: 'auto, 48px 48px, 48px 48px',
          }}
        />
      )}

      {/* SCENE 1: Grid Pulse (00:00) */}
      {scene === 'ripple' && (
        <div className="relative flex items-center justify-center">
          <div className="grid-ripple w-36 h-36 rounded-3xl border-2 border-white/40" />
          <div
            className="grid-ripple absolute w-36 h-36 rounded-3xl border border-white/25"
            style={{ animationDelay: '180ms' }}
          />
          <div className="w-3.5 h-3.5 rounded-sm rotate-45 bg-white/85 shadow-[0_0_24px_rgba(255,255,255,0.85)]" />
        </div>
      )}

      {/* SCENE 2: Kinetic Phrase + Highlight Box (00:01 - 00:02) */}
      {(scene === 'statement' || scene === 'highlight') && (
        <div className="relative z-10 px-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-center">
          <span className="kinetic-pop font-display text-2xl sm:text-4xl font-bold tracking-tight text-white">
            የሕይወት ቃል
          </span>
          {scene === 'highlight' && (
            <span className="kinetic-pop inline-flex items-center px-5 py-2 rounded-2xl bg-white text-[#2E347A] font-display text-2xl sm:text-4xl font-extrabold shadow-[0_14px_34px_rgba(12,16,48,0.28)]">
              ለትውልድ
            </span>
          )}
        </div>
      )}

      {/* SCENE 3: Crisp White Inversion Flash (00:04) */}
      {scene === 'flash' && (
        <div className="relative z-10 px-6 text-center">
          <p className="kinetic-pop font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#2E347A]">
            በአንድ <span className="text-[#5C66C4]">ልብ</span>
          </p>
        </div>
      )}

      {/* SCENE 4: Kale Heywet Movement Showcase (clean glowing badge + label, no orbiting rings) */}
      {scene === 'orbit' && (
        <div className="relative z-10 w-full max-w-xl px-6 flex items-center justify-center gap-6 sm:gap-10">
          {/* Left: Clean Luminous Emblem Badge */}
          <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-3xl bg-gradient-to-br from-[#8B95F6]/55 via-[#5964CB]/50 to-[#3A4074]/85 border border-white/45 backdrop-blur-md shadow-[0_0_45px_rgba(148,158,248,0.45)] flex items-center justify-center shrink-0">
            <div key={currentOrbit.id} className="kinetic-pop text-white">
              <MovementEmblem id={currentOrbit.id} className="w-10 h-10 sm:w-12 sm:h-12" />
            </div>
          </div>

          {/* Right: Kinetic Amharic Movement Label */}
          <div className="min-w-[165px] sm:min-w-[250px]">
            <p
              key={currentOrbit.id}
              className="kinetic-word font-display text-xl sm:text-3xl font-bold tracking-tight text-white leading-snug"
            >
              {currentOrbit.label}
            </p>
          </div>
        </div>
      )}

      {/* SCENE 5: Seamless Continuous Water Wave (00:33 - 00:35) */}
      {scene === 'wave' && (
        <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
          <div className="wave-rise pointer-events-none absolute inset-x-0 bottom-0 h-[58%] overflow-hidden">
            <svg
              className="wave-flow-back absolute bottom-0 left-0 w-[200%] h-full text-[#4B55B5]/35"
              viewBox="0 0 2400 400"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0,170 C200,250 400,90 600,170 C800,250 1000,90 1200,170 C1400,250 1600,90 1800,170 C2000,250 2200,90 2400,170 L2400,400 L0,400 Z"
                fill="currentColor"
              />
            </svg>

            <svg
              className="wave-flow-front absolute bottom-0 left-0 w-[200%] h-[92%] text-[#2E347A]"
              viewBox="0 0 2400 400"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0,140 C200,50 400,230 600,140 C800,50 1000,230 1200,140 C1400,50 1600,230 1800,140 C2000,50 2200,230 2400,140 L2400,400 L0,400 Z"
                fill="currentColor"
              />
            </svg>
          </div>

          <div className="relative z-10 px-6 text-center -mt-20 sm:-mt-24">
            <p className="kinetic-pop font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-[#2E347A]">
              በጸሎት · በፍቅር · <span className="text-[#5560C2]">በተልዕኮ</span>
            </p>
          </div>
        </div>
      )}

      {/* SCENE 6: Kale Heywet Tiles + Official Church Seal Finale */}
      {(scene === 'finale' || scene === 'exit') && (
        <div className="relative z-10 flex flex-col items-center px-6 text-center">
          <div className="relative flex items-center justify-center w-28 h-28 sm:w-32 sm:h-32">
            {SURROUND_TILES.map((badge) => (
              <div key={badge.id} className={`absolute ${badge.posClass}`}>
                <div
                  className="badge-pop w-11 h-11 rounded-2xl bg-[#2E347A] text-white shadow-[0_10px_24px_rgba(46,52,122,0.2)] flex items-center justify-center"
                  style={{ animationDelay: badge.delay }}
                >
                  <MovementEmblem id={badge.id} className="w-5 h-5" />
                </div>
              </div>
            ))}

            <div className="kinetic-pop relative w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-white p-1.5 shadow-[0_16px_42px_rgba(46,52,122,0.2)] ring-1 ring-[#3A4074]/15">
              <img
                src={CHURCH_INFO.logoSrc}
                alt={CHURCH_INFO.name}
                className="w-full h-full object-contain rounded-2xl"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="mt-10 space-y-1.5">
            <h2 className="kinetic-pop font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#161936]">
              {CHURCH_INFO.name}
            </h2>
            <p
              className="kinetic-pop text-xs sm:text-sm font-medium text-[#4C5494]"
              style={{ animationDelay: '120ms' }}
            >
              {CHURCH_INFO.verse} · {CHURCH_INFO.verseRef}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
