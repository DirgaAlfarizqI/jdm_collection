import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ChevronLeft, ChevronRight, ExternalLink, ShieldCheck } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolio';

export default function CertificatesSection() {
  const { certificates } = portfolioConfig;
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % certificates.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + certificates.length) % certificates.length);
  };

  return (
    <section
      id="certificates"
      className="py-24 relative overflow-hidden bg-[#FAF7F7] dark:bg-[#0A0405]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Carousel Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8A0303]/15 border border-[#8A0303]/40 text-[#8A0303] dark:text-[#E11D2E] text-xs font-mono uppercase tracking-wider mb-3">
              <Award className="w-3.5 h-3.5" /> Sertifikat & Prestasi
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-neutral-900 dark:text-[#F5F0F0] tracking-tight">
              Lisensi & Penghargaan Kompetisi
            </h2>
          </motion.div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Sertifikat sebelumnya"
              className="p-3 rounded-2xl bg-white dark:bg-[#120708] hover:bg-[#8A0303] hover:text-[#F5F0F0] text-neutral-700 dark:text-[#F5F0F0] border border-neutral-200 dark:border-[#261012] transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Sertifikat berikutnya"
              className="p-3 rounded-2xl bg-white dark:bg-[#120708] hover:bg-[#8A0303] hover:text-[#F5F0F0] text-neutral-700 dark:text-[#F5F0F0] border border-neutral-200 dark:border-[#261012] transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Swipeable Carousel Track */}
        <div className="relative overflow-hidden">
          <motion.div
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -45) nextSlide();
              if (info.offset.x > 45) prevSlide();
            }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 cursor-grab active:cursor-grabbing"
          >
            {certificates.map((cert, index) => {
              const isHighlighted = index === activeIndex;
              return (
                <motion.div
                  key={cert.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                  onClick={() => setActiveIndex(index)}
                  className={`p-6 rounded-3xl border transition-all duration-300 flex flex-col justify-between ${
                    isHighlighted
                      ? 'bg-gradient-to-br from-[#8A0303]/15 via-white to-white dark:from-[#8A0303]/25 dark:via-[#120708] dark:to-[#120708] border-[#B30B0B] shadow-xl shadow-[#8A0303]/15 scale-[1.01]'
                      : 'bg-white dark:bg-[#120708] border-neutral-200/80 dark:border-[#261012] hover:border-[#B30B0B]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-[#8A0303]/15 text-[#8A0303] dark:text-[#E11D2E] border border-[#8A0303]/35">
                        {cert.category}
                      </span>
                      <span className="text-xs font-mono text-neutral-400 dark:text-[#B8A9A9]">
                        {cert.date}
                      </span>
                    </div>

                    <h3 className="text-lg font-heading font-extrabold text-neutral-900 dark:text-[#F5F0F0] mb-2">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-neutral-600 dark:text-[#B8A9A9] mb-4">
                      Diterbitkan oleh <strong>{cert.issuer}</strong>
                    </p>
                  </div>

                  <div className="pt-4 border-t border-neutral-100 dark:border-[#261012] flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-neutral-500 dark:text-[#B8A9A9]">
                      <ShieldCheck className="w-4 h-4 text-[#E11D2E]" />
                      ID: {cert.credentialId}
                    </span>

                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-xs font-heading font-bold text-[#8A0303] dark:text-[#E11D2E] hover:underline"
                    >
                      <span>Kredensial</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Carousel Pagination Dots */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {certificates.map((cert, idx) => (
              <button
                key={cert.id}
                type="button"
                aria-label={`Pilih sertifikat ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === activeIndex
                    ? 'w-8 bg-[#8A0303]'
                    : 'w-2 bg-neutral-300 dark:bg-[#261012] hover:bg-[#B30B0B]'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
