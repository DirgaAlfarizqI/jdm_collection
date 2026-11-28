import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowRight, ChevronDown, Volume2, VolumeX } from 'lucide-react';
import { garageConfig } from '../../data/cars';
import { useDeviceCapability } from '../../hooks/useDeviceCapability';
import MagneticButton from '../ui/MagneticButton';
import LetterFlipText from '../ui/LetterFlipText';

type ActiveAudioZone = 'hero-only' | 'supra-mk4' | 'silvia-s13' | 'skyline-gtr34';

/**
 * CLEAN & CINEMATIC JDM HERO SECTION WITH LETTER FLIP 3D TEXT & CONTINUOUS HERO AUDIO
 * Audio Rules requested by user:
 * 1. Hero sound ALWAYS keeps playing continuously across ALL screens (even when scrolling down).
 * 2. Screen 2 video sound is disabled (0%).
 * 3. When user enters Screen 3 (Supra MK4), Screen 4 (Silvia S13), or Screen 5 (Skyline GTR34),
 *    that screen's car sound plays at 70% power alongside the continuous Hero soundtrack!
 */
export default function Hero() {
  const { prefersReducedMotion } = useDeviceCapability();
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [isAudioUnlocked, setIsAudioUnlocked] = useState(false);
  const [globalMuted, setGlobalMuted] = useState(false);
  const [activeZone, setActiveZone] = useState<ActiveAudioZone>('hero-only');

  // Subtle background & 3D Extrude Text mouse parallax
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 22 });

  const bgParallaxX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const bgParallaxY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  // 3D Extruded Title Perspective Rotation
  const titleRotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const titleRotateY = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const textScrollOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const textScrollY = useTransform(scrollYProgress, [0, 0.6], [0, -50]);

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
    });

    // Determine which screen (3, 4, or 5) the user is currently in
    const detectCurrentZone = (): ActiveAudioZone => {
      const vh = window.innerHeight;
      const triggerLine = vh * 0.55;

      const s5 = document.getElementById('kontak');
      const s4 = document.getElementById('sejarah');
      const s3 = document.getElementById('garasi');

      if (s5 && s5.getBoundingClientRect().top <= triggerLine) {
        return 'skyline-gtr34';
      }
      if (s4 && s4.getBoundingClientRect().top <= triggerLine) {
        return 'silvia-s13';
      }
      if (s3 && s3.getBoundingClientRect().top <= triggerLine) {
        return 'supra-mk4';
      }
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
        if (vids.hero) vids.hero.muted = true;
        if (vids.supra) vids.supra.muted = true;
        if (vids.silvia) vids.silvia.muted = true;
        if (vids.skyline) vids.skyline.muted = true;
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

      // 2. SCREENS 3, 4, 5 PLAY THEIR ENGINE/CAR SOUND AT 70% WHEN USER ENTERS THEIR AREA
      const overlayCars: { key: ActiveAudioZone; el: HTMLVideoElement | null }[] = [
        { key: 'supra-mk4', el: vids.supra },
        { key: 'silvia-s13', el: vids.silvia },
        { key: 'skyline-gtr34', el: vids.skyline },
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

      // Always start Hero video with sound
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

    // 1. Attempt immediate playback on load
    tryUnlockAudio();

    // 2. Unlock on first slight gesture
    unlockEvents.forEach((evt) => {
      window.addEventListener(evt, tryUnlockAudio, { passive: true });
    });

    // 3. Keep Hero playing & trigger 70% car sound on Screens 3, 4, 5 when scrolling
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

    if (isAudioUnlocked && !globalMuted) {
      setGlobalMuted(true);
      [hVid, s3Vid, s4Vid, s5Vid].forEach((v) => {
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
        activeZone === 'skyline-gtr34'
          ? s5Vid
          : activeZone === 'silvia-s13'
          ? s4Vid
          : activeZone === 'supra-mk4'
          ? s3Vid
          : null;

      [s3Vid, s4Vid, s5Vid].forEach((v) => {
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
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      aria-label="Hero JDM Collection"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[65svh] sm:min-h-[100svh] w-full overflow-hidden bg-black text-[#F5F0F0] flex flex-col justify-between pt-20 sm:pt-24 pb-6 sm:pb-8 select-none"
    >
      {/* FULL-BLEED HERO BACKGROUND VIDEO (Adaptive uncropped widescreen on mobile + ambient blur fill, full cover on laptop) */}
      <motion.div
        style={{
          x: prefersReducedMotion ? 0 : bgParallaxX,
          y: prefersReducedMotion ? 0 : bgParallaxY,
          scale: 1.03,
          willChange: 'transform',
        }}
        className="absolute inset-0 z-0 flex items-center justify-center bg-black"
      >
        {/* Mobile ambient blurred backdrop so top/bottom blend seamlessly with video colors */}
        <img
          src={garageConfig.heroBackground}
          alt=""
          aria-hidden="true"
          className="sm:hidden absolute inset-0 w-full h-full object-cover blur-2xl opacity-45 scale-110"
        />

        <video
          ref={videoRef}
          id="hero-bg-video"
          src={garageConfig.heroVideo}
          poster={garageConfig.heroBackground}
          autoPlay
          loop
          playsInline
          preload="auto"
          className="relative w-full h-full object-contain sm:object-cover object-center"
        />

        {/* 30% Black Transparent Overlay (25-35% range) */}
        <div className="absolute inset-0 bg-black/30" />
      </motion.div>

      {/* Deep Seamless Black Gradient at Bottom Edge */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-36 sm:h-56 bg-gradient-to-t from-black via-black/80 to-transparent z-10 pointer-events-none"
      />

      {/* Top Spacer */}
      <div />

      {/* CENTER 3D EXTRUDED + LETTER FLIP TYPOGRAPHY & EXPLORE COLLECTION BUTTON */}
      <motion.div
        style={{
          y: prefersReducedMotion ? 0 : textScrollY,
          opacity: prefersReducedMotion ? 1 : textScrollOpacity,
          willChange: 'transform, opacity',
        }}
        className="relative z-20 max-w-5xl w-full mx-auto px-4 sm:px-6 text-center my-auto perspective-1000"
      >
        <motion.div
          style={{
            rotateX: prefersReducedMotion ? 0 : titleRotateX,
            rotateY: prefersReducedMotion ? 0 : titleRotateY,
            transformStyle: 'preserve-3d',
          }}
        >
          {/* Subtitle with Letter Flip */}
          <div className="mb-2 sm:mb-3">
            <LetterFlipText
              as="p"
              text={`WELCOME TO ${garageConfig.collectionName}`}
              staggerDelay={0.025}
              letterClassName="text-extrude-subtitle"
              className="text-[10px] sm:text-sm font-mono font-extrabold tracking-[0.18em] sm:tracking-[0.34em] uppercase"
            />
          </div>

          {/* 3D Extruded Giant Headline with Letter Flip: LEGENDS NEVER DIE */}
          <h1 className="font-racing font-black uppercase tracking-[0.04em] sm:tracking-[0.07em] text-5xl xs:text-6xl sm:text-8xl lg:text-9xl leading-[1.02] sm:leading-[0.95] mb-4 sm:mb-6 flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-5 gap-y-1.5">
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

          {/* 3D Extruded Tagline */}
          <p className="text-xs sm:text-lg font-semibold text-extrude-subtitle max-w-md sm:max-w-xl mx-auto mb-7 sm:mb-9 px-2">
            {garageConfig.tagline}
          </p>
        </motion.div>

        {/* Primary CTA Button: EXPLORE COLLECTION */}
        <div className="flex items-center justify-center">
          <MagneticButton
            href="#koleksi"
            className="inline-flex items-center gap-2.5 sm:gap-3 px-6 sm:px-9 py-3.5 sm:py-4 rounded-2xl bg-[#8A0303] hover:bg-[#B30B0B] active:bg-[#E11D2E] text-[#F5F0F0] font-racing font-black text-base sm:text-xl tracking-widest uppercase shadow-[0_5px_0_#3B0101,0_12px_28px_rgba(0,0,0,0.85)] sm:shadow-[0_6px_0_#3B0101,0_15px_35px_rgba(0,0,0,0.85)] active:translate-y-1 border border-[#E11D2E]/60 transition-all duration-200 group"
          >
            <span>EXPLORE COLLECTION</span>
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
          </MagneticButton>
        </div>
      </motion.div>

      {/* Minimal Scroll Down Indicator & Global Video Sound Status Pill */}
      <div className="relative z-20 flex items-center justify-center">
        <a
          href="#koleksi"
          aria-label="Jelajahi Koleksi Mobil JDM"
          className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-black/50 backdrop-blur-sm border border-[#F5F0F0]/25 text-[#F5F0F0] hover:bg-[#8A0303] hover:border-[#E11D2E] transition-colors animate-bounce"
        >
          <ChevronDown className="w-4 h-4" />
        </a>

        {/* Minimal Video Sound Indicator Pill (Bottom-Right, compact on mobile) */}
        <button
          type="button"
          onClick={toggleSound}
          aria-label={soundActive ? 'Matikan suara video' : 'Nyalakan suara video'}
          className="fixed bottom-3.5 right-3.5 sm:bottom-5 sm:right-5 z-[85] flex items-center gap-2 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full bg-[#120708]/90 hover:bg-[#8A0303]/90 backdrop-blur-xl border border-[#8A0303]/60 shadow-[0_10px_30px_rgba(0,0,0,0.85)] text-[#F5F0F0] transition-all select-none"
        >
          <div className="flex items-end gap-0.5 h-3" aria-hidden="true">
            {[0, 1, 2, 3].map((bar) => (
              <span
                key={bar}
                className={`w-0.5 rounded-full bg-[#E11D2E] transition-all duration-200 ${
                  soundActive ? 'animate-pulse' : 'h-1 opacity-40'
                }`}
                style={{
                  height: soundActive ? `${5 + ((bar * 4) % 8)}px` : '3px',
                  animationDelay: `${bar * 120}ms`,
                }}
              />
            ))}
          </div>
          <span className="text-[9px] sm:text-[11px] font-mono font-bold tracking-wider uppercase text-[#F5F0F0]">
            {soundActive ? zoneLabelMap[activeZone] : 'MUTED'}
          </span>
          {soundActive ? (
            <Volume2 className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#E11D2E]" />
          ) : (
            <VolumeX className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#B8A9A9]" />
          )}
        </button>
      </div>
    </section>
  );
}
