import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface CarProps {
  side: 'left' | 'right';
  modelName: string;
  specLabel: string;
  imageUrl: string;
  mobileImageUrl: string;
  cycleKey: number;
  lightsOn: boolean;
  reducedMotion: boolean;
  soundEnabled: boolean;
}

/**
 * Web Audio API synthesizer for an authentic twin-turbo JDM engine rev + blow-off valve flutter
 * (Zero external audio file dependency; only plays when user explicitly enables sound & clicks car).
 */
function playJdmEngineRevSound() {
  try {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    // 1. Deep inline-6 exhaust growl oscillator
    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc1.type = 'sawtooth';
    osc2.type = 'triangle';

    // RPM sweep up then drop
    osc1.frequency.setValueAtTime(68, now);
    osc1.frequency.exponentialRampToValueAtTime(245, now + 0.38);
    osc1.frequency.exponentialRampToValueAtTime(82, now + 0.95);

    osc2.frequency.setValueAtTime(136, now);
    osc2.frequency.exponentialRampToValueAtTime(490, now + 0.38);
    osc2.frequency.exponentialRampToValueAtTime(164, now + 0.95);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, now);
    filter.frequency.linearRampToValueAtTime(1650, now + 0.38);
    filter.frequency.linearRampToValueAtTime(520, now + 0.95);

    gain.gain.setValueAtTime(0.01, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.12);
    gain.gain.linearRampToValueAtTime(0.22, now + 0.38);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.98);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 1.0);
    osc2.stop(now + 1.0);
  } catch {
    // Ignore audio context errors if blocked
  }
}

/**
 * Custom High-Definition Vector Illustration of 90s JDM Legends (No copyrighted brand logos):
 * - Left ('left'): Blood-Red R34 GT-R Spec-V style coupe (aggressive boxy aero, high carbon wing, bronze 6-spoke TE37 wheels)
 * - Right ('right'): Obsidian-Black Supra A80 style coupe with Blood-Red racing livery & hoop spoiler (oriented facing center-left)
 */
