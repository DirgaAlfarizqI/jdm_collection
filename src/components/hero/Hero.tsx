import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, Volume2, VolumeX } from 'lucide-react';
import { garageConfig } from '../../data/cars';
import { useDeviceCapability } from '../../hooks/useDeviceCapability';
import MagneticButton from '../ui/MagneticButton';
import LetterFlipText from '../ui/LetterFlipText';

type ActiveAudioZone =
  | 'hero-only'
  | 'supra-mk4'
  | 'silvia-s13'
  | 'skyline-gtr34'
  | 'honda-nsx'
  | 'mazda-rx7';

/**
 * SCREEN 01: HERO SECTION (Responsive Mobile & Desktop)
 * - On Mobile: Uses aspect-[16/10] so the video fills 100% of the section with ZERO empty black gap above/below,
 *   and typography scales down neatly inside the video frame.
 * - On Laptop/Desktop: Full 100svh cinematic screen.
 * - Audio Controller: Hero audio stays playing continuously across all screens (1-7),
 *   while Screens 3, 4, 5, 6, 7 play their car sound at 70% when in view.
 */
export default function Hero() {
  const { prefersReducedMotion } = useDeviceCapability();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isAudioUnlocked, setIsAudioUnlocked] = useState(false);
  const [globalMuted, setGlobalMuted] = useState(false);
  const [activeZone, setActiveZone] = useState<ActiveAudioZone>('hero-only');

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 22 });

  const titleRotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const titleRotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);

  useEffect(() => {
    const heroVideo = videoRef.current;
    if (!heroVideo) return;

    heroVideo.volume = 0.85;
    heroVideo.loop = true;

    const getZoneVideos = () => ({
      hero: videoRef.current,
      collection: document.getElementById('collection-bg-video') as HTMLVideoElement | null,
      supra: document.getElementById('screen3-bg-video') as HTMLVideoElement | null,
      silvia: document.getElementById('screen4-bg-video') as HTMLVideoElement | null,
      skyline: document.getElementById('screen5-bg-video') as HTMLVideoElement | null,
      nsx: document.getElementById('screen6-bg-video') as HTMLVideoElement | null,
      rx7: document.getElementById('screen7-bg-video') as HTMLVideoElement | null,
    });

    // Detect which car screen is currently in the center of the viewport
    const detectCurrentZone = (): ActiveAudioZone => {
      const vh = window.innerHeight;
      const centerLine = vh * 0.5;

      const checkInCenter = (id: string) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const r = el.getBoundingClientRect();
        return r.top <= centerLine && r.bottom >= centerLine * 0.4;
      };

      if (checkInCenter('screen-rx7')) return 'mazda-rx7';
      if (checkInCenter('screen-nsx')) return 'honda-nsx';
      if (checkInCenter('kontak')) return 'skyline-gtr34';
      if (checkInCenter('sejarah')) return 'silvia-s13';
      if (checkInCenter('garasi')) return 'supra-mk4';
      return 'hero-only';
    };

    const applyZoneAudio = (unlocked: boolean, mutedByUser: boolean) => {
      const vids = getZoneVideos();
      const zone = detectCurrentZone();
      setActiveZone(zone);

      // Screen 2 video is ALWAYS muted
      if (vids.collection) {
        vids.collection.muted = true;
      }

      if (!unlocked || mutedByUser) {
        [vids.hero, vids.supra, vids.silvia, vids.skyline, vids.nsx, vids.rx7].forEach(
          (v) => {
            if (v) v.muted = true;
          }
        );
        return;
      }

      // 1. HERO SOUND ALWAYS STAYS PLAYING CONTINUOUSLY ACROSS ALL SCREENS!
      if (vids.hero) {
        vids.hero.muted = false;
        vids.hero.volume = 0.85;
        if (vids.hero.paused) {
          vids.hero.play().catch(() => {});
        }
      }

      // 2. SCREENS 3, 4, 5, 6, 7 PLAY THEIR CAR SOUND AT 70% WHEN USER ENTERS THEIR AREA
      const overlayCars: { key: ActiveAudioZone; el: HTMLVideoElement | null }[] = [
        { key: 'supra-mk4', el: vids.supra },
        { key: 'silvia-s13', el: vids.silvia },
        { key: 'skyline-gtr34', el: vids.skyline },
        { key: 'honda-nsx', el: vids.nsx },
        { key: 'mazda-rx7', el: vids.rx7 },
      ];

      overlayCars.forEach(({ key, el }) => {
        if (!el) return;
        if (key === zone) {
          el.muted = false;
          el.volume = 0.7; // 70% strength
          if (el.paused) {
            el.play().catch(() => {});
          }
        } else {
          el.muted = true;
        }
      });
    };

    const unlockEvents: (keyof WindowEventMap)[] = [
      'pointerdown',
      'mousedown',
      'touchstart',
      'wheel',
      'keydown',
      'mousemove',
    ];

    const removeUnlockListeners = () => {
      unlockEvents.forEach((evt) => {
        window.removeEventListener(evt, tryUnlockAudio);
      });
    };

    let unlockedLocal = isAudioUnlocked;

    const tryUnlockAudio = () => {
      if (globalMuted) return;
      const vids = getZoneVideos();
      if (!vids.hero) return;

      vids.hero.muted = false;
      vids.hero.volume = 0.85;
      vids.hero
        .play()
        .then(() => {
          unlockedLocal = true;
          setIsAudioUnlocked(true);
          removeUnlockListeners();
          applyZoneAudio(true, false);
        })
        .catch(() => {
          vids.hero!.muted = true;
          vids.hero!.play().catch(() => {});
        });
    };

    tryUnlockAudio();

    unlockEvents.forEach((evt) => {
      window.addEventListener(evt, tryUnlockAudio, { passive: true });
    });

    const handleScroll = () => {
      applyZoneAudio(unlockedLocal, globalMuted);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      removeUnlockListeners();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [globalMuted, isAudioUnlocked]);

  const toggleSound = () => {
    const hVid = videoRef.current;
    const s3Vid = document.getElementById('screen3-bg-video') as HTMLVideoElement | null;
    const s4Vid = document.getElementById('screen4-bg-video') as HTMLVideoElement | null;
    const s5Vid = document.getElementById('screen5-bg-video') as HTMLVideoElement | null;
    const s6Vid = document.getElementById('screen6-bg-video') as HTMLVideoElement | null;
    const s7Vid = document.getElementById('screen7-bg-video') as HTMLVideoElement | null;

    if (isAudioUnlocked && !globalMuted) {
      setGlobalMuted(true);
      [hVid, s3Vid, s4Vid, s5Vid, s6Vid, s7Vid].forEach((v) => {
        if (v) v.muted = true;
      });
    } else {
      setGlobalMuted(false);
      setIsAudioUnlocked(true);
      if (hVid) {
        hVid.muted = false;
        hVid.volume = 0.85;
        hVid.play().catch(() => {});
      }
      const activeCarVid =
        activeZone === 'mazda-rx7'
          ? s7Vid
          : activeZone === 'honda-nsx'
          ? s6Vid
          : activeZone === 'skyline-gtr34'
          ? s5Vid
          : activeZone === 'silvia-s13'
          ? s4Vid
          : activeZone === 'supra-mk4'
          ? s3Vid
          : null;

      [s3Vid, s4Vid, s5Vid, s6Vid, s7Vid].forEach((v) => {
        if (v && v !== activeCarVid) v.muted = true;
      });

      if (activeCarVid) {
        activeCarVid.muted = false;
        activeCarVid.volume = 0.7;
        activeCarVid.play().catch(() => {});
      }
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    pointerX.set((e.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const soundActive = isAudioUnlocked && !globalMuted;

  const zoneLabelMap: Record<ActiveAudioZone, string> = {
    'hero-only': 'HERO SOUND ON',
    'supra-mk4': 'HERO + SUPRA MK4 (70%)',
    'silvia-s13': 'HERO + SILVIA S13 (70%)',
    'skyline-gtr34': 'HERO + SKYLINE R34 (70%)',
    'honda-nsx': 'HERO + HONDA NSX (70%)',
    'mazda-rx7': 'HERO + MAZDA RX-7 (70%)',
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Hero JDM Collection"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full aspect-[16/10] sm:aspect-auto sm:min-h-[100svh] overflow-hidden bg-black text-[#F5F0F0] flex flex-col items-center justify-center pt-10 sm:pt-20 pb-4 sm:pb-8 select-none"
    >
      {/* FULL-BLEED HERO BACKGROUND VIDEO (Fills container tightly on mobile & desktop) */}
      <div className="absolute inset-0 z-0 bg-black">
        <video
          ref={videoRef}
          id="hero-bg-video"
          src={garageConfig.heroVideo}
          poster={garageConfig.heroBackground}
          autoPlay
          loop
          playsInline
          preload="auto"
          className="w-full h-full object-cover object-center"
        />

        {/* 30% Black Transparent Overlay */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Seamless Top & Bottom Black Gradients (Compact on mobile so there is zero big gap) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-10 sm:h-28 bg-gradient-to-b from-black/80 to-transparent z-10 pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-12 sm:h-48 bg-gradient-to-t from-black via-black/70 to-transparent z-10 pointer-events-none"
      />

      {/* CENTER 3D EXTRUDED + LETTER FLIP TYPOGRAPHY (Scaled to fit video on mobile) */}
      <div className="relative z-20 max-w-5xl w-full mx-auto px-3 sm:px-6 text-center perspective-1000">
        <motion.div
          style={{
            rotateX: prefersReducedMotion ? 0 : titleRotateX,
            rotateY: prefersReducedMotion ? 0 : titleRotateY,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Subtitle with Letter Flip */}
          <div className="mb-1 sm:mb-3">
            <LetterFlipText
              as="p"
              text={`WELCOME TO ${garageConfig.collectionName}`}
              staggerDelay={0.025}
              letterClassName="text-extrude-subtitle"
              className="text-[8px] sm:text-sm font-mono font-extrabold tracking-[0.16em] sm:tracking-[0.34em] uppercase"
            />
          </div>

          {/* 3D Extruded Headline with Letter Flip: LEGENDS NEVER DIE */}
          <h1 className="font-racing font-black uppercase tracking-[0.04em] sm:tracking-[0.07em] text-3xl sm:text-8xl lg:text-9xl leading-none mb-1.5 sm:mb-5 flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-5 gap-y-1">
            <LetterFlipText
              text="LEGENDS NEVER"
              staggerDelay={0.035}
              letterClassName="text-extrude-white"
            />
            <LetterFlipText
              text="DIE"
              initialDelay={0.42}
              staggerDelay={0.045}
              letterClassName="text-extrude-crimson"
            />
          </h1>

          {/* Tagline */}
          <p className="text-[10px] sm:text-lg font-semibold text-extrude-subtitle max-w-xs sm:max-w-xl mx-auto mb-3 sm:mb-8">
            {garageConfig.tagline}
          </p>
        </motion.div>

        {/* Primary CTA Button: EXPLORE COLLECTION (Compact on mobile, large on desktop) */}
        <div className="flex items-center justify-center">
          <MagneticButton
            href="#koleksi"
            className="inline-flex items-center gap-1.5 sm:gap-3 px-4 py-1.5 sm:px-9 sm:py-4 rounded-xl sm:rounded-2xl bg-[#8A0303] hover:bg-[#B30B0B] active:bg-[#E11D2E] text-[#F5F0F0] font-racing font-black text-xs sm:text-xl tracking-widest uppercase shadow-[0_3px_0_#3B0101,0_8px_18px_rgba(0,0,0,0.85)] sm:shadow-[0_6px_0_#3B0101,0_15px_35px_rgba(0,0,0,0.85)] border border-[#E11D2E]/60 transition-all duration-200 group"
          >
            <span>EXPLORE COLLECTION</span>
            <ArrowRight className="w-3.5 h-3.5 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
          </MagneticButton>
        </div>
      </div>

      {/* Global Floating Video Sound Status Pill (Bottom-Right) */}
      <button
        type="button"
        onClick={toggleSound}
        aria-label={soundActive ? 'Matikan suara video' : 'Nyalakan suara video'}
        className="fixed bottom-3 right-3 sm:bottom-5 sm:right-5 z-[85] flex items-center gap-1.5 sm:gap-2 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-full bg-[#120708]/90 hover:bg-[#8A0303]/90 backdrop-blur-xl border border-[#8A0303]/60 shadow-[0_10px_30px_rgba(0,0,0,0.85)] text-[#F5F0F0] transition-all select-none"
      >
        <div className="flex items-end gap-0.5 h-2.5 sm:h-3" aria-hidden="true">
          {[0, 1, 2, 3].map((bar) => (
            <span
              key={bar}
              className={`w-0.5 rounded-full bg-[#E11D2E] transition-all duration-200 ${
                soundActive ? 'animate-pulse' : 'h-1 opacity-40'
              }`}
              style={{
                height: soundActive ? `${4 + ((bar * 3) % 7)}px` : '3px',
                animationDelay: `${bar * 120}ms`,
              }}
            />
          ))}
        </div>
        <span className="text-[8px] sm:text-[11px] font-mono font-bold tracking-wider uppercase text-[#F5F0F0]">
          {soundActive ? zoneLabelMap[activeZone] : 'MUTED'}
        </span>
        {soundActive ? (
          <Volume2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#E11D2E]" />
        ) : (
          <VolumeX className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#B8A9A9]" />
        )}
      </button>
    </section>
  );
}
