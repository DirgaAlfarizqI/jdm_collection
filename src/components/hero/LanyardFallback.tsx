import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Github, Linkedin, Instagram, Mail, QrCode, RotateCw, Sparkles } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolio';

export default function LanyardFallback() {
  const [isFlipped, setIsFlipped] = useState(false);
  const { identity, socials } = portfolioConfig;
  const [imgSrc, setImgSrc] = useState(identity.cardPhoto);

  // Mouse 3D tilt parallax values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), {
    stiffness: 180,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 180,
    damping: 20,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div className="relative w-full h-[86vh] min-h-[600px] max-h-[860px] flex flex-col items-center justify-start overflow-hidden select-none">
      {/* Pendulum container that drops from top with spring bounce */}
      <motion.div
        initial={{ y: -340, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          type: 'spring',
          stiffness: 95,
          damping: 11,
          mass: 1.2,
          delay: 0.2,
        }}
        className="flex flex-col items-center animate-pendulum"
      >
        {/* Black Lanyard Strap with Repeating "INFORMATIKA" */}
        <div className="relative w-12 h-32 sm:h-40 bg-[#070405] border-x border-[#8A0303]/50 shadow-2xl flex flex-col items-center justify-around overflow-hidden">
          <div className="writing-vertical-rl text-[10px] font-extrabold tracking-[0.38em] text-[#F5F0F0]/90 uppercase rotate-180 py-1 whitespace-nowrap">
            {identity.lanyardText} • {identity.lanyardText}
          </div>
        </div>

        {/* Metal Clip Hardware */}
        <div className="w-11 h-5 rounded-md bg-gradient-to-b from-neutral-200 to-neutral-400 border border-neutral-600 shadow-md flex items-center justify-center -mt-1 z-10">
          <div className="w-2.5 h-2.5 rounded-full bg-[#120708]" />
        </div>

        {/* Interactive Draggable & Flippable ID Card */}
        <motion.div
          drag
          dragConstraints={{ left: -90, right: 90, top: -30, bottom: 90 }}
          dragElastic={0.25}
          whileTap={{ scale: 0.98, cursor: 'grabbing' }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={() => setIsFlipped((prev) => !prev)}
          style={{ rotateX, rotateY }}
          className="relative w-[290px] sm:w-[320px] h-[420px] sm:h-[450px] -mt-1 cursor-grab perspective-1000"
        >
          <motion.div
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.65, type: 'spring', stiffness: 120, damping: 16 }}
            className="w-full h-full relative preserve-3d"
          >
            {/* FRONT FACE */}
            <div className="absolute inset-0 backface-hidden rounded-3xl bg-gradient-to-br from-[#16080A] via-[#120708] to-[#0A0405] border-2 border-[#8A0303]/60 shadow-[0_25px_75px_-15px_rgba(138,3,3,0.45)] p-5 flex flex-col justify-between overflow-hidden">
              <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
              <div className="absolute -top-20 -right-20 w-44 h-44 bg-[#B30B0B]/20 rounded-full blur-2xl pointer-events-none" />

              {/* Top ID Header */}
              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#8A0303]/25 border border-[#B30B0B]/50 text-[10px] font-mono font-bold text-[#F5F0F0]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E11D2E] animate-pulse" />
                  INFORMATIKA // ID
                </span>
                <span className="text-[10px] font-mono text-[#B8A9A9]">{identity.nim}</span>
              </div>

              {/* Profile Photo */}
              <div className="relative z-10 flex flex-col items-center my-1">
                <div className="relative w-28 h-28 rounded-full p-1 bg-gradient-to-tr from-[#8A0303] via-[#E11D2E] to-[#B30B0B] shadow-lg">
                  <img
                    src={imgSrc}
                    onError={() => setImgSrc(identity.fallbackPhoto)}
                    alt={identity.name}
                    className="w-full h-full rounded-full object-cover bg-[#120708]"
                  />
                  <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#120708] border border-[#E11D2E] text-[9px] font-mono font-bold text-[#F5F0F0] whitespace-nowrap">
                    ★ INFORMATIKA
                  </span>
                </div>

                <h3 className="mt-3.5 text-lg font-heading font-extrabold text-[#F5F0F0] text-center leading-tight">
                  {identity.name}
                </h3>
                <p className="text-xs font-semibold text-[#E11D2E] text-center mt-1">
                  {identity.roles[0]}
                </p>
                <p className="text-[11px] text-[#B8A9A9] text-center mt-0.5">{identity.campus}</p>
              </div>

              {/* Bottom QR & Metadata */}
              <div className="relative z-10 pt-3 border-t border-[#261012] flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-mono text-[#B8A9A9] uppercase">Program Studi</p>
                  <p className="text-xs font-semibold text-[#F5F0F0]">{identity.faculty}</p>
                  <p className="text-[10px] font-mono text-[#E11D2E] mt-1">● ACTIVE STUDENT</p>
                </div>
                <div className="p-2 rounded-xl bg-[#F5F0F0] text-[#0A0405] shadow-md">
                  <QrCode className="w-9 h-9" />
                </div>
              </div>
            </div>

            {/* BACK FACE */}
            <div className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-gradient-to-br from-[#0A0405] via-[#120708] to-[#1A090B] border-2 border-[#8A0303]/60 shadow-2xl p-5 flex flex-col justify-between overflow-hidden">
              <div>
                <div className="w-full h-7 bg-[#050202] -mx-5 mb-3 flex items-center px-5">
                  <span className="text-[10px] font-mono text-[#B8A9A9]">
                    // SOCIAL & DIRECT CONTACT
                  </span>
                </div>
                <h4 className="text-sm font-heading font-bold text-[#F5F0F0] flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-[#E11D2E]" />
                  Tautan Sosial Media
                </h4>
              </div>

              <div className="space-y-2.5 my-2" onClick={(e) => e.stopPropagation()}>
                <a
                  href={socials.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-[#120708] hover:bg-[#8A0303]/25 border border-[#261012] hover:border-[#B30B0B] transition-colors"
                >
                  <Github className="w-4 h-4 text-[#F5F0F0]" />
                  <span className="text-xs font-mono text-[#F5F0F0] truncate">
                    {socials.github.replace('https://', '')}
                  </span>
                </a>
                <a
                  href={socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-[#120708] hover:bg-[#8A0303]/25 border border-[#261012] hover:border-[#B30B0B] transition-colors"
                >
                  <Linkedin className="w-4 h-4 text-[#E11D2E]" />
                  <span className="text-xs font-mono text-[#F5F0F0] truncate">
                    {socials.linkedin.replace('https://', '')}
                  </span>
                </a>
                <a
                  href={socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-[#120708] hover:bg-[#8A0303]/25 border border-[#261012] hover:border-[#B30B0B] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-rose-400" />
                  <span className="text-xs font-mono text-[#F5F0F0] truncate">
                    {socials.instagram.replace('https://', '')}
                  </span>
                </a>
                <a
                  href={`mailto:${socials.email}`}
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-[#120708] hover:bg-[#8A0303]/25 border border-[#261012] hover:border-[#B30B0B] transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#E11D2E]" />
                  <span className="text-xs font-mono text-[#F5F0F0] truncate">{socials.email}</span>
                </a>
              </div>

              <p className="text-[11px] font-mono text-center text-[#B8A9A9]">
                Klik kartu untuk kembali ↻
              </p>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      <div className="mt-4 flex items-center gap-2 px-4 py-2 rounded-full bg-[#120708]/85 border border-[#8A0303]/40 text-xs font-mono text-[#B8A9A9]">
        <RotateCw className="w-3.5 h-3.5 text-[#E11D2E]" />
        <span>Tarik kartu atau klik untuk membalik</span>
      </div>
    </div>
  );
}
