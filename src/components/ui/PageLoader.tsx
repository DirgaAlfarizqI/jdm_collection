import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gauge } from 'lucide-react';
import { garageConfig } from '../../data/cars';

interface PageLoaderProps {
  onComplete: () => void;
}

/**
 * JDM Digital Speedometer & 9,000 RPM Tachometer Page Loader
 * Speed climbs from 000 to 299 KM/H in ~0.85s then wipes out.
 */
export default function PageLoader({ onComplete }: PageLoaderProps) {
  const [speed, setSpeed] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsVisible(false);
      onComplete();
      return;
    }

    const interval = setInterval(() => {
      setSpeed((prev) => {
        if (prev >= 299) {
          clearInterval(interval);
          setTimeout(() => {
            setIsVisible(false);
            setTimeout(onComplete, 380);
          }, 180);
          return 299;
        }
        const step = prev < 180 ? 29 : 19;
        return Math.min(299, prev + step);
      });
    }, 45);

    return () => clearInterval(interval);
  }, [onComplete]);

  const rpmPercentage = Math.min(100, Math.round((speed / 299) * 100));
  const gear = speed < 60 ? 1 : speed < 120 ? 2 : speed < 180 ? 3 : speed < 235 ? 4 : speed < 275 ? 5 : 6;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] bg-[#0A0405] flex flex-col items-center justify-center px-6 select-none overflow-hidden"
        >
          {/* Ambient Blood-Red Redline Glow */}
          <div className="absolute w-96 h-96 rounded-full bg-[#8A0303]/30 blur-[130px] pointer-events-none" />

          <div className="relative flex flex-col items-center max-w-md w-full p-8 rounded-3xl bg-[#120708]/90 border border-[#8A0303]/45 shadow-[0_0_60px_rgba(138,3,3,0.35)]">
            {/* Top Garage Crest */}
            <div className="w-full flex items-center justify-between text-xs font-mono text-[#B8A9A9] mb-4">
              <span className="inline-flex items-center gap-1.5 text-[#E11D2E] font-bold">
                <Gauge className="w-4 h-4" />
                {garageConfig.collectionName}
              </span>
              <span>{garageConfig.collectionTag}</span>
            </div>

            {/* Segmented JDM 9,000 RPM Shift Light Bar */}
            <div className="w-full grid grid-cols-12 gap-1.5 mb-6">
              {Array.from({ length: 12 }).map((_, idx) => {
                const threshold = ((idx + 1) / 12) * 100;
                const active = rpmPercentage >= threshold;
                const isRedline = idx >= 9;
                return (
                  <div
                    key={idx}
                    className={`h-2.5 rounded-sm transition-all duration-75 ${
                      active
                        ? isRedline
                          ? 'bg-[#E11D2E] shadow-[0_0_10px_#E11D2E]'
                          : 'bg-[#F5F0F0]'
                        : 'bg-[#261012]'
                    }`}
                  />
                );
              })}
            </div>

            {/* Digital Speedometer Readout & Gear Indicator */}
            <div className="flex items-baseline justify-center gap-4 my-1">
              <div className="flex flex-col items-center mr-2">
                <span className="text-[10px] font-mono text-[#B8A9A9]">GEAR</span>
                <span className="w-9 h-10 rounded-lg bg-[#8A0303]/30 border border-[#E11D2E]/60 flex items-center justify-center font-racing font-black text-2xl text-[#E11D2E]">
                  {gear}
                </span>
              </div>

              <span className="font-racing font-black text-7xl sm:text-8xl tracking-wider text-[#F5F0F0] tabular-nums drop-shadow-[0_0_24px_rgba(225,29,46,0.75)]">
                {String(speed).padStart(3, '0')}
              </span>

              <div className="flex flex-col items-start">
                <span className="font-mono font-bold text-sm text-[#E11D2E]">KM/H</span>
                <span className="text-[10px] font-mono text-[#B8A9A9]">
                  {Math.round(1200 + (speed / 299) * 7800)} RPM
                </span>
              </div>
            </div>

            {/* Bottom Telemetry Status */}
            <div className="w-full flex justify-between items-center mt-5 pt-3 border-t border-[#261012] text-[11px] font-mono text-[#B8A9A9]">
              <span>BOOST: {(0.4 + (speed / 299) * 1.4).toFixed(2)} BAR</span>
              <span className="text-[#E11D2E] font-bold">
                {speed >= 260 ? '● V-SPEC REDLINE' : 'WARMING UP...'}
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
