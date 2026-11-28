import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Gauge, Cpu, ShieldAlert, Trash2 } from 'lucide-react';
import { JdmCar } from '../../data/cars';

function getStatusBadgeStyle(status: JdmCar['status']) {
  switch (status) {
    case 'Show Car':
      return 'bg-[#8A0303] text-[#F5F0F0] border-[#E11D2E] shadow-[0_0_15px_rgba(225,29,46,0.5)]';
    case 'Daily':
      return 'bg-[#120708]/90 text-[#F5F0F0] border-[#F5F0F0]/40';
    case 'Project':
      return 'bg-[#120708]/90 text-[#E11D2E] border-[#B30B0B]';
    case 'Dijual':
      return 'bg-[#E11D2E] text-[#F5F0F0] border-[#F5F0F0] shadow-[0_0_18px_rgba(225,29,46,0.75)]';
  }
}

interface CarCardProps {
  car: JdmCar;
  onDelete?: (id: string) => void;
}

export default function CarCard({ car, onDelete }: CarCardProps) {
  const [imgSrc, setImgSrc] = useState(car.mainImage);

  // Subtle 3D Tilt on Mouse Move (Transform only for 60fps)
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), {
    stiffness: 200,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), {
    stiffness: 200,
    damping: 22,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.35 }}
      style={{ rotateX, rotateY, willChange: 'transform, opacity' }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative rounded-3xl bg-white dark:bg-[#120708] border border-neutral-200/80 dark:border-[#261012] hover:border-[#E11D2E] shadow-md hover:shadow-[0_20px_60px_-15px_rgba(179,11,11,0.45)] transition-all duration-300 overflow-hidden perspective-1000 flex flex-col justify-between"
    >
      {onDelete && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onDelete(car.id);
          }}
          title="Hapus mobil ini"
          aria-label={`Hapus ${car.name}`}
          className="absolute top-3.5 right-28 z-20 p-2 rounded-full bg-[#0A0405]/85 hover:bg-[#E11D2E] text-[#B8A9A9] hover:text-[#F5F0F0] border border-[#261012] transition-colors"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      )}

      <Link
        to={`/car/${car.slug}`}
        aria-label={`Lihat spesifikasi dan cerita ${car.year} ${car.name}`}
        className="flex flex-col h-full justify-between focus:outline-none"
      >
        <div>
          {/* Top Image Showcase with Headlight Red Glow & Quick Spec Overlay on Hover */}
          <div className="relative h-60 sm:h-64 overflow-hidden bg-[#0A0405]">
            <img
              src={imgSrc}
              onError={() => setImgSrc(car.fallbackImage)}
              alt={`${car.year} ${car.name} (${car.chassisCode})`}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
            />

            {/* Dark vignette bottom gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#120708] via-[#120708]/35 to-transparent" />

            {/* "Headlights Igniting" Red Lens Flare Glow on Card Hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
              <div className="absolute bottom-6 left-1/4 w-28 h-12 rounded-full bg-[#E11D2E]/50 blur-xl" />
              <div className="absolute bottom-6 right-1/4 w-28 h-12 rounded-full bg-[#FFF7ED]/40 blur-xl" />
              <div className="absolute bottom-10 inset-x-8 h-0.5 bg-gradient-to-r from-transparent via-[#E11D2E] to-transparent blur-[1px]" />
            </div>

            {/* Top Left Chassis Code & Year Pill */}
            <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5">
              <span className="px-3 py-1 rounded-full bg-[#0A0405]/90 backdrop-blur-md border border-[#8A0303]/70 text-xs font-mono font-bold text-[#E11D2E]">
                {car.chassisCode}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#0A0405]/85 backdrop-blur-md border border-[#261012] text-xs font-mono font-semibold text-[#F5F0F0]">
                {car.year}
              </span>
            </div>

            {/* Top Right Status Label (Daily / Project / Show Car / Dijual) */}
            <span
              className={`absolute top-3.5 right-3.5 px-3 py-1 rounded-full border text-[11px] font-mono font-bold uppercase tracking-wider ${getStatusBadgeStyle(
                car.status
              )}`}
            >
              {car.status}
            </span>

            {/* Hover Slide-Up Telemetry Bar */}
            <div className="absolute bottom-3 left-3.5 right-3.5 p-2.5 rounded-2xl bg-[#0A0405]/90 backdrop-blur-md border border-[#8A0303]/60 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-between text-[11px] font-mono text-[#F5F0F0]">
              <span className="inline-flex items-center gap-1 text-[#E11D2E] font-bold">
                <Gauge className="w-3.5 h-3.5" /> {car.power.split('@')[0]}
              </span>
              <span>{car.drivetrain.split(' ')[0]}</span>
              <span className="text-[#B8A9A9]">0-100: {car.zeroToHundred}</span>
            </div>
          </div>

          {/* Card Content Body */}
          <div className="p-6">
            <div className="flex items-center justify-between text-xs font-mono text-[#B8A9A9] mb-1">
              <span>
                {car.brand.toUpperCase()} • ERA {car.era.toUpperCase()}
              </span>
              <span className="text-[11px] text-[#E11D2E] font-bold">{car.color}</span>
            </div>

            <h3 className="font-racing font-black uppercase tracking-wide text-2xl sm:text-3xl text-neutral-900 dark:text-[#F5F0F0] group-hover:text-[#E11D2E] transition-colors mb-2">
              {car.name}
            </h3>

            <p className="text-xs font-mono text-neutral-600 dark:text-[#B8A9A9] mb-4 line-clamp-2">
              {car.shortHighlight}
            </p>

            {/* Engine & Transmission Spec Pills */}
            <div className="grid grid-cols-2 gap-2 pt-3 border-t border-neutral-200/70 dark:border-[#261012]">
              <div className="p-2.5 rounded-xl bg-neutral-100 dark:bg-[#0A0405] border border-neutral-200/60 dark:border-[#261012]">
                <span className="block text-[10px] font-mono text-[#B8A9A9] uppercase">
                  MESIN
                </span>
                <span className="text-xs font-mono font-bold text-neutral-900 dark:text-[#F5F0F0] truncate block">
                  {car.engine}
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-neutral-100 dark:bg-[#0A0405] border border-neutral-200/60 dark:border-[#261012]">
                <span className="block text-[10px] font-mono text-[#B8A9A9] uppercase">
                  TENAGA / TORSI
                </span>
                <span className="text-xs font-mono font-bold text-[#8A0303] dark:text-[#E11D2E] truncate block">
                  {car.power.split('@')[0]} / {car.torque.split('@')[0]}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer CTA */}
        <div className="px-6 py-4 border-t border-neutral-100 dark:border-[#261012] bg-neutral-50/60 dark:bg-[#0D0506] flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-600 dark:text-[#B8A9A9]">
            {car.status === 'Dijual' ? (
              <>
                <ShieldAlert className="w-3.5 h-3.5 text-[#E11D2E]" />
                <strong className="text-[#E11D2E]">Tersedia untuk Akuisisi</strong>
              </>
            ) : (
              <>
                <Cpu className="w-3.5 h-3.5 text-[#E11D2E]" />
                <span>{car.transmission}</span>
              </>
            )}
          </span>

          <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#8A0303] dark:text-[#E11D2E] group-hover:translate-x-1 transition-transform">
            <span>DETAIL SPESIFIKASI</span>
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </Link>
    </motion.article>
  );
}
