import { garageConfig } from '../../data/cars';
import LetterFlipText from '../ui/LetterFlipText';

/**
 * SCREEN 04: NISSAN SILVIA S13 VIDEO SHOWCASE
 * - On Mobile: aspect-[16/10] so there is zero empty black space and text fits neatly inside the video
 * - Plays "./video/silvia_s13.mp4" at 70% volume when in view
 */
export default function JdmHistorySection() {
  return (
    <section
      id="sejarah"
      aria-label="Layar 4 Nissan Silvia S13"
      className="relative w-full aspect-[16/10] sm:aspect-auto sm:min-h-[100svh] overflow-hidden bg-black flex flex-col items-center justify-center px-3 sm:px-6 select-none"
    >
      {/* FULLSCREEN VIDEO: NISSAN SILVIA S13 */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-black">
        <video
          id="screen4-bg-video"
          src={garageConfig.screen4Video}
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
      <div className="relative z-10 max-w-5xl w-full mx-auto text-center">
        <div className="mb-1 sm:mb-3">
          <LetterFlipText
            as="p"
            text="PS13 // SR20DET TOUGE DRIFT"
            staggerDelay={0.025}
            letterClassName="text-extrude-subtitle"
            className="text-[8px] sm:text-sm font-mono font-extrabold tracking-[0.16em] sm:tracking-[0.35em] uppercase"
          />
        </div>

        <h2 className="font-racing font-black uppercase tracking-[0.04em] sm:tracking-[0.07em] text-3xl sm:text-8xl lg:text-9xl leading-none flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-5 gap-y-1">
          <LetterFlipText
            text="NISSAN SILVIA"
            staggerDelay={0.035}
            letterClassName="text-extrude-white"
          />
          <LetterFlipText
            text="S13"
            initialDelay={0.4}
            staggerDelay={0.045}
            letterClassName="text-extrude-crimson"
          />
        </h2>
      </div>
    </section>
  );
}
