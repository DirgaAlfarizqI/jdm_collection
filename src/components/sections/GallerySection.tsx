import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Film, MapPin, Maximize2, X } from 'lucide-react';
import { galleryData, GalleryMediaItem } from '../../data/cars';

export default function GallerySection() {
  const [filterEvent, setFilterEvent] = useState<string>('Semua');
  const [selectedItem, setSelectedItem] = useState<GalleryMediaItem | null>(null);

  const categories = [
    'Semua',
    'Track Day',
    'Night Run',
    'Car Meet',
    'Garage Build',
  ];

  const filteredItems =
    filterEvent === 'Semua'
      ? galleryData
      : galleryData.filter((g) => g.eventCategory === filterEvent);

  return (
    <section
      id="galeri"
      aria-label="Galeri Foto dan Video JDM"
      className="py-24 relative bg-neutral-100/70 dark:bg-[#120708] border-y border-neutral-200/70 dark:border-[#261012]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Pills */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block text-xs font-mono font-bold uppercase tracking-[0.25em] text-[#E11D2E] mb-2">
              VISUAL ARCHIVE
            </span>
            <h2 className="font-racing font-black uppercase tracking-wider text-4xl sm:text-5xl text-neutral-900 dark:text-[#F5F0F0]">
              GALERI & DOKUMENTASI
            </h2>
          </motion.div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilterEvent(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono font-semibold transition-all ${
                  filterEvent === cat
                    ? 'bg-[#8A0303] text-[#F5F0F0] shadow-md shadow-[#8A0303]/30'
                    : 'bg-white dark:bg-[#0A0405] text-neutral-600 dark:text-[#B8A9A9] border border-neutral-200 dark:border-[#261012] hover:border-[#B30B0B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry-style Responsive Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedItem(item)}
                className={`group relative rounded-3xl overflow-hidden bg-[#0A0405] border border-neutral-200 dark:border-[#261012] hover:border-[#E11D2E] cursor-pointer shadow-lg ${
                  item.aspect === 'wide' ? 'sm:col-span-2 h-72 sm:h-80' : 'h-72 sm:h-80'
                }`}
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0405] via-[#0A0405]/25 to-transparent" />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-[#0A0405]/85 backdrop-blur-md border border-[#8A0303]/60 text-[11px] font-mono font-bold text-[#E11D2E]">
                    {item.eventCategory}
                  </span>

                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0A0405]/85 backdrop-blur-md border border-[#261012] text-[10px] font-mono text-[#F5F0F0]">
                    {item.type === 'video' ? (
                      <>
                        <Film className="w-3 h-3 text-[#E11D2E]" /> SHORT CLIP
                      </>
                    ) : (
                      <>
                        <Camera className="w-3 h-3 text-[#E11D2E]" /> HD PHOTO
                      </>
                    )}
                  </span>
                </div>

                {/* Bottom Caption */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-mono text-[#E11D2E] flex items-center gap-1 mb-0.5">
                      <MapPin className="w-3 h-3" /> {item.location}
                    </p>
                    <h3 className="font-heading font-bold text-base text-[#F5F0F0]">
                      {item.title}
                    </h3>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#8A0303]/90 text-[#F5F0F0] opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-[95] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-[#120708] border border-[#8A0303]/60 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Tutup pratinjau"
                className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-[#8A0303] text-[#F5F0F0]"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={selectedItem.imageUrl}
                alt={selectedItem.title}
                className="w-full max-h-[72vh] object-cover"
              />
              <div className="p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-mono text-[#E11D2E]">
                    {selectedItem.eventCategory} • {selectedItem.location}
                  </span>
                  <h4 className="font-heading font-bold text-lg text-[#F5F0F0]">
                    {selectedItem.title}
                  </h4>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#0A0405] border border-[#8A0303]/50 text-xs font-mono text-[#F5F0F0]">
                  Unit: {selectedItem.carLabel}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
