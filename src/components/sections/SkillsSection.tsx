import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Cpu,
  Code2,
  Database,
  Cloud,
  Layers,
  Terminal,
  GitBranch,
  Sparkles,
  Box,
} from 'lucide-react';
import { portfolioConfig, SkillItem } from '../../config/portfolio';

function getSkillIcon(iconKey: string) {
  switch (iconKey) {
    case 'react':
    case 'typescript':
      return <Code2 className="w-5 h-5" />;
    case 'database':
      return <Database className="w-5 h-5" />;
    case 'cloud':
    case 'docker':
      return <Cloud className="w-5 h-5" />;
    case 'git':
      return <GitBranch className="w-5 h-5" />;
    case 'three':
      return <Box className="w-5 h-5" />;
    case 'motion':
    case 'tailwind':
      return <Sparkles className="w-5 h-5" />;
    case 'node':
    case 'go':
    case 'python':
      return <Terminal className="w-5 h-5" />;
    default:
      return <Layers className="w-5 h-5" />;
  }
}

function SkillBadge({ skill }: { skill: SkillItem }) {
  return (
    <div className="group relative flex items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-white dark:bg-[#0A0405] border border-neutral-200/80 dark:border-[#261012] hover:border-[#B30B0B] shadow-sm hover:shadow-[#8A0303]/15 transition-all duration-300 shrink-0">
      <div className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 bg-[#8A0303]/15 text-[#8A0303] dark:text-[#E11D2E] border border-[#8A0303]/35 group-hover:bg-[#8A0303] group-hover:text-[#F5F0F0]">
        {getSkillIcon(skill.iconKey)}
      </div>
      <div>
        <h3 className="text-sm font-heading font-bold text-neutral-900 dark:text-[#F5F0F0] group-hover:text-[#B30B0B] dark:group-hover:text-[#E11D2E] transition-colors">
          {skill.name}
        </h3>
        <p className="text-[11px] font-mono text-neutral-500 dark:text-[#B8A9A9]">
          {skill.category} • {skill.level}
        </p>
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const { skills } = portfolioConfig;
  const categories = ['Semua', 'Frontend', 'Backend', 'Cloud & DevOps'] as const;
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');

  const filteredSkills =
    selectedCategory === 'Semua'
      ? skills
      : skills.filter((s) => s.category === selectedCategory);

  const marqueeItems = [...skills, ...skills];

  return (
    <section
      id="skills"
      className="py-24 relative bg-neutral-100/70 dark:bg-[#120708] border-y border-neutral-200/70 dark:border-[#261012] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8A0303]/15 border border-[#8A0303]/40 text-[#8A0303] dark:text-[#E11D2E] text-xs font-mono uppercase tracking-wider mb-3">
              <Cpu className="w-3.5 h-3.5" /> Tech Stack & Keahlian
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-neutral-900 dark:text-[#F5F0F0] tracking-tight">
              Arsenal Teknologi Modern
            </h2>
          </motion.div>

          {/* Category filter pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-semibold transition-all duration-200 ${
                  selectedCategory === cat
                    ? 'bg-[#8A0303] text-[#F5F0F0] shadow-md shadow-[#8A0303]/25'
                    : 'bg-white dark:bg-[#0A0405] text-neutral-600 dark:text-[#B8A9A9] border border-neutral-200 dark:border-[#261012] hover:border-[#B30B0B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Infinite Moving Marquee Row */}
      <div className="relative w-full overflow-hidden py-3 mb-12">
        <div className="flex w-max gap-4 animate-marquee hover:[animation-play-state:paused]">
          {marqueeItems.map((skill, idx) => (
            <SkillBadge key={`${skill.name}-${idx}`} skill={skill} />
          ))}
        </div>
      </div>

      {/* Interactive Filterable Skills Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        >
          {filteredSkills.map((skill) => (
            <motion.div
              layout
              key={skill.name}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
            >
              <SkillBadge skill={skill} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
