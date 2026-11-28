import { motion } from 'framer-motion';

interface SkidMarksProps {
  cycleKey: number;
  reducedMotion: boolean;
}

/**
 * Progressive SVG Drift Tire Skid Marks (stroke-dashoffset),
 * White-Crimson Tire Smoke plumes, and drift friction sparks.
 * Synchronized with Left Car (0.6s) and Right Car (0.9s) entry.
 */
export default function SkidMarks({ cycleKey, reducedMotion }: SkidMarksProps) {
  return (
    <div
      key={`skid-${cycleKey}`}
      aria-hidden="true"
      className="absolute inset-x-0 bottom-0 h-[36%] pointer-events-none select-none z-10 overflow-hidden"
    >
      {/* Curved Asphalt Tire Skid Marks SVG */}
      <svg
        viewBox="0 0 1920 380"
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <defs>
          <linearGradient id="skidLeftGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#050202" stopOpacity="0.1" />
            <stop offset="45%" stopColor="#050202" stopOpacity="0.85" />
            <stop offset="85%" stopColor="#8A0303" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#050202" stopOpacity="0.9" />
          </linearGradient>
          <linearGradient id="skidRightGrad" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#050202" stopOpacity="0.1" />
            <stop offset="45%" stopColor="#050202" stopOpacity="0.85" />
            <stop offset="85%" stopColor="#8A0303" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#050202" stopOpacity="0.9" />
          </linearGradient>
        </defs>

        {/* LEFT CAR DUAL TIRE TRACKS (0.6s -> 2.3s) using explicit stroke-dashoffset */}
        <motion.path
          d="M -120,310 Q 240,175 640,255"
          fill="none"
          stroke="url(#skidLeftGrad)"
          strokeWidth="18"
          strokeLinecap="round"
          strokeDasharray="1000"
          initial={{ strokeDashoffset: reducedMotion ? 0 : 1000, opacity: reducedMotion ? 0.85 : 0 }}
          animate={{ strokeDashoffset: 0, opacity: 0.85 }}
          transition={{ duration: 1.5, delay: 0.62, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d="M -140,348 Q 220,215 615,292"
          fill="none"
          stroke="url(#skidLeftGrad)"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray="1000"
          initial={{ strokeDashoffset: reducedMotion ? 0 : 1000, opacity: reducedMotion ? 0.75 : 0 }}
          animate={{ strokeDashoffset: 0, opacity: 0.75 }}
          transition={{ duration: 1.55, delay: 0.66, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* RIGHT CAR DUAL TIRE TRACKS (0.9s -> 2.5s) using explicit stroke-dashoffset */}
        <motion.path
          d="M 2040,310 Q 1680,175 1280,255"
          fill="none"
          stroke="url(#skidRightGrad)"
          strokeWidth="18"
          strokeLinecap="round"
          strokeDasharray="1000"
          initial={{ strokeDashoffset: reducedMotion ? 0 : 1000, opacity: reducedMotion ? 0.85 : 0 }}
          animate={{ strokeDashoffset: 0, opacity: 0.85 }}
          transition={{ duration: 1.5, delay: 0.92, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.path
          d="M 2060,348 Q 1700,215 1305,292"
          fill="none"
          stroke="url(#skidRightGrad)"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray="1000"
          initial={{ strokeDashoffset: reducedMotion ? 0 : 1000, opacity: reducedMotion ? 0.75 : 0 }}
          animate={{ strokeDashoffset: 0, opacity: 0.75 }}
          transition={{ duration: 1.55, delay: 0.96, ease: [0.16, 1, 0.3, 1] }}
        />
      </svg>

      {/* DRIFT TIRE SMOKE & SPARKS (Only animated when reducedMotion is false) */}
      {!reducedMotion && (
        <>
          {/* Left Car White-Crimson Tire Smoke Plumes */}
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={`smoke-l-${i}`}
              initial={{ opacity: 0, scale: 0.4, x: -60, y: 20 }}
              animate={{
                opacity: [0, 0.55, 0.25, 0],
                scale: [0.5, 1.45, 2.1],
                x: [0, 90 + i * 35, 150 + i * 45],
                y: [10, -18 - i * 8, -38],
              }}
              transition={{
                duration: 2.1,
                delay: 0.75 + i * 0.18,
                ease: 'easeOut',
              }}
              className="absolute bottom-10 left-[6%] sm:left-[12%] w-32 h-24 rounded-full bg-gradient-to-tr from-[#8A0303]/40 via-[#F5F0F0]/25 to-transparent blur-2xl"
            />
          ))}

          {/* Right Car White-Crimson Tire Smoke Plumes */}
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={`smoke-r-${i}`}
              initial={{ opacity: 0, scale: 0.4, x: 60, y: 20 }}
              animate={{
                opacity: [0, 0.55, 0.25, 0],
                scale: [0.5, 1.45, 2.1],
                x: [0, -90 - i * 35, -150 - i * 45],
                y: [10, -18 - i * 8, -38],
              }}
              transition={{
                duration: 2.1,
                delay: 1.05 + i * 0.18,
                ease: 'easeOut',
              }}
              className="absolute bottom-10 right-[6%] sm:right-[12%] w-32 h-24 rounded-full bg-gradient-to-tl from-[#8A0303]/40 via-[#F5F0F0]/25 to-transparent blur-2xl"
            />
          ))}

          {/* Friction Sparks under tires */}
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.span
              key={`spark-l-${i}`}
              initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
              animate={{
                opacity: [0, 1, 0],
                x: [-20, -70 - i * 18],
                y: [0, -15 - (i % 3) * 12],
                scale: [0.5, 1.2, 0],
              }}
              transition={{ duration: 0.75, delay: 1.1 + i * 0.12 }}
              className="absolute bottom-16 left-[20%] w-1.5 h-1.5 rounded-full bg-[#F5F0F0] shadow-[0_0_10px_#E11D2E]"
            />
          ))}

          {[0, 1, 2, 3, 4].map((i) => (
            <motion.span
              key={`spark-r-${i}`}
              initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
              animate={{
                opacity: [0, 1, 0],
                x: [20, 70 + i * 18],
                y: [0, -15 - (i % 3) * 12],
                scale: [0.5, 1.2, 0],
              }}
              transition={{ duration: 0.75, delay: 1.4 + i * 0.12 }}
              className="absolute bottom-16 right-[20%] w-1.5 h-1.5 rounded-full bg-[#F5F0F0] shadow-[0_0_10px_#E11D2E]"
            />
          ))}
        </>
      )}
    </div>
  );
}
