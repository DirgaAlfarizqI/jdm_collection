import { motion } from 'framer-motion';
import { Calendar, MapPin, Flag, Car } from 'lucide-react';
import { eventsData } from '../../data/cars';

export default function EventsSection() {
  return (
    <section
      id="event"
      aria-label="Event dan Meetup JDM"
      className="py-24 relative bg-[#FAF7F7] dark:bg-[#0A0405]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-14"
        >
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#8A0303]/15 border border-[#8A0303]/40 text-[#8A0303] dark:text-[#E11D2E] text-xs font-mono uppercase tracking-wider mb-3">
            <Flag className="w-3.5 h-3.5" /> TRACK & NIGHT MEETS
          </span>
          <h2 className="font-racing font-black uppercase tracking-wider text-4xl sm:text-5xl text-neutral-900 dark:text-[#F5F0F0]">
            JADWAL EVENT, CAR MEET & TOUGE RUN
          </h2>
        </motion.div>

        {/* Events Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {eventsData.map((evt, idx) => (
            <motion.article
              key={evt.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="group rounded-3xl bg-white dark:bg-[#120708] border border-neutral-200 dark:border-[#261012] hover:border-[#E11D2E] overflow-hidden shadow-lg flex flex-col justify-between transition-all"
            >
              <div>
                <div className="relative h-52 overflow-hidden bg-[#0A0405]">
                  <img
                    src={evt.image}
                    alt={evt.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#120708] via-transparent to-transparent" />

                  <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#0A0405]/90 border border-[#8A0303]/60 text-xs font-mono font-bold text-[#E11D2E]">
                    {evt.type}
                  </span>

                  <span
                    className={`absolute top-3.5 right-3.5 px-3 py-1 rounded-full text-[11px] font-mono font-bold ${
                      evt.status === 'Upcoming'
                        ? 'bg-[#8A0303] text-[#F5F0F0] shadow-[0_0_15px_#E11D2E]'
                        : 'bg-[#0A0405]/85 text-[#B8A9A9] border border-[#261012]'
                    }`}
                  >
                    {evt.status === 'Upcoming' ? '● UPCOMING MEET' : 'COMPLETED'}
                  </span>
                </div>

                <div className="p-6">
                  <p className="text-xs font-mono font-bold text-[#E11D2E] mb-1">
                    {evt.subtitle}
                  </p>
                  <h3 className="font-heading font-bold text-xl text-neutral-900 dark:text-[#F5F0F0] mb-3">
                    {evt.title}
                  </h3>

                  <div className="space-y-1.5 text-xs font-mono text-neutral-600 dark:text-[#B8A9A9] mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[#E11D2E]" />
                      <span>{evt.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#E11D2E]" />
                      <span>{evt.location}</span>
                    </div>
                  </div>

                  <p className="text-sm text-neutral-600 dark:text-[#B8A9A9] leading-relaxed mb-4">
                    {evt.description}
                  </p>
                </div>
              </div>

              {/* Featured Units Footer */}
              <div className="px-6 py-4 border-t border-neutral-100 dark:border-[#261012] bg-neutral-50/60 dark:bg-[#0D0506]">
                <span className="block text-[10px] font-mono text-[#B8A9A9] uppercase mb-2">
                  UNIT GARASI YANG TAMPIL:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {evt.featuredCars.map((c) => (
                    <span
                      key={c}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white dark:bg-[#120708] border border-neutral-200 dark:border-[#261012] text-[11px] font-mono text-neutral-800 dark:text-[#F5F0F0]"
                    >
                      <Car className="w-3 h-3 text-[#E11D2E]" />
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
