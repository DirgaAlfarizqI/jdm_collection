import { garageConfig } from '../../data/cars';
import LetterFlipText from '../ui/LetterFlipText';

/**
 * SCREEN 05: EMPTY FULLSCREEN VIDEO SHOWCASE — NISSAN SKYLINE GT-R R34
 * - Only displays the car name using 3D Letter Flip animation
 * - Bottom small credit text: "made by Dirga Alfarizq Ilhamsyah| Informatics Students"
 * - Plays "./video/skyline_gtr34.mp4" at 70% volume when visitor enters Screen 5 (while Hero audio continues)
 */
export default function ContactForm() {
  return (
    <section
      id="kontak"
      aria-label="Layar 5 Nissan Skyline GTR34"
      className="relative min-h-screen w-full overflow-hidden bg-black flex flex-col items-center justify-between py-16 select-none"
    >
      {/* FULLSCREEN VIDEO: NISSAN SKYLINE GT-R R34 */}
      <div className="absolute inset-0 z-0 pointer-events-none">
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
        {/* Deep Seamless Top & Bottom Black Gradients */}
        <div className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-black via-black/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-black via-black/85 to-transparent" />
      </div>

      {/* Top Spacer */}
      <div />

      {/* CLEAN CAR NAME DISPLAY ONLY (LETTER FLIP + 3D EXTRUDE) */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 text-center my-auto">
        <div className="mb-3">
          <LetterFlipText
            as="p"
            text="BNR34 // RB26DETT V-SPEC GODZILLA"
            staggerDelay={0.025}
            letterClassName="text-extrude-subtitle"
            className="text-xs sm:text-sm font-mono font-extrabold tracking-[0.35em] uppercase"
          />
        </div>

        <h2 className="font-racing font-black uppercase tracking-[0.07em] text-6xl sm:text-8xl lg:text-9xl leading-none flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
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

      {/* BOTTOM SMALL CREDIT TEXT ON SCREEN 5 */}
      <div className="relative z-10 text-center px-4">
        <p className="text-xs sm:text-sm font-mono font-semibold tracking-[0.2em] text-[#F5F0F0]/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
          made by Dirga Alfarizq Ilhamsyah| Informatics Students
        </p>
      </div>
    </section>
  );
}
