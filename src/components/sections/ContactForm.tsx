import { garageConfig } from '../../data/cars';
import LetterFlipText from '../ui/LetterFlipText';

/**
 * SCREEN 05: NISSAN SKYLINE GT-R R34 VIDEO SHOWCASE
 * - On Mobile: aspect-[16/10] so there is zero empty black space and text fits neatly inside the video
 * - Plays "./video/skyline_gtr34.mp4" at 70% volume when in view
 */
export default function ContactForm() {
  return (
    <section
      id="kontak"
      aria-label="Layar 5 Nissan Skyline GTR34"
      className="relative w-full aspect-[16/10] sm:aspect-auto sm:min-h-[100svh] overflow-hidden bg-black flex flex-col items-center justify-center px-3 sm:px-6 select-none"
    >
      {/* FULLSCREEN VIDEO: NISSAN SKYLINE GT-R R34 */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-black">
        <video
          id="screen5-bg-video"
          src={garageConfig.screen5Video}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/25" />
        {/* Seamless Top & Bottom Black Gradients */}
        <div className="absolute inset-x-0 top-0 h-12 sm:h-48 bg-gradient-to-b from-black via-black/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-12 sm:h-48 bg-gradient-to-t from-black via-black/70 to-transparent" />
      </div>

      {/* CLEAN CAR NAME DISPLAY ONLY (LETTER FLIP + 3D EXTRUDE) */}
      <div className="relative z-10 max-w-6xl w-full mx-auto text-center">
        <div className="mb-1 sm:mb-3">
          <LetterFlipText
            as="p"
            text="BNR34 // RB26DETT V-SPEC GODZILLA"
            staggerDelay={0.025}
            letterClassName="text-extrude-subtitle"
            className="text-[8px] sm:text-sm font-mono font-extrabold tracking-[0.16em] sm:tracking-[0.35em] uppercase"
          />
        </div>

        <h2 className="font-racing font-black uppercase tracking-[0.04em] sm:tracking-[0.07em] text-3xl sm:text-8xl lg:text-9xl leading-none flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-5 gap-y-1">
          <LetterFlipText
            text="NISSAN SKYLINE"
            staggerDelay={0.035}
            letterClassName="text-extrude-white"
          />
          <LetterFlipText
            text="GTR34"
            initialDelay={0.42}
            staggerDelay={0.045}
            letterClassName="text-extrude-crimson"
          />
        </h2>
      </div>
    </section>
  );
}
