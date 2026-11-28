import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  UserCheck,
  MapPin,
  GraduationCap,
  Terminal,
  Download,
  Mail,
} from 'lucide-react';
import { portfolioConfig, StatItem } from '../../config/portfolio';
import MagneticButton from '../ui/MagneticButton';

function AnimatedCounter({ item }: { item: StatItem }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 1600;
    const totalFrames = Math.round(duration / 16);
    const increment = item.value / totalFrames;

    const counter = setInterval(() => {
      start += increment;
      if (start >= item.value) {
        setCount(item.value);
        clearInterval(counter);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(counter);
  }, [isInView, item.value]);

  return (
    <div
      ref={ref}
      className="p-5 rounded-2xl bg-white dark:bg-[#120708] border border-neutral-200 dark:border-[#261012] hover:border-[#B30B0B] transition-all duration-300 shadow-sm"
    >
      <div className="text-3xl sm:text-4xl font-heading font-extrabold text-[#8A0303] dark:text-[#E11D2E] tracking-tight mb-1">
        {count}
        <span>{item.suffix}</span>
      </div>
      <p className="text-xs sm:text-sm font-medium text-neutral-600 dark:text-[#B8A9A9]">
        {item.label}
      </p>
    </div>
  );
}

export default function AboutSection() {
  const { identity, stats, socials } = portfolioConfig;
  const [photoSrc, setPhotoSrc] = useState(identity.aboutPhoto);

  return (
    <section
      id="about"
      className="py-24 relative overflow-hidden bg-[#FAF7F7] dark:bg-[#0A0405] border-t border-neutral-200/70 dark:border-[#261012]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8A0303]/15 border border-[#8A0303]/40 text-[#8A0303] dark:text-[#E11D2E] text-xs font-mono uppercase tracking-wider mb-3">
            <UserCheck className="w-3.5 h-3.5" /> Tentang Saya
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-neutral-900 dark:text-[#F5F0F0] tracking-tight">
            Dedikasi pada Rekayasa Perangkat Lunak & Arsitektur Modern
          </h2>
        </motion.div>

        {/* Two-Column Layout: Profile Photo Left, Personal Info + Description + Stats + Download CV Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT COLUMN: Profile Photo (/public/images/foto-about.jpg with fallback) */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl p-6 bg-white dark:bg-[#120708] border border-neutral-200 dark:border-[#261012] shadow-xl overflow-hidden group">
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#8A0303]/20 rounded-full blur-3xl pointer-events-none" />

              <div className="relative aspect-[4/4.3] rounded-2xl overflow-hidden bg-[#0A0405] border border-neutral-200/40 dark:border-[#261012]">
                <img
                  src={photoSrc}
                  onError={() => setPhotoSrc(identity.fallbackPhoto)}
                  alt={`Foto profil ${identity.name}`}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-3 left-3 right-3 p-3.5 rounded-xl bg-[#0A0405]/90 backdrop-blur-md border border-[#261012] flex items-center justify-between">
                  <div>
                    <p className="text-[11px] font-mono text-[#E11D2E]">{identity.faculty}</p>
                    <p className="text-sm font-heading font-bold text-[#F5F0F0]">
                      {identity.name}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-[#8A0303]/30 border border-[#B30B0B]/50 text-[#F5F0F0] text-[10px] font-mono font-semibold">
                    {identity.nim}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Description, Personal Info, Count-Up Stats & Download CV Button */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            {/* Narrative Description */}
            <div className="space-y-4 text-base text-neutral-700 dark:text-[#B8A9A9] leading-relaxed mb-8">
              {identity.aboutStory.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Structured Personal Information Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-5 rounded-2xl bg-white dark:bg-[#120708] border border-neutral-200 dark:border-[#261012] mb-8">
              <div className="flex items-start gap-3">
                <GraduationCap className="w-5 h-5 text-[#E11D2E] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-mono uppercase text-neutral-500 dark:text-[#B8A9A9]">
                    Kampus & Jurusan
                  </p>
                  <p className="text-sm font-semibold text-neutral-900 dark:text-[#F5F0F0]">
                    {identity.campus} — {identity.faculty}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Terminal className="w-5 h-5 text-[#E11D2E] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-mono uppercase text-neutral-500 dark:text-[#B8A9A9]">
                    Peran Utama
                  </p>
                  <p className="text-sm font-semibold text-neutral-900 dark:text-[#F5F0F0]">
                    {identity.role}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#E11D2E] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-mono uppercase text-neutral-500 dark:text-[#B8A9A9]">
                    Domisili & Status
                  </p>
                  <p className="text-sm font-semibold text-neutral-900 dark:text-[#F5F0F0]">
                    {identity.location} ({identity.status})
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#E11D2E] shrink-0 mt-0.5" />
                <div>
                  <p className="text-[11px] font-mono uppercase text-neutral-500 dark:text-[#B8A9A9]">
                    Kontak Email
                  </p>
                  <p className="text-sm font-semibold text-neutral-900 dark:text-[#F5F0F0] truncate">
                    {socials.email}
                  </p>
                </div>
              </div>
            </div>

            {/* Count-Up Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {stats.map((item, idx) => (
                <AnimatedCounter key={idx} item={item} />
              ))}
            </div>

            {/* CTA Buttons: Download CV &Lihat Proyek */}
            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton
                href={identity.cvUrl}
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-[#8A0303] hover:bg-[#B30B0B] text-[#F5F0F0] font-heading font-bold text-sm shadow-lg shadow-[#8A0303]/30 transition-all duration-200"
              >
                <Download className="w-4 h-4" />
                <span>Unduh CV</span>
              </MagneticButton>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-white dark:bg-[#120708] hover:bg-neutral-100 dark:hover:bg-[#1C0A0C] text-neutral-900 dark:text-[#F5F0F0] border border-neutral-300 dark:border-[#261012] hover:border-[#B30B0B] font-heading font-bold text-sm transition-all duration-200"
              >
                <span>Lihat Karya & Proyek</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
