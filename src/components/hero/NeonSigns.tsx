import { useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioConfig } from '../../config/portfolio';

interface NeonSignsProps {
  cycleKey: number;
  reducedMotion: boolean;
  lightsActive: boolean;
}

/**
 * Tokyo Shuto Expressway Night Backdrop:
 * - Optional HD image (/public/images/tokyo-night.webp) with automatic fallback to SVG skyline
 * - Flickering Katakana & Kanji Neon Signs (ポートフォリオ, ようこそ, 情報工学, 情報)
 * - Japanese Expressway Gantry Sign, Vending Machine (Jidohanbaiki), Chochin Lanterns
 * - Wet Asphalt with crimson/warm-white surface reflections
 */
export default function NeonSigns({
  cycleKey,
  reducedMotion,
  lightsActive,
}: NeonSignsProps) {
  const { jdmHero } = portfolioConfig;
  const [hasBgImage, setHasBgImage] = useState(true);

  return (
    <div
      key={`neon-backdrop-${cycleKey}`}
      className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none select-none"
    >
      {/* 1. Base Blood-Obsidian Night Sky Gradient (#0A0405 -> #120708) */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#070203] via-[#0A0405] to-[#120708]" />

      {/* 2. Optional HD Tokyo Night Image with Dark Crimson Overlay */}
      {hasBgImage && (
        <img
          src={jdmHero.backdropImage}
          alt=""
          aria-hidden="true"
          onError={() => setHasBgImage(false)}
          className="absolute inset-0 w-full h-full object-cover opacity-25 mix-blend-luminosity"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0405] via-[#0A0405]/70 to-[#0A0405]/85" />

      {/* 3. Ambient Horizon Blood-Red Fog Glow */}
      <div className="absolute top-[38%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[340px] rounded-full bg-[#8A0303]/25 blur-[130px]" />

      {/* 4. Distant Tokyo Tower & Shuto Expressway Skyline Silhouette (SVG) */}
      <svg
        viewBox="0 0 1920 650"
        preserveAspectRatio="xMidYMax slice"
        className="absolute bottom-[28%] inset-x-0 w-full h-[52%] opacity-85"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="buildingGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#140709" />
            <stop offset="100%" stopColor="#080304" />
          </linearGradient>
          <linearGradient id="towerGlow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E11D2E" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#8A0303" stopOpacity="0.05" />
          </linearGradient>
        </defs>

        {/* Distant Skyscrapers */}
        <g fill="url(#buildingGrad)" stroke="#240D10" strokeWidth="1">
          <rect x="40" y="180" width="95" height="470" />
          <rect x="150" y="240" width="75" height="410" />
          <rect x="245" y="140" width="120" height="510" />
          <rect x="380" y="210" width="90" height="440" />
          <rect x="510" y="260" width="110" height="390" />
          <rect x="1290" y="250" width="105" height="400" />
          <rect x="1410" y="160" width="130" height="490" />
          <rect x="1560" y="210" width="95" height="440" />
          <rect x="1675" y="130" width="125" height="520" />
          <rect x="1815" y="220" width="85" height="430" />
        </g>

        {/* Distant Tokyo Lattice Tower Silhouette in Center-Right */}
        <g opacity="0.55">
          <polygon points="1160,95 1120,560 1200,560" fill="url(#towerGlow)" />
          <line x1="1160" y1="45" x2="1160" y2="100" stroke="#E11D2E" strokeWidth="3" />
          <circle cx="1160" cy="45" r="4" fill="#F5F0F0" />
          <circle cx="1160" cy="210" r="3" fill="#E11D2E" />
        </g>

        {/* Building Warm-White & Crimson Window Lights */}
        <g fill="#F5F0F0" opacity="0.22">
          <rect x="265" y="170" width="8" height="18" />
          <rect x="285" y="170" width="8" height="18" />
          <rect x="305" y="210" width="8" height="18" />
          <rect x="1435" y="190" width="10" height="16" />
          <rect x="1460" y="225" width="10" height="16" />
          <rect x="1705" y="165" width="12" height="18" />
          <rect x="1735" y="205" width="12" height="18" />
        </g>
        <g fill="#E11D2E" opacity="0.35">
          <rect x="65" y="200" width="50" height="6" />
          <rect x="265" y="152" width="80" height="4" />
          <rect x="1695" y="145" width="85" height="5" />
        </g>

        {/* Shuto Expressway Overhead Viaduct Bridge & Pillars */}
        <path
          d="M0,490 L1920,490 L1920,535 L0,535 Z"
          fill="#0D0506"
          stroke="#261012"
          strokeWidth="2"
        />
        {/* Expressway Guardrail Reflectors */}
        {Array.from({ length: 24 }).map((_, idx) => (
          <rect
            key={idx}
            x={40 + idx * 80}
            y={506}
            width="22"
            height="5"
            rx="2"
            fill={idx % 2 === 0 ? '#E11D2E' : '#F5F0F0'}
            opacity="0.55"
          />
        ))}
      </svg>

      {/* 5. Japanese Overhead Highway Gantry Sign (首都高 / 情報 C1) */}
      <div className="hidden md:flex absolute top-[14%] left-1/2 -translate-x-1/2 items-center gap-4 px-5 py-2 rounded-lg bg-[#0D0506]/90 border border-[#261012] shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
        <span className="px-2 py-0.5 rounded bg-[#8A0303] text-[#F5F0F0] font-mono text-[10px] font-bold tracking-wider">
          C1
        </span>
        <div className="flex items-center gap-2.5 text-xs font-jp tracking-widest text-[#F5F0F0]/85">
          <span>首都高速</span>
          <span className="text-[#E11D2E]">•</span>
          <span>情報工学 EXIT 800m</span>
        </div>
        <span className="text-[10px] font-mono text-[#B8A9A9]">↑ SHUTO EXPWY</span>
      </div>

      {/* 6. Flickering Vertical & Horizontal Japanese Neon Signs (0.0s sequential ignition) */}
      {/* Left Outer Vertical Sign: ポートフォリオ (Portfolio) */}
      <motion.div
        initial={reducedMotion ? { opacity: 0.9 } : { opacity: 0 }}
        animate={{ opacity: [0, 0.85, 0.25, 0.95, 0.6, 0.92] }}
        transition={{ duration: 0.7, delay: 0.05, times: [0, 0.2, 0.35, 0.55, 0.75, 1] }}
        className="absolute top-[18%] left-3 sm:left-8 lg:left-14 px-2.5 py-4 rounded-xl bg-[#120708]/90 border border-[#B30B0B]/70 shadow-[0_0_28px_rgba(225,29,46,0.45)] animate-neon-flicker"
      >
        <div className="flex flex-col items-center gap-1 font-jp font-black text-sm sm:text-base text-[#F5F0F0] drop-shadow-[0_0_8px_rgba(225,29,46,0.95)]">
          {'ポートフォリオ'.split('').map((char, i) => (
            <span key={i} className="leading-none">
              {char}
            </span>
          ))}
        </div>
        <div className="mt-2 pt-1.5 border-t border-[#8A0303]/60 text-[8px] font-mono text-[#E11D2E] text-center tracking-widest">
          PORTFOLIO
        </div>
      </motion.div>

      {/* Left Inner Sign: ようこそ (Welcome) - Warm White Neon Highlight */}
      <motion.div
        initial={reducedMotion ? { opacity: 0.88 } : { opacity: 0 }}
        animate={{ opacity: [0, 0.7, 0.15, 0.9] }}
        transition={{ duration: 0.65, delay: 0.18 }}
        className="hidden sm:flex absolute top-[25%] left-20 lg:left-32 flex-col items-center px-3 py-2 rounded-lg bg-[#0A0405]/90 border border-[#F5F0F0]/35 shadow-[0_0_22px_rgba(245,240,240,0.22)]"
      >
        <span className="font-jp font-bold text-xs lg:text-sm text-[#F5F0F0] tracking-widest drop-shadow-[0_0_8px_rgba(245,240,240,0.8)]">
          ようこそ
        </span>
        <span className="text-[9px] font-mono text-[#B8A9A9] tracking-widest">WELCOME</span>
      </motion.div>

      {/* Right Inner Kanji Emblem: 情報 (Informatika) */}
      <motion.div
        initial={reducedMotion ? { opacity: 0.9 } : { opacity: 0 }}
        animate={{ opacity: [0, 0.9, 0.3, 0.95] }}
        transition={{ duration: 0.65, delay: 0.28 }}
        className="hidden sm:flex absolute top-[24%] right-20 lg:right-32 flex-col items-center px-3.5 py-2.5 rounded-xl bg-[#120708]/90 border border-[#E11D2E]/60 shadow-[0_0_25px_rgba(225,29,46,0.4)]"
      >
        <span className="font-jp font-black text-lg lg:text-xl text-[#F5F0F0] tracking-wider drop-shadow-[0_0_10px_rgba(225,29,46,0.9)]">
          {jdmHero.kanjiMain}
        </span>
        <span className="text-[9px] font-mono text-[#E11D2E] tracking-widest">INFORMATIKA</span>
      </motion.div>

      {/* Right Outer Vertical Sign: 情報工学 (Informatics Engineering) */}
      <motion.div
        initial={reducedMotion ? { opacity: 0.92 } : { opacity: 0 }}
        animate={{ opacity: [0, 0.4, 0.85, 0.2, 0.95] }}
        transition={{ duration: 0.75, delay: 0.12 }}
        className="absolute top-[18%] right-3 sm:right-8 lg:right-14 px-2.5 py-4 rounded-xl bg-[#120708]/90 border border-[#F5F0F0]/35 shadow-[0_0_26px_rgba(225,29,46,0.35)]"
      >
        <div className="flex flex-col items-center gap-1.5 font-jp font-black text-sm sm:text-base text-[#F5F0F0] drop-shadow-[0_0_8px_rgba(245,240,240,0.85)]">
          {'情報工学'.split('').map((char, i) => (
            <span key={i} className="leading-none">
              {char}
            </span>
          ))}
        </div>
        <div className="mt-2 pt-1.5 border-t border-[#8A0303]/60 text-[8px] font-mono text-[#B8A9A9] text-center tracking-widest">
          CS // ENG
        </div>
      </motion.div>

      {/* 7. Roadside JDM Cultural Details: Vending Machine (Jidohanbaiki) & Chochin Lanterns */}
      {/* Faint Japanese Vending Machine on Left Curb */}
      <div className="hidden lg:flex absolute bottom-[29%] left-[7%] w-11 h-20 rounded-t-md bg-[#120708] border border-[#261012] p-1.5 flex-col justify-between opacity-55 shadow-[0_0_24px_rgba(245,240,240,0.12)]">
        <div className="w-full h-9 rounded-sm bg-[#F5F0F0]/75 shadow-[0_0_12px_rgba(245,240,240,0.6)] grid grid-cols-3 gap-0.5 p-0.5">
          <div className="bg-[#8A0303]/70 rounded-[1px]" />
          <div className="bg-[#120708]/60 rounded-[1px]" />
          <div className="bg-[#E11D2E]/70 rounded-[1px]" />
        </div>
        <div className="w-full h-1.5 bg-[#E11D2E]/80 rounded-full" />
        <div className="w-2/3 h-2.5 mx-auto bg-[#050202] rounded-sm" />
      </div>

      {/* Faint Glowing Chochin Lanterns on Right Roadside */}
      <div className="hidden lg:flex absolute bottom-[33%] right-[8%] items-center gap-3 opacity-60">
        <div className="w-4 h-6 rounded-full bg-[#B30B0B] border border-[#F5F0F0]/30 shadow-[0_0_16px_rgba(225,29,46,0.8)] flex items-center justify-center">
          <span className="text-[7px] font-jp text-[#F5F0F0]">情</span>
        </div>
        <div className="w-4 h-6 rounded-full bg-[#8A0303] border border-[#F5F0F0]/30 shadow-[0_0_16px_rgba(225,29,46,0.8)] flex items-center justify-center">
          <span className="text-[7px] font-jp text-[#F5F0F0]">報</span>
        </div>
      </div>

      {/* 8. Wet Shuto Expressway Asphalt & Neon/Headlight Surface Reflections */}
      <div className="absolute bottom-0 inset-x-0 h-[31%] bg-gradient-to-b from-[#090304] via-[#0D0506] to-[#050203] border-t border-[#261012]/80 overflow-hidden">
        {/* Perspective Japanese White Road Markings & Stop Line */}
        <svg
          viewBox="0 0 1920 340"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full opacity-35"
          aria-hidden="true"
        >
          {/* Left & Right Shoulder Lines */}
          <line x1="220" y1="0" x2="-120" y2="340" stroke="#F5F0F0" strokeWidth="4" />
          <line x1="1700" y1="0" x2="2040" y2="340" stroke="#F5F0F0" strokeWidth="4" />

          {/* Center Dashed Japanese Highway Lane Divider */}
          <line
            x1="960"
            y1="10"
            x2="960"
            y2="340"
            stroke="#F5F0F0"
            strokeWidth="6"
            strokeDasharray="34 26"
          />

          {/* Japanese Highway Diamond Pavement Marking (◇) */}
          <polygon
            points="960,120 995,165 960,215 925,165"
            fill="none"
            stroke="#F5F0F0"
            strokeWidth="3.5"
            opacity="0.65"
          />
        </svg>

        {/* Wet Asphalt Shimmering Neon & Car Light Reflections */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ${
            lightsActive ? 'opacity-95' : 'opacity-40'
          }`}
        >
          {/* Left Car Crimson Taillight & Headlight Puddle Reflection */}
          <div className="absolute bottom-4 left-[12%] w-[28%] h-24 rounded-full bg-gradient-to-r from-[#8A0303]/45 via-[#E11D2E]/35 to-[#F5F0F0]/25 blur-2xl" />
          {/* Right Car Crimson Taillight & Headlight Puddle Reflection */}
          <div className="absolute bottom-4 right-[12%] w-[28%] h-24 rounded-full bg-gradient-to-l from-[#8A0303]/45 via-[#E11D2E]/35 to-[#F5F0F0]/25 blur-2xl" />
          {/* Center Warm Neon Reflection Strip */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[40%] h-12 rounded-full bg-[#8A0303]/25 blur-xl" />
        </div>

        {/* Wet Road Horizontal Ripple Lines */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 6px, rgba(245, 240, 240, 0.08) 7px, transparent 8px)',
          }}
        />
      </div>
    </div>
  );
}
