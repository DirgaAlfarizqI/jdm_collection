import { garageConfig } from '../../data/cars';
import LetterFlipText from '../ui/LetterFlipText';

/**
 * SCREEN 02: KOLEKSI MOBIL & SPESIFIKASI VIDEO SHOWCASE
 * - Removed "+ Tambah Mobil & Spesifikasi" button and modal per user request
 * - On Mobile: aspect-[16/10] so the video fills the entire section with ZERO black gap and text sits directly inside the video
 * - Sound is muted so Hero audio continues uninterrupted
 */
export default function CarGrid() {
  return (
    <section
      id="koleksi"
      aria-label="Koleksi Mobil JDM"
      className="relative w-full aspect-[16/10] sm:aspect-auto sm:min-h-[100svh] overflow-hidden bg-black flex flex-col items-center justify-center px-3 sm:px-6 select-none"
    >
      {/* BACKGROUND VIDEO FOR SCREEN 2 */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-black">
        <video
          id="collection-bg-video"
          src={garageConfig.collectionVideo}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/30" />
        {/* Seamless Top & Bottom Black Gradients (Compact on mobile so videos connect tightly) */}
        <div className="absolute inset-x-0 top-0 h-12 sm:h-48 bg-gradient-to-b from-black via-black/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-12 sm:h-48 bg-gradient-to-t from-black via-black/70 to-transparent" />
      </div>

      {/* CLEAN CENTER DISPLAY OVER VIDEO (Scaled proportionately to video on mobile) */}
      <div className="relative z-10 max-w-5xl w-full mx-auto text-center">
        <div className="mb-1 sm:mb-3">
          <LetterFlipText
            as="p"
            text="THE JDM VAULT // TOKYO UNDERGROUND"
            staggerDelay={0.025}
            letterClassName="text-extrude-subtitle"
            className="text-[8px] sm:text-sm font-mono font-extrabold tracking-[0.16em] sm:tracking-[0.35em] uppercase"
          />
        </div>

        <h2 className="font-racing font-black uppercase tracking-[0.04em] sm:tracking-[0.07em] text-2xl sm:text-7xl lg:text-8xl leading-none flex flex-wrap items-center justify-center gap-x-2 sm:gap-x-5 gap-y-1">
          <LetterFlipText
            text="KOLEKSI MOBIL &"
            staggerDelay={0.03}
            letterClassName="text-extrude-white"
          />
          <LetterFlipText
            text="SPESIFIKASI"
            initialDelay={0.35}
            staggerDelay={0.035}
            letterClassName="text-extrude-crimson"
          />
        </h2>
      </div>
    </section>
  );
}