function JdmCarVector({
  variant,
  lightsActive,
  isRevving,
}: {
  variant: 'r34-red' | 'a80-black';
  lightsActive: boolean;
  isRevving: boolean;
}) {
  const isRedCar = variant === 'r34-red';

  return (
    <svg
      viewBox="0 0 800 310"
      className="w-full h-auto overflow-visible drop-shadow-[0_22px_28px_rgba(0,0,0,0.95)]"
      aria-hidden="true"
    >
      <defs>
        {/* Blood Red Metallic Body Gradient (Left Car - R34) */}
        <linearGradient id="bloodRedBody" x1="0%" y1="0%" x2="100%" y2="85%">
          <stop offset="0%" stopColor="#E11D2E" />
          <stop offset="45%" stopColor="#B30B0B" />
          <stop offset="80%" stopColor="#720202" />
          <stop offset="100%" stopColor="#2A0406" />
        </linearGradient>

        {/* Obsidian Black Metallic Body Gradient with Crimson Sheen (Right Car - Supra A80) */}
        <linearGradient id="obsidianBlackBody" x1="0%" y1="0%" x2="100%" y2="90%">
          <stop offset="0%" stopColor="#261215" />
          <stop offset="40%" stopColor="#140709" />
          <stop offset="75%" stopColor="#0B0405" />
          <stop offset="100%" stopColor="#050202" />
        </linearGradient>

        {/* Tinted Cabin Glass */}
        <linearGradient id="windowGlass" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#2A1215" />
          <stop offset="50%" stopColor="#0D0507" />
          <stop offset="100%" stopColor="#060203" />
        </linearGradient>

        {/* Metallic Rim Gradient */}
        <radialGradient id="wheelRim" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#D6C7B2" />
          <stop offset="65%" stopColor="#7C6354" />
          <stop offset="100%" stopColor="#2B1D19" />
        </radialGradient>
      </defs>

      {/* Asphalt Contact Shadow & Crimson Underglow */}
      <ellipse
        cx="400"
        cy="272"
        rx="345"
        ry="20"
        fill="#030101"
        opacity="0.92"
      />
      <ellipse
        cx="400"
        cy="272"
        rx="275"
        ry="12"
        fill="#E11D2E"
        opacity={isRevving ? 0.65 : lightsActive ? 0.35 : 0.12}
      />

      {isRedCar ? (
        /* ============================================================
         * CAR 1 (LEFT): BLOOD-RED R34 SKYLINE GT-R SPEC-V SILHOUETTE
         * Facing Right/Center (3/4 aggressive drift profile)
         * ============================================================ */
        <g>
          {/* High Carbon GT Rear Wing */}
          <path
            d="M78,108 L42,102 L48,114 L92,118 Z"
            fill="#0D0506"
            stroke="#E11D2E"
            strokeWidth="1.5"
          />
          <path d="M68,114 L78,154 L92,154 L84,115 Z" fill="#18090B" />

          {/* Main R34 Muscular Coupe Body Shell */}
          <path
            d="M52,188 L56,154 L132,148 L228,94 L448,90 L555,142 L724,158 L754,186 L762,236 L732,248 L672,248 C668,195 572,195 568,248 L272,248 C268,195 172,195 168,248 L72,246 L46,226 Z"
            fill="url(#bloodRedBody)"
            stroke="#F5F0F0"
            strokeOpacity="0.18"
            strokeWidth="1.5"
          />

          {/* Side Skirt & Lower Carbon Splitter */}
          <path
            d="M58,242 L166,246 L166,254 L65,250 Z M274,246 L566,246 L566,255 L274,255 Z M674,246 L758,244 L768,253 L674,255 Z"
            fill="#0D0506"
            stroke="#E11D2E"
            strokeWidth="1"
          />

          {/* Front Intercooler Mesh & Bumper Ducts */}
          <rect
            x="718"
            y="198"
            width="36"
            height="32"
            rx="4"
            fill="#14080A"
            stroke="#261012"
            strokeWidth="2"
          />
          <line x1="724" y1="206" x2="748" y2="206" stroke="#B8A9A9" strokeWidth="1.5" opacity="0.6" />
          <line x1="724" y1="214" x2="748" y2="214" stroke="#B8A9A9" strokeWidth="1.5" opacity="0.6" />
          <line x1="724" y1="222" x2="748" y2="222" stroke="#B8A9A9" strokeWidth="1.5" opacity="0.6" />

          {/* Cabin Greenhouse Windows */}
          <path
            d="M242,102 L438,98 L534,142 L205,146 Z"
            fill="url(#windowGlass)"
            stroke="#F5F0F0"
            strokeOpacity="0.25"
            strokeWidth="1.5"
          />
          {/* B-Pillar */}
          <path d="M365,99 L352,145 L368,145 L378,99 Z" fill="#0B0405" />

          {/* Body Character Crease Line & JDM Side Decal */}
          <path
            d="M82,174 L695,180"
            stroke="#F5F0F0"
            strokeOpacity="0.3"
            strokeWidth="2"
          />
          <path
            d="M285,198 L535,194 L520,210 L275,212 Z"
            fill="#0A0405"
            opacity="0.75"
          />
          <text
            x="320"
            y="207"
            fill="#F5F0F0"
            fontSize="11"
            fontFamily="monospace"
            fontWeight="bold"
            letterSpacing="3"
            opacity="0.85"
          >
            SHUTO // SPEC-V
          </text>

          {/* Iconic Dual Round Crimson Taillights (Rear Left) */}
          <circle
            cx="62"
            cy="174"
            r="10"
            fill={lightsActive ? '#FF1E38' : '#5E050B'}
          />
          <circle
            cx="84"
            cy="174"
            r="8"
            fill={lightsActive ? '#FF1E38' : '#5E050B'}
          />

          {/* Aggressive Xenon Projector Headlights (Front Right) */}
          <path
            d="M708,166 L748,172 L744,188 L702,184 Z"
            fill={lightsActive ? '#FFF9F2' : '#473D3E'}
            stroke="#E11D2E"
            strokeWidth="1.5"
          />
        </g>
      ) : (
        /* ============================================================
         * CAR 2 (RIGHT): OBSIDIAN-BLACK SUPRA A80 WITH BLOOD-RED ACCENTS
         * Drawn Facing Right in local coordinates (Mirrored via scaleX(-1) when placed on Right)
         * ============================================================ */
        <g>
          {/* Iconic Supra A80 High Curved Hoop Wing */}
          <path
            d="M62,148 C58,95 92,92 112,96 L108,108 C92,106 76,112 78,148 Z"
            fill="#0D0506"
            stroke="#E11D2E"
            strokeWidth="2"
          />

          {/* Rounded Aerodynamic Supra A80 Fastback Body Shell */}
          <path
            d="M48,192 C48,162 75,148 128,144 C195,112 248,88 395,88 C475,88 525,118 568,142 C645,146 718,158 752,186 C764,205 764,232 742,246 L672,248 C668,195 572,195 568,248 L272,248 C268,195 172,195 168,248 L74,246 C52,240 46,216 48,192 Z"
            fill="url(#obsidianBlackBody)"
            stroke="#E11D2E"
            strokeOpacity="0.45"
            strokeWidth="1.8"
          />

          {/* Blood-Red JDM Drift Livery Tear / Racing Stripe */}
          <path
            d="M115,172 L675,182 L655,198 L280,192 L245,212 L105,204 Z"
            fill="url(#bloodRedBody)"
          />
          <text
            x="325"
            y="214"
            fill="#E11D2E"
            fontSize="11"
            fontFamily="monospace"
            fontWeight="bold"
            letterSpacing="3"
          >
            2JZ // TOKYO DRIFT
          </text>

          {/* Carbon Front Lip & Diffuser */}
          <path
            d="M55,242 L166,246 L166,254 L62,250 Z M274,246 L566,246 L566,255 L274,255 Z M674,246 L755,244 L765,253 L674,255 Z"
            fill="#160709"
            stroke="#E11D2E"
            strokeWidth="1.2"
          />

          {/* Fastback Cabin Glass */}
          <path
            d="M215,142 C255,105 315,96 415,96 C468,96 510,120 544,142 Z"
            fill="url(#windowGlass)"
            stroke="#E11D2E"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />

          {/* Supra 4-Pod Rear Taillights */}
          <rect
            x="54"
            y="168"
            width="32"
            height="14"
            rx="6"
            fill={lightsActive ? '#FF1E38' : '#4A0409'}
          />

          {/* Supra Covered Multi-Beam Headlight Pod */}
          <path
            d="M700,166 C722,166 742,172 748,184 L702,186 Z"
            fill={lightsActive ? '#FFF9F2' : '#3A2E30'}
            stroke="#E11D2E"
            strokeWidth="1.5"
          />
        </g>
      )}

      {/* ============================================================
       * SHARED JDM 6-SPOKE RAYS TE37 WHEELS & BREMBO RED CALIPERS
       * ============================================================ */}
      {[220, 620].map((cx, idx) => (
        <g key={idx}>
          {/* Tire Rubber */}
          <circle
            cx={cx}
            cy="244"
            r="46"
            fill="#080405"
            stroke="#1F1214"
            strokeWidth="4"
          />
          {/* Deep Dish Outer Rim Lip */}
          <circle
            cx={cx}
            cy="244"
            r="33"
            fill="#0D0608"
            stroke="#C2A892"
            strokeWidth="2.5"
          />
          {/* Glowing Hot Brake Rotor & Blood-Red Brembo Caliper */}
          <circle
            cx={cx}
            cy="244"
            r="23"
            fill="#1D1214"
            stroke={isRevving ? '#E11D2E' : '#573F42'}
            strokeWidth="2"
          />
          <path
            d={`M ${cx - 20},232 A 22,22 0 0,1 ${cx - 8},223 L ${cx - 5},234 Z`}
            fill="#E11D2E"
          />
          {/* 6-Spoke TE37 Wheel Star */}
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <rect
              key={angle}
              x={cx - 3.5}
              y={214}
              width="7"
              height="28"
              rx="2"
              fill="url(#wheelRim)"
              transform={`rotate(${angle} ${cx} 244)`}
            />
          ))}
          {/* Center Lug Cap */}
          <circle cx={cx} cy="244" r="8" fill="#120708" stroke="#E11D2E" strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
}

export default function Car({
  side,
  modelName,
  specLabel,
  imageUrl,
  mobileImageUrl,
  cycleKey,
  lightsOn,
  reducedMotion,
  soundEnabled,
}: CarProps) {
  const [useFallbackSvg, setUseFallbackSvg] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isRevving, setIsRevving] = useState(false);

  const isLeft = side === 'left';
  const entryDelay = isLeft ? 0.6 : 0.9;

  useEffect(() => {
    if (!isRevving) return;
    const timer = setTimeout(() => setIsRevving(false), 950);
    return () => clearTimeout(timer);
  }, [isRevving]);

  const handleCarClick = () => {
    setIsRevving(true);
    if (soundEnabled) {
      playJdmEngineRevSound();
    }
  };

  const activeLights = lightsOn || isHovered || isRevving;

  return (
    <motion.div
      key={`car-${side}-${cycleKey}`}
      initial={
        reducedMotion
          ? { x: '0%', opacity: 1, rotate: 0, skewX: 0 }
          : {
              x: isLeft ? '-125%' : '125%',
              opacity: 0,
              rotate: isLeft ? -6 : 6,
              skewX: isLeft ? -14 : 14,
            }
      }
      animate={{
        x: '0%',
        opacity: 1,
        rotate: [isLeft ? -6 : 6, isLeft ? 2.4 : -2.4, 0],
        skewX: [isLeft ? -14 : 14, isLeft ? 4 : -4, 0],
      }}
      transition={
        reducedMotion
          ? { duration: 0 }
          : {
              duration: 1.75,
              delay: entryDelay,
              ease: [0.16, 1, 0.3, 1],
            }
      }
      style={{ willChange: 'transform, opacity' }}
      className={`relative pointer-events-auto select-none cursor-pointer group ${
        isLeft ? 'origin-bottom-left' : 'origin-bottom-right'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCarClick}
      role="button"
      tabIndex={0}
      aria-label={`${modelName} - Klik untuk rev mesin`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleCarClick();
        }
      }}
    >
      {/* 1. HIGH-SPEED ENTRY STREAKS / SPEED LINES (0.6s - 2.2s) */}
      {!reducedMotion && (
        <motion.div
          initial={{ opacity: 0, scaleX: 0.3 }}
          animate={{ opacity: [0, 0.9, 0], scaleX: [0.4, 1.35, 0.8] }}
          transition={{ duration: 1.3, delay: entryDelay, ease: 'easeOut' }}
          className={`absolute top-1/2 -translate-y-1/2 h-16 w-[120%] pointer-events-none ${
            isLeft ? '-left-1/3' : '-right-1/3'
          }`}
        >
          <div className="w-full h-1 bg-gradient-to-r from-transparent via-[#E11D2E] to-transparent blur-[1px] mb-4" />
          <div className="w-4/5 h-0.5 bg-gradient-to-r from-transparent via-[#F5F0F0] to-transparent opacity-80 mb-5" />
          <div className="w-full h-1.5 bg-gradient-to-r from-transparent via-[#8A0303] to-transparent blur-[2px]" />
        </motion.div>
      )}

      {/* 2. CAR SPEC HUD TAG (Appears on Hover / Rev) */}
      <div
        className={`absolute -top-9 ${
          isLeft ? 'left-6' : 'right-6'
        } z-30 flex items-center gap-2 px-3 py-1 rounded-full bg-[#120708]/90 border border-[#8A0303]/70 text-[10px] font-mono tracking-wider text-[#F5F0F0] shadow-lg transition-all duration-300 ${
          isHovered || isRevving
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-2 pointer-events-none'
        }`}
      >
        <span className="w-2 h-2 rounded-full bg-[#E11D2E] animate-ping" />
        <span className="font-bold text-[#F5F0F0]">{modelName}</span>
        <span className="text-[#B8A9A9]">• {specLabel}</span>
        <span className="text-[#E11D2E] font-bold">[KLIK: REV]</span>
      </div>

      {/* 3. IDLE & REV VIBRATION WRAPPER */}
      <div
        className={
          isRevving
            ? 'animate-jdm-rev'
            : lightsOn && !reducedMotion
            ? 'animate-jdm-idle'
            : ''
        }
      >
        {/* Flip the right car horizontally so both cars face inward toward the center stage */}
        <div className={`relative ${!isLeft ? '-scale-x-100' : ''}`}>
          {/* A. Picture Element for Optional HD Transparent WebP/PNG with Automatic SVG Fallback */}
          {!useFallbackSvg ? (
            <picture>
              <source media="(max-width: 768px)" srcSet={mobileImageUrl} type="image/webp" />
              <source media="(min-width: 769px)" srcSet={imageUrl} type="image/webp" />
              <img
                src={imageUrl}
                srcSet={`${mobileImageUrl} 1200w, ${imageUrl} 2400w`}
                sizes="(max-width: 768px) 85vw, 44vw"
                alt={modelName}
                // @ts-expect-error React 18 fetchpriority attribute
                fetchpriority="high"
                decoding="async"
                onError={() => setUseFallbackSvg(true)}
                className="w-full h-auto object-contain select-none"
              />
            </picture>
          ) : (
            <JdmCarVector
              variant={isLeft ? 'r34-red' : 'a80-black'}
              lightsActive={activeLights}
              isRevving={isRevving}
            />
          )}

          {/* B. HEADLIGHT ANAMORPHIC LENS FLARE & LIGHT CONE (Front of Car = Right side in local space) */}
          <div
            className={`absolute top-[47%] right-[3%] pointer-events-none transition-all duration-500 ${
              activeLights ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
            }`}
          >
            {/* Warm-White Core Flare Star */}
            <div
              className={`w-12 h-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FFF7ED] blur-md transition-transform duration-200 ${
                isHovered || isRevving ? 'scale-150' : 'scale-100'
              }`}
            />
            {/* Anamorphic Horizontal Streak */}
            <div
              className={`absolute top-0 -left-28 w-64 h-1.5 -translate-y-1/2 bg-gradient-to-r from-transparent via-[#FFF7ED] to-transparent blur-[1px] transition-all duration-200 ${
                isHovered || isRevving ? 'scale-x-125 opacity-100' : 'opacity-85'
              }`}
            />
            {/* Headlight Beam Cone Projecting Forward */}
            <div
              className="absolute -top-10 left-0 w-64 sm:w-80 h-24 origin-left bg-gradient-to-r from-[#FFF7ED]/35 via-[#E11D2E]/10 to-transparent blur-xl"
              style={{ clipPath: 'polygon(0 42%, 100% 0, 100% 100%, 0 58%)' }}
            />
          </div>

          {/* C. CRIMSON TAILLIGHT AFTERBURNER GLOW (Rear of Car = Left side in local space) */}
          <div
            className={`absolute top-[48%] left-[5%] pointer-events-none transition-all duration-500 ${
              activeLights ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div
              className={`w-16 h-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E11D2E] blur-lg transition-transform duration-200 ${
                isRevving ? 'scale-150 opacity-100' : 'scale-100 opacity-85'
              }`}
            />
            {/* Red Horizontal Taillight Trail */}
            <div className="absolute top-0 -left-24 w-36 h-2 -translate-y-1/2 bg-gradient-to-r from-transparent via-[#E11D2E] to-[#FFF5F5] blur-[1px]" />
          </div>

          {/* D. EXHAUST BACKFIRE FLAME & SMOKE PUFFS (On Hover & Click Rev) */}
          {(isHovered || isRevving) && !reducedMotion && (
            <div className="absolute bottom-[16%] left-[2%] pointer-events-none">
              {/* Twin-Turbo Anti-Lag Exhaust Backfire Flame on Click Rev */}
              {isRevving && (
                <motion.div
                  initial={{ scale: 0.3, opacity: 0 }}
                  animate={{ scale: [0.6, 1.5, 0.9, 1.6, 0], opacity: [0.9, 1, 0.8, 1, 0] }}
                  transition={{ duration: 0.55 }}
                  className="absolute -left-16 -top-3 w-20 h-7 rounded-full bg-gradient-to-l from-[#FFF7ED] via-[#E11D2E] to-transparent blur-[2px]"
                />
              )}

              {/* Exhaust Vapor Plumes */}
              {[0, 1, 2].map((puff) => (
                <motion.div
                  key={puff}
                  initial={{ opacity: 0.65, scale: 0.4, x: 0, y: 0 }}
                  animate={{
                    opacity: [0.6, 0],
                    scale: [0.5, 1.8],
                    x: [-10, -55 - puff * 20],
                    y: [0, -14 - puff * 6],
                  }}
                  transition={{
                    duration: 0.9,
                    repeat: Infinity,
                    delay: puff * 0.25,
                    ease: 'easeOut',
                  }}
                  className="absolute -left-6 -top-2 w-8 h-8 rounded-full bg-gradient-to-tr from-[#8A0303]/55 to-[#F5F0F0]/35 blur-md"
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
