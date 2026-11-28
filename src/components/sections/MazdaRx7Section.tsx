import { garageConfig } from '../../data/cars';
import LetterFlipText from '../ui/LetterFlipText';

/**
 * SCREEN 07: MAZDA RX-7 (FD3S) VIDEO SHOWCASE + FINAL CREDIT
 * - On Mobile: aspect-[16/10] so there is zero empty black space and text fits neatly inside the video
 * - Plays "./video/mazda_rx7.mp4" at 70% volume when in view
 * - Displays "made by Dirga Alfarizq Ilhamsyah| Informatics Students" at the bottom
 */
export default function MazdaRx7Section() {
  return (
    <section
      id="screen-rx7"
      aria-label="Layar 7 Mazda RX7"
      className="relative w-full aspect-[16/10] sm:aspect-auto sm:min-h-[100svh] overflow-hidden bg-black flex flex-col items-center justify-between py-3 sm:py-14 px-3 sm:px-6 select-none"
    >
      {/* FULLSCREEN VIDEO: MAZDA RX-7 */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-black">
        <video
          id="screen7-bg-video"
          src={garageConfig.screen7Video}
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

      {/* Top Spacer */}
      <div />

      {/* CLEAN CAR NAME DISPLAY ONLY (LETTER FLIP + 3D EXTRUDE) */}
      <div className="relative z-10 max-w-6xl w-full mx-auto text-center my-auto">
        <div className="mb-1 sm:mb-3">
          <LetterFlipText
            as="p"
            text="FD3S // 13B-REW TWIN-ROTOR ROTARY"
            staggerDelay={0.025}
            letterClassName="text-extrude-subtitle"
            className="text-[8px] sm:text-sm font-mono font-extrabold tracking-[0.16em] sm:tracking-[0.35em] uppercase"
          />
        </div>

        <h2 className="font-racing font-black uppercase tracking-[0.04em] sm:tracking-[0.07em] text-3xl sm:text-8xl lg:text-9xl leading-none flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-5 gap-y-1">
          <LetterFlipText
            text="MAZDA"
            staggerDelay={0.035}
            letterClassName="text-extrude-white"
          />
          <LetterFlipText
            text="RX7"
            initialDelay={0.25}
            staggerDelay={0.045}
            letterClassName="text-extrude-crimson"
          />
        </h2>
      </div>

      {/* BOTTOM SMALL CREDIT TEXT ON FINAL SCREEN (SCREEN 7) */}
      <div className="relative z-10 text-center px-2">
        <p className="text-[8px] sm:text-sm font-mono font-semibold tracking-[0.1em] sm:tracking-[0.2em] text-[#F5F0F0]/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
          made by Dirga Alfarizq Ilhamsyah| Informatics Students
        </p>
      </div>
    </section>
  );
}
