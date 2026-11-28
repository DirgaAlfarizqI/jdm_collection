import { garageConfig } from '../../data/cars';
import LetterFlipText from '../ui/LetterFlipText';

/**
 * SCREEN 05: EMPTY FULLSCREEN VIDEO SHOWCASE — NISSAN SKYLINE GT-R R34 (Responsive Mobile & Desktop)
 */
export default function ContactForm() {
  return (
    <section
      id="kontak"
      aria-label="Layar 5 Nissan Skyline GTR34"
      className="relative min-h-[65svh] sm:min-h-[100svh] w-full overflow-hidden bg-black flex flex-col items-center justify-between pt-14 pb-14 sm:py-16 px-4 select-none"
    >
      {/* FULLSCREEN VIDEO: NISSAN SKYLINE GT-R R34 (Adaptive full-frame on mobile so car is never cropped out) */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center bg-black">
        <video
          id="screen5-bg-video"
          src={garageConfig.screen5Video}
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

      {/* Top Spacer */}
      <div />

      {/* CLEAN CAR NAME DISPLAY ONLY (LETTER FLIP + 3D EXTRUDE) */}
      <div className="relative z-10 max-w-6xl w-full mx-auto px-2 sm:px-4 text-center my-auto">
        <div className="mb-2 sm:mb-3">
          <LetterFlipText
            as="p"
            text="BNR34 // RB26DETT V-SPEC GODZILLA"
            staggerDelay={0.025}
            letterClassName="text-extrude-subtitle"
            className="text-[10px] sm:text-sm font-mono font-extrabold tracking-[0.16em] sm:tracking-[0.35em] uppercase"
          />
        </div>

        <h2 className="font-racing font-black uppercase tracking-[0.04em] sm:tracking-[0.07em] text-4xl xs:text-5xl sm:text-8xl lg:text-9xl leading-[1.05] sm:leading-none flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-5 gap-y-1.5">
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

      {/* BOTTOM SMALL CREDIT TEXT ON SCREEN 5 (Padded so it never collides with bottom-right audio pill on mobile) */}
      <div className="relative z-10 text-center px-4 pb-8 sm:pb-0">
        <p className="text-[10px] sm:text-sm font-mono font-semibold tracking-[0.12em] sm:tracking-[0.2em] text-[#F5F0F0]/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
          made by Dirga Alfarizq Ilhamsyah| Informatics Students
        </p>
      </div>
    </section>
  );
}
