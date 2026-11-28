import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, GraduationCap, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolio';

export default function TimelineSection() {
  const { timeline } = portfolioConfig;
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 80%'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
  });

  return (
    <section
      id="timeline"
      className="py-24 relative bg-neutral-100/70 dark:bg-[#120708] border-y border-neutral-200/70 dark:border-[#261012]"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8A0303]/15 border border-[#8A0303]/40 text-[#8A0303] dark:text-[#E11D2E] text-xs font-mono uppercase tracking-wider mb-3">
            <Briefcase className="w-3.5 h-3.5" /> Perjalanan Akademik & Karir
          </span>
          <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-neutral-900 dark:text-[#F5F0F0] tracking-tight">
            Pendidikan & Pengalaman
          </h2>
        </motion.div>

        {/* Vertical Timeline Container */}
        <div ref={containerRef} className="relative pl-8 sm:pl-12">
          {/* Background Static Line */}
          <div className="absolute top-2 bottom-2 left-3.5 sm:left-5 w-0.5 bg-neutral-300 dark:bg-[#261012] rounded-full" />

          {/* Scroll-Drawn Animated Crimson Line */}
          <motion.div
            style={{ scaleY }}
            className="absolute top-2 bottom-2 left-3.5 sm:left-5 w-0.5 bg-gradient-to-b from-[#8A0303] via-[#B30B0B] to-[#E11D2E] origin-top rounded-full shadow-[0_0_14px_rgba(225,29,46,0.85)]"
          />

          <div className="space-y-10">
            {timeline.map((item, idx) => {
              const isEdu = item.type === 'education';
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="relative group"
                >
                  {/* Timeline Node Icon */}
                  <div className="absolute -left-8 sm:-left-12 top-1.5 w-8 h-8 sm:w-10 sm:h-10 rounded-2xl bg-white dark:bg-[#0A0405] border-2 border-[#B30B0B] text-[#8A0303] dark:text-[#E11D2E] flex items-center justify-center shadow-md group-hover:bg-[#8A0303] group-hover:text-[#F5F0F0] transition-colors">
                    {isEdu ? (
                      <GraduationCap className="w-4 h-4 sm:w-5 sm:h-5" />
                    ) : (
                      <Briefcase className="w-4 h-4 sm:w-5 sm:h-5" />
                    )}
                  </div>

                  {/* Timeline Card */}
                  <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#0A0405] border border-neutral-200/80 dark:border-[#261012] hover:border-[#B30B0B] shadow-sm transition-all duration-300">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#8A0303]/15 text-[#8A0303] dark:text-[#E11D2E] border border-[#8A0303]/35">
                        {isEdu ? 'PENDIDIKAN' : 'PENGALAMAN'}
                      </span>

                      <div className="flex items-center gap-4 text-xs font-mono text-neutral-500 dark:text-[#B8A9A9]">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#E11D2E]" />
                          {item.period}
                        </span>
                        <span className="hidden sm:inline-flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#E11D2E]" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-xl font-heading font-extrabold text-neutral-900 dark:text-[#F5F0F0]">
                      {item.role}
                    </h3>
                    <p className="text-sm font-semibold text-[#8A0303] dark:text-[#E11D2E] mb-3">
                      {item.organization}
                    </p>
                    <p className="text-sm text-neutral-600 dark:text-[#B8A9A9] leading-relaxed mb-4">
                      {item.description}
                    </p>

                    <ul className="space-y-2">
                      {item.highlights.map((point, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-600 dark:text-[#B8A9A9]"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#E11D2E] shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
