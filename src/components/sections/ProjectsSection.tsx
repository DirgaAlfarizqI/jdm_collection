import React, { useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ExternalLink, Github, FolderGit2, Sparkles } from 'lucide-react';
import { portfolioConfig, ProjectItem } from '../../config/portfolio';

function TiltProjectCard({ project }: { project: ProjectItem }) {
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
      style={{ rotateX, rotateY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative rounded-3xl bg-white dark:bg-[#120708] border border-neutral-200/80 dark:border-[#261012] hover:border-[#B30B0B] shadow-sm hover:shadow-2xl hover:shadow-[#8A0303]/15 transition-all duration-300 flex flex-col justify-between overflow-hidden perspective-1000"
    >
      <div>
        {/* Project Preview Image */}
        <div className="relative h-52 overflow-hidden bg-[#0A0405]">
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#120708] via-[#120708]/25 to-transparent" />

          {/* Category Badge */}
          <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#0A0405]/85 backdrop-blur-md border border-[#261012] text-[11px] font-mono font-semibold text-[#E11D2E]">
            {project.category}
          </span>

          {project.featured && (
            <span className="absolute top-3.5 right-3.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#8A0303] text-[#F5F0F0] text-[10px] font-mono font-bold shadow-md">
              <Sparkles className="w-3 h-3" /> Unggulan
            </span>
          )}
        </div>

        {/* Project Body */}
        <div className="p-6">
          <h3 className="text-xl font-heading font-extrabold text-neutral-900 dark:text-[#F5F0F0] group-hover:text-[#B30B0B] dark:group-hover:text-[#E11D2E] transition-colors mb-2">
            {project.title}
          </h3>
          <p className="text-sm text-neutral-600 dark:text-[#B8A9A9] leading-relaxed mb-5">
            {project.description}
          </p>

          {/* Tech Stack Tags */}
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-lg bg-neutral-100 dark:bg-[#0A0405] border border-neutral-200/60 dark:border-[#261012] text-neutral-700 dark:text-[#B8A9A9] text-[11px] font-mono"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons Footer */}
      <div className="px-6 py-4 border-t border-neutral-100 dark:border-[#261012] flex items-center justify-between gap-3">
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-heading font-bold text-[#8A0303] dark:text-[#E11D2E] hover:text-[#B30B0B] transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          <span>Live Demo</span>
        </a>

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-neutral-100 dark:bg-[#0A0405] hover:bg-[#8A0303] hover:text-[#F5F0F0] text-neutral-700 dark:text-[#B8A9A9] border border-neutral-200 dark:border-[#261012] text-xs font-mono transition-colors"
        >
          <Github className="w-3.5 h-3.5" />
          <span>Source Code</span>
        </a>
      </div>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const { projects } = portfolioConfig;
  const categories = ['Semua', 'Web App', 'Cloud & AI', 'Mobile & IoT'] as const;
  const [activeCategory, setActiveCategory] = useState<string>('Semua');

  const filteredProjects =
    activeCategory === 'Semua'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="py-24 relative bg-[#FAF7F7] dark:bg-[#0A0405]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Animated Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8A0303]/15 border border-[#8A0303]/40 text-[#8A0303] dark:text-[#E11D2E] text-xs font-mono uppercase tracking-wider mb-3">
              <FolderGit2 className="w-3.5 h-3.5" /> Portofolio Proyek
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-neutral-900 dark:text-[#F5F0F0] tracking-tight">
              Karya & Eksplorasi Rekayasa
            </h2>
          </motion.div>

          {/* Animated Filter Pills */}
          <div className="flex flex-wrap gap-2 p-1.5 rounded-2xl bg-neutral-100 dark:bg-[#120708] border border-neutral-200 dark:border-[#261012] w-fit">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-colors ${
                    isActive
                      ? 'text-[#F5F0F0]'
                      : 'text-neutral-600 dark:text-[#B8A9A9] hover:text-neutral-900 dark:hover:text-[#F5F0F0]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeProjectFilter"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-[#8A0303] shadow-sm -z-10"
                    />
                  )}
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <TiltProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
