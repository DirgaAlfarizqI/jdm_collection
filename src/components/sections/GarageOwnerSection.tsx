import { garageConfig } from '../../data/cars';
import LetterFlipText from '../ui/LetterFlipText';

/**
 * SCREEN 03: EMPTY FULLSCREEN VIDEO SHOWCASE — TOYOTA SUPRA MK4 (Responsive Mobile & Desktop)
 */
export default function GarageOwnerSection() {
  return (
    <section
      id="garasi"
      aria-label="Layar 3 Toyota Supra MK4"
      className="relative min-h-[65svh] sm:min-h-[100svh] w-full overflow-hidden bg-black flex flex-col items-center justify-center px-4 py-16 sm:py-0 select-none"
    >
      {/* FULLSCREEN VIDEO: SUPRA MK4 (Adaptive full-frame on mobile so car is never cropped out) */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center bg-black">
        <video
          id="screen3-bg-video"
          src={garageConfig.screen3Video}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-contain sm:object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/25" />
        {/* Deep Seamless Top & Bottom Black Gradients */}
        <div className="absolute inset-x-0 top-0 h-28 sm:h-56 bg-gradient-to-b from-black via-black/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 sm:h-56 bg-gradient-to-t from-black via-black/85 to-transparent" />
      </div>

      {/* CLEAN CAR NAME DISPLAY ONLY (LETTER FLIP + 3D EXTRUDE) */}
      <div className="relative z-10 max-w-5xl w-full mx-auto px-2 sm:px-4 text-center">
        <div className="mb-2 sm:mb-3">
          <LetterFlipText
            as="p"
            text="JZA80 // 2JZ-GTE TWIN TURBO"
            staggerDelay={0.025}
            letterClassName="text-extrude-subtitle"
            className="text-[10px] sm:text-sm font-mono font-extrabold tracking-[0.18em] sm:tracking-[0.35em] uppercase"
          />
        </div>

        <h2 className="font-racing font-black uppercase tracking-[0.04em] sm:tracking-[0.07em] text-4xl xs:text-5xl sm:text-8xl lg:text-9xl leading-[1.05] sm:leading-none flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-5 gap-y-1.5">
          <LetterFlipText
            text="TOYOTA SUPRA"
            staggerDelay={0.035}
            letterClassName="text-extrude-white"
          />
          <LetterFlipText
            text="MK4"
            initialDelay={0.38}
            staggerDelay={0.045}
            letterClassName="text-extrude-crimson"
          />
        </h2>
      </div>
    </section>
  );
}
