import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, CarFront, Plus, X, Check } from 'lucide-react';
import { CarBrand, CarEra, CarStatus, garageConfig, JdmCar } from '../../data/cars';
import { useCarsStore } from '../../hooks/useCarsStore';
import LetterFlipText from '../ui/LetterFlipText';
import FilterBar, { SortOption } from './FilterBar';
import CarCard from './CarCard';

export default function CarGrid() {
  const { allCars, addCar, deleteCar } = useCarsStore();

  const [selectedBrand, setSelectedBrand] = useState<'Semua' | CarBrand>('Semua');
  const [selectedEra, setSelectedEra] = useState<'Semua' | CarEra>('Semua');
  const [selectedStatus, setSelectedStatus] = useState<'Semua' | CarStatus>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('year-desc');

  // Interactive Modal State for Adding User's Own Car & Specifications
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [form, setForm] = useState({
    name: '',
    brand: 'Nissan' as CarBrand,
    chassisCode: '',
    year: '1999',
    era: '90-an' as CarEra,
    status: 'Show Car' as CarStatus,
    color: '',
    engine: '',
    power: '',
    torque: '',
    transmission: '6-Speed Manual',
    drivetrain: 'RWD',
    weight: '1,450 kg',
    topSpeed: '280 km/h',
    zeroToHundred: '4.2 detik',
    mainImage: '',
    shortHighlight: '',
    modList: '',
    storyText: '',
  });

  const filteredAndSortedCars = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = allCars.filter((car) => {
      const matchBrand = selectedBrand === 'Semua' || car.brand === selectedBrand;
      const matchEra = selectedEra === 'Semua' || car.era === selectedEra;
      const matchStatus = selectedStatus === 'Semua' || car.status === selectedStatus;
      const matchQuery =
        !query ||
        car.name.toLowerCase().includes(query) ||
        car.chassisCode.toLowerCase().includes(query) ||
        car.engine.toLowerCase().includes(query) ||
        car.brand.toLowerCase().includes(query) ||
        car.shortHighlight.toLowerCase().includes(query);

      return matchBrand && matchEra && matchStatus && matchQuery;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'year-desc') return b.year - a.year;
      if (sortBy === 'year-asc') return a.year - b.year;
      if (sortBy === 'power-desc') {
        const hpA = parseInt(a.power.replace(/\D/g, ''), 10) || 0;
        const hpB = parseInt(b.power.replace(/\D/g, ''), 10) || 0;
        return hpB - hpA;
      }
      return a.name.localeCompare(b.name);
    });
  }, [allCars, selectedBrand, selectedEra, selectedStatus, searchQuery, sortBy]);

  const handleReset = () => {
    setSelectedBrand('Semua');
    setSelectedEra('Semua');
    setSelectedStatus('Semua');
    setSearchQuery('');
    setSortBy('year-desc');
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) return;

    const slug =
      form.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '') +
      '-' +
      Date.now().toString().slice(-4);

    const imageToUse = form.mainImage.trim() || './images/hero-jdm-bg.jpg';
    const modsArray = form.modList
      .split('\n')
      .map((m) => m.trim())
      .filter(Boolean);

    const newCar: JdmCar = {
      id: `custom-${Date.now()}`,
      slug,
      name: form.name.trim(),
      brand: form.brand,
      model: form.name.trim(),
      chassisCode: form.chassisCode.trim() || 'JDM-SPEC',
      year: Number(form.year) || 1999,
      era: form.era,
      color: form.color.trim() || 'Custom Paint',
      status: form.status,
      engine: form.engine.trim() || 'JDM Performance Engine',
      power: form.power.trim() || '350 HP',
      torque: form.torque.trim() || '420 Nm',
      transmission: form.transmission.trim() || '6-Speed Manual',
      drivetrain: form.drivetrain.trim() || 'RWD',
      weight: form.weight.trim() || '1,400 kg',
      productionNumber: '#CUSTOM-BUILD',
      topSpeed: form.topSpeed.trim() || '280 km/h',
      zeroToHundred: form.zeroToHundred.trim() || '4.0 detik',
      shortHighlight:
        form.shortHighlight.trim() ||
        `${form.engine || 'Tuned Engine'} • ${form.power || 'Custom Spec'}`,
      mainImage: imageToUse,
      fallbackImage: './images/hero-jdm-bg.jpg',
      gallery: [{ url: imageToUse, caption: form.name.trim() }],
      modifications: [
        {
          category: 'Engine & Drivetrain',
          items: modsArray.length > 0 ? modsArray : ['Spesifikasi kustom pemilik garasi'],
        },
      ],
      story: {
        acquiredDate: form.year,
        initialCondition: 'Unit koleksi pribadi garasi.',
        restorationProcess:
          form.storyText.trim() || 'Dirawat dan dimodifikasi sesuai standar garasi.',
        memorableMoment: 'Bagian dari koleksi utama Kurenai Garage.',
      },
      buildTimeline: [
        {
          stage: 'STAGE 01',
          date: form.year,
          title: 'Masuk Koleksi Garasi',
          description:
            form.storyText.trim() || 'Inspeksi penuh dan penyesuaian spesifikasi.',
        },
      ],
    };

    addCar(newCar);
    setIsAddModalOpen(false);
    setForm({
      name: '',
      brand: 'Nissan',
      chassisCode: '',
      year: '1999',
      era: '90-an',
      status: 'Show Car',
      color: '',
      engine: '',
      power: '',
      torque: '',
      transmission: '6-Speed Manual',
      drivetrain: 'RWD',
      weight: '1,450 kg',
      topSpeed: '280 km/h',
      zeroToHundred: '4.2 detik',
      mainImage: '',
      shortHighlight: '',
      modList: '',
      storyText: '',
    });
  };

  return (
    <section
      id="koleksi"
      aria-label="Koleksi Mobil JDM"
      className="py-16 sm:py-28 relative min-h-[65svh] sm:min-h-[100svh] overflow-hidden bg-black flex flex-col justify-center"
    >
      {/* BACKGROUND VIDEO FOR COLLECTION SECTION (Adaptive full-frame on mobile, full cover on laptop) */}
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center bg-black">
        <video
          id="collection-bg-video"
          src={garageConfig.collectionVideo}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-contain sm:object-cover object-center"
        />
        {/* 45% Dark Overlay so cards & specs stay readable over the video */}
        <div className="absolute inset-0 bg-black/45" />
        {/* Deep Seamless Top & Bottom Black Gradients to blend with Hero above and Garage below */}
        <div className="absolute inset-x-0 top-0 h-28 sm:h-56 bg-gradient-to-b from-black via-black/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 sm:h-56 bg-gradient-to-t from-black via-black/85 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Section Heading with Letter Flip & "+ Tambah Mobil" Button */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-10 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start">
            <LetterFlipText
              as="span"
              text="THE JDM VAULT"
              staggerDelay={0.025}
              className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-[0.22em] text-[#E11D2E] mb-2 md:!justify-start"
            />
            <LetterFlipText
              as="h2"
              text="KOLEKSI MOBIL & SPESIFIKASI"
              staggerDelay={0.028}
              letterClassName="text-extrude-white"
              className="font-racing font-black uppercase tracking-wider text-3xl sm:text-5xl text-[#F5F0F0] md:!justify-start"
            />
          </div>

          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 rounded-2xl bg-[#8A0303] hover:bg-[#B30B0B] text-[#F5F0F0] font-racing font-black text-base sm:text-lg tracking-wider uppercase shadow-lg shadow-[#8A0303]/35 border border-[#E11D2E]/50 transition-all"
          >
            <Plus className="w-5 h-5 shrink-0" />
            <span>TAMBAH MOBIL & SPESIFIKASI</span>
          </button>
        </div>

        {/* Show FilterBar only when there is at least 1 car in the collection */}
        {allCars.length > 0 && (
          <FilterBar
            selectedBrand={selectedBrand}
            onSelectBrand={setSelectedBrand}
            selectedEra={selectedEra}
            onSelectEra={setSelectedEra}
            selectedStatus={selectedStatus}
            onSelectStatus={setSelectedStatus}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onReset={handleReset}
            totalCount={filteredAndSortedCars.length}
          />
        )}

        {/* Cars Grid or Clean Bold Typography (No Card Box) */}
        {filteredAndSortedCars.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filteredAndSortedCars.map((car) => (
                <CarCard key={car.id} car={car} onDelete={deleteCar} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="py-12 sm:py-24 text-center max-w-3xl mx-auto px-2">
            <LetterFlipText
              as="h3"
              text={
                allCars.length === 0
                  ? 'GARASI KOLEKSI SIAP DIISI'
                  : 'UNIT MOBIL TIDAK DITEMUKAN'
              }
              staggerDelay={0.03}
              letterClassName="text-extrude-white"
              className="font-racing font-black text-3xl sm:text-6xl text-[#F5F0F0] uppercase tracking-wider mb-3"
            />
            <p className="text-sm sm:text-lg font-bold text-[#F5F0F0]/90 max-w-xl mx-auto mb-8 leading-relaxed drop-shadow-[0_2px_16px_rgba(0,0,0,0.95)]">
              {allCars.length === 0
                ? 'Tambahkan koleksi mobil JDM beserta spesifikasi mesin, tenaga, foto, dan daftar modifikasinya.'
                : 'Tidak ada mobil yang cocok dengan filter pencarian Anda.'}
            </p>
            {allCars.length > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className="px-6 py-2.5 rounded-xl bg-[#8A0303] hover:bg-[#B30B0B] text-[#F5F0F0] text-xs font-mono font-bold transition-colors"
              >
                Reset Filter
              </button>
            )}
          </div>
        )}
      </div>

      {/* MODAL FORM: TAMBAH MOBIL & SPESIFIKASI SENDIRI */}
      <AnimatePresence>
        {isAddModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsAddModalOpen(false)}
            className="fixed inset-0 z-[95] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#120708] border border-[#8A0303]/60 shadow-2xl text-neutral-900 dark:text-[#F5F0F0]"
            >
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-neutral-200 dark:border-[#261012]">
                <div>
                  <span className="text-xs font-mono text-[#E11D2E] uppercase">
                    // CUSTOM GARAGE ENTRY
                  </span>
                  <h3 className="font-racing font-black text-3xl uppercase">
                    TAMBAH KOLEKSI MOBIL & SPESIFIKASI
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="p-2 rounded-xl bg-neutral-100 dark:bg-[#0A0405] text-neutral-600 dark:text-[#B8A9A9] hover:text-[#E11D2E]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleAddSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#B8A9A9] mb-1">
                      Nama Mobil / Model *
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Contoh: Nissan Skyline GT-R R34"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#0A0405] border border-neutral-200 dark:border-[#261012] text-sm focus:border-[#E11D2E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-[#B8A9A9] mb-1">
                      Merek Pabrikan
                    </label>
                    <select
                      value={form.brand}
                      onChange={(e) =>
                        setForm({ ...form, brand: e.target.value as CarBrand })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#0A0405] border border-neutral-200 dark:border-[#261012] text-sm focus:border-[#E11D2E] focus:outline-none"
                    >
                      <option value="Nissan">Nissan</option>
                      <option value="Toyota">Toyota</option>
                      <option value="Honda">Honda</option>
                      <option value="Mazda">Mazda</option>
                      <option value="Subaru">Subaru</option>
                      <option value="Mitsubishi">Mitsubishi</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#B8A9A9] mb-1">
                      Kode Sasis
                    </label>
                    <input
                      type="text"
                      value={form.chassisCode}
                      onChange={(e) => setForm({ ...form, chassisCode: e.target.value })}
                      placeholder="BNR34 / JZA80"
                      className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-[#0A0405] border border-neutral-200 dark:border-[#261012] text-sm focus:border-[#E11D2E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-[#B8A9A9] mb-1">
                      Tahun
                    </label>
                    <input
                      type="number"
                      value={form.year}
                      onChange={(e) => setForm({ ...form, year: e.target.value })}
                      placeholder="1999"
                      className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-[#0A0405] border border-neutral-200 dark:border-[#261012] text-sm focus:border-[#E11D2E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-[#B8A9A9] mb-1">
                      Era
                    </label>
                    <select
                      value={form.era}
                      onChange={(e) => setForm({ ...form, era: e.target.value as CarEra })}
                      className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-[#0A0405] border border-neutral-200 dark:border-[#261012] text-sm focus:border-[#E11D2E] focus:outline-none"
                    >
                      <option value="80-an">80-an</option>
                      <option value="90-an">90-an</option>
                      <option value="2000-an">2000-an</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-[#B8A9A9] mb-1">
                      Status
                    </label>
                    <select
                      value={form.status}
                      onChange={(e) =>
                        setForm({ ...form, status: e.target.value as CarStatus })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-[#0A0405] border border-neutral-200 dark:border-[#261012] text-sm focus:border-[#E11D2E] focus:outline-none"
                    >
                      <option value="Show Car">Show Car</option>
                      <option value="Daily">Daily</option>
                      <option value="Project">Project</option>
                      <option value="Dijual">Dijual</option>
                    </select>
                  </div>
                </div>

                {/* Engine & Performance Specs */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#B8A9A9] mb-1">
                      Mesin (Engine)
                    </label>
                    <input
                      type="text"
                      value={form.engine}
                      onChange={(e) => setForm({ ...form, engine: e.target.value })}
                      placeholder="2.6L RB26DETT Twin-Turbo"
                      className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-[#0A0405] border border-neutral-200 dark:border-[#261012] text-sm focus:border-[#E11D2E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#B8A9A9] mb-1">
                      Tenaga (Horsepower)
                    </label>
                    <input
                      type="text"
                      value={form.power}
                      onChange={(e) => setForm({ ...form, power: e.target.value })}
                      placeholder="640 HP"
                      className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-[#0A0405] border border-neutral-200 dark:border-[#261012] text-sm focus:border-[#E11D2E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#B8A9A9] mb-1">
                      Torsi (Torque)
                    </label>
                    <input
                      type="text"
                      value={form.torque}
                      onChange={(e) => setForm({ ...form, torque: e.target.value })}
                      placeholder="665 Nm"
                      className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-[#0A0405] border border-neutral-200 dark:border-[#261012] text-sm focus:border-[#E11D2E] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#B8A9A9] mb-1">
                      Transmisi
                    </label>
                    <input
                      type="text"
                      value={form.transmission}
                      onChange={(e) => setForm({ ...form, transmission: e.target.value })}
                      placeholder="6-Speed Manual"
                      className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-[#0A0405] border border-neutral-200 dark:border-[#261012] text-sm focus:border-[#E11D2E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#B8A9A9] mb-1">
                      Penggerak (Drivetrain)
                    </label>
                    <input
                      type="text"
                      value={form.drivetrain}
                      onChange={(e) => setForm({ ...form, drivetrain: e.target.value })}
                      placeholder="AWD / RWD"
                      className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-[#0A0405] border border-neutral-200 dark:border-[#261012] text-sm focus:border-[#E11D2E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#B8A9A9] mb-1">
                      Warna Mobil
                    </label>
                    <input
                      type="text"
                      value={form.color}
                      onChange={(e) => setForm({ ...form, color: e.target.value })}
                      placeholder="Midnight Crimson / White"
                      className="w-full px-3 py-2 rounded-xl bg-neutral-50 dark:bg-[#0A0405] border border-neutral-200 dark:border-[#261012] text-sm focus:border-[#E11D2E] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-[#B8A9A9] mb-1">
                    Path / URL Foto Mobil (Kosongkan untuk memakai foto default garasi)
                  </label>
                  <input
                    type="text"
                    value={form.mainImage}
                    onChange={(e) => setForm({ ...form, mainImage: e.target.value })}
                    placeholder="./images/cars/mobil-saya.jpg atau https://..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#0A0405] border border-neutral-200 dark:border-[#261012] text-sm focus:border-[#E11D2E] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-[#B8A9A9] mb-1">
                    Daftar Modifikasi (Pisahkan tiap part dengan baris baru / Enter)
                  </label>
                  <textarea
                    rows={3}
                    value={form.modList}
                    onChange={(e) => setForm({ ...form, modList: e.target.value })}
                    placeholder={"HKS GTIII-RS Twin Turbo\nTomei Expreme Ti Titanium Exhaust\nVolk Racing TE37 18x10.5J"}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#0A0405] border border-neutral-200 dark:border-[#261012] text-sm focus:border-[#E11D2E] focus:outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase text-[#B8A9A9] mb-1">
                    Cerita Singkat / Catatan Restorasi
                  </label>
                  <textarea
                    rows={2}
                    value={form.storyText}
                    onChange={(e) => setForm({ ...form, storyText: e.target.value })}
                    placeholder="Ceritakan sejarah singkat atau proses build mobil ini..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-neutral-50 dark:bg-[#0A0405] border border-neutral-200 dark:border-[#261012] text-sm focus:border-[#E11D2E] focus:outline-none resize-none"
                  />
                </div>

                <div className="pt-3 flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="px-5 py-2.5 rounded-xl bg-neutral-200 dark:bg-[#0A0405] text-xs font-mono font-bold"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#8A0303] hover:bg-[#B30B0B] text-[#F5F0F0] font-racing font-black text-lg tracking-wider uppercase shadow-lg"
                  >
                    <Check className="w-4 h-4" />
                    <span>SIMPAN KE KOLEKSI</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
