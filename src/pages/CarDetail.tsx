import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Gauge,
  Wrench,
  History,
  Maximize2,
  RotateCw,
  X,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import { garageConfig, JdmCar } from '../data/cars';
import { useCarsStore } from '../hooks/useCarsStore';
import SpeedWipeTransition from '../components/ui/SpeedWipeTransition';

/**
 * Interactive 360-Degree Turntable Inspection Viewer
 * Allows the visitor to drag left/right to rotate the car inspection angle 0° - 360°.
 */
function Car360Turntable({ car }: { car: JdmCar }) {
  const [angle, setAngle] = useState(35);

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-[#120708] border border-[#8A0303]/50 shadow-2xl text-[#F5F0F0]">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#E11D2E] uppercase">
            <RotateCw className="w-3.5 h-3.5 animate-spin" /> INTERACTIVE 360° STUDIO TURNTABLE
          </span>
          <h3 className="font-racing font-black text-2xl sm:text-3xl tracking-wide uppercase">
            {car.year} {car.name} ({car.chassisCode})
          </h3>
        </div>
        <span className="px-3.5 py-1.5 rounded-full bg-[#0A0405] border border-[#8A0303]/60 text-xs font-mono font-bold text-[#E11D2E]">
          SUDUT ROTASI: {angle}°
        </span>
      </div>

      {/* 3D Perspective Turntable Stage */}
      <div className="relative h-64 sm:h-80 rounded-2xl bg-gradient-to-b from-[#0A0405] via-[#140709] to-[#080304] border border-[#261012] flex flex-col items-center justify-center overflow-hidden select-none">
        {/* Neon Studio Ceiling Light Bar */}
        <div className="absolute top-5 w-2/3 h-1.5 rounded-full bg-[#F5F0F0] shadow-[0_0_35px_#E11D2E]" />

        {/* Rotating Turntable Floor Ring */}
        <div
          className="absolute bottom-6 w-[82%] h-20 rounded-[100%] border-2 border-dashed border-[#8A0303]/60 shadow-[0_0_50px_rgba(138,3,3,0.4)] transition-transform duration-150"
          style={{
            transform: `rotateX(72deg) rotateZ(${angle}deg)`,
          }}
        />

        {/* Interactive Rotating Car Preview */}
        <div
          className="relative z-10 w-[85%] max-w-xl transition-transform duration-150"
          style={{
            transform: `perspective(1100px) rotateY(${(angle - 180) * 0.25}deg) scale(${
              1 - Math.abs(angle - 180) * 0.0004
            })`,
          }}
        >
          <img
            src={car.mainImage}
            alt={car.name}
            className="w-full h-48 sm:h-56 object-cover rounded-2xl border border-[#8A0303]/50 shadow-[0_20px_50px_rgba(0,0,0,0.9)]"
          />
        </div>
      </div>

      {/* Angle Scrubber Slider */}
      <div className="mt-5 flex items-center gap-4">
        <span className="text-xs font-mono text-[#B8A9A9]">0°</span>
        <input
          type="range"
          min={0}
          max={360}
          value={angle}
          onChange={(e) => setAngle(Number(e.target.value))}
          aria-label="Putar sudut pandang mobil 360 derajat"
          className="flex-1 accent-[#E11D2E] cursor-ew-resize"
        />
        <span className="text-xs font-mono text-[#B8A9A9]">360°</span>
      </div>
    </div>
  );
}

export default function CarDetail() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { allCars } = useCarsStore();

  const carIndex = allCars.findIndex((c) => c.slug === slug);
  const car = carIndex >= 0 ? allCars[carIndex] : allCars[0];
  const nextCar = allCars.length > 0 ? allCars[(carIndex + 1) % allCars.length] : null;
  const prevCar =
    allCars.length > 0 ? allCars[(carIndex - 1 + allCars.length) % allCars.length] : null;

  const [activeSlide, setActiveSlide] = useState(0);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [show360, setShow360] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<number>(0);

  // Scroll-drawn build timeline ref
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 80%'],
  });
  const timelineScaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 26 });

  // Hero Parallax
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroImgY = useTransform(heroScroll, [0, 1], ['0%', '22%']);

  // Update SEO Title & Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setActiveSlide(0);
    if (car) {
      document.title = `${car.year} ${car.name} (${car.chassisCode}) | ${garageConfig.collectionName}`;
    }
  }, [car]);

  if (!car) {
    return (
      <div className="min-h-screen bg-[#0A0405] text-[#F5F0F0] flex flex-col items-center justify-center p-6 text-center">
        <h1 className="font-racing font-black text-4xl uppercase mb-3">
          Unit Mobil Belum Tersedia
        </h1>
        <Link
          to="/#koleksi"
          className="px-6 py-3 rounded-xl bg-[#8A0303] text-[#F5F0F0] text-xs font-mono font-bold"
        >
          Kembali ke Koleksi
        </Link>
      </div>
    );
  }

  const galleryList = car.gallery.length > 0 ? car.gallery : [{ url: car.mainImage, caption: car.name }];

  return (
    <SpeedWipeTransition>
      <article className="min-h-screen bg-[#FAF7F7] dark:bg-[#0A0405] text-neutral-900 dark:text-[#F5F0F0] pb-24">
        {/* 1. PARALLAX HERO BANNER */}
        <div
          ref={heroRef}
          className="relative h-[68vh] min-h-[480px] max-h-[720px] w-full overflow-hidden bg-[#0A0405]"
        >
          <motion.img
            style={{ y: heroImgY }}
            src={car.mainImage}
            alt={`${car.year} ${car.name}`}
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0405] via-[#0A0405]/45 to-[#0A0405]/70" />

          <div className="absolute inset-0 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-between pt-24 pb-10">
            {/* Back to Collection Link */}
            <div>
              <Link
                to="/#koleksi"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#120708]/85 hover:bg-[#8A0303] text-[#F5F0F0] border border-[#8A0303]/60 backdrop-blur-md text-xs font-mono font-semibold transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>KEMBALI KE KOLEKSI</span>
              </Link>
            </div>

            {/* Car Title, Year, Chassis Code & Japanese Name */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="px-3 py-1 rounded-full bg-[#8A0303] text-[#F5F0F0] text-xs font-mono font-bold">
                    {car.chassisCode}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#120708]/90 border border-[#261012] text-xs font-mono text-[#E11D2E] font-bold">
                    {car.year} • ERA {car.era}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#120708]/90 border border-[#8A0303]/50 text-xs font-mono text-[#F5F0F0]">
                    STATUS: {car.status.toUpperCase()}
                  </span>
                </div>

                <p className="text-sm sm:text-base font-mono font-bold text-[#E11D2E] tracking-widest mb-1 uppercase">
                  {car.brand} • {car.color}
                </p>
                <h1 className="font-racing font-black uppercase tracking-wider text-4xl sm:text-6xl lg:text-7xl text-[#F5F0F0] leading-none">
                  {car.name}
                </h1>
              </div>

              {/* Quick Power & Torque Highlight Box */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-[#120708]/90 backdrop-blur-md border border-[#8A0303]/50">
                <div>
                  <span className="block text-[10px] font-mono text-[#B8A9A9]">MAX OUTPUT</span>
                  <span className="font-racing font-black text-3xl text-[#E11D2E]">
                    {car.power.split('@')[0]}
                  </span>
                </div>
                <div className="w-px h-10 bg-[#261012]" />
                <div>
                  <span className="block text-[10px] font-mono text-[#B8A9A9]">PEAK TORQUE</span>
                  <span className="font-racing font-black text-3xl text-[#F5F0F0]">
                    {car.torque.split('@')[0]}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MAIN CONTENT CONTAINER */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 space-y-16">
          {/* 2. GALLERY CAROUSEL + LIGHTBOX + 360 TURNTABLE TOGGLE */}
          <section aria-label="Galeri Foto dan Tampilan 360">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-mono text-[#E11D2E] uppercase tracking-wider">
                  // VISUAL INSPECTION & GALLERY
                </span>
                <h2 className="font-racing font-black text-3xl uppercase">
                  GALERI & SUDUT PANDANG UNIT
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setShow360((prev) => !prev)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-mono text-xs font-bold border transition-all ${
                  show360
                    ? 'bg-[#8A0303] text-[#F5F0F0] border-[#E11D2E]'
                    : 'bg-white dark:bg-[#120708] text-neutral-800 dark:text-[#F5F0F0] border-neutral-200 dark:border-[#8A0303]/60 hover:border-[#E11D2E]'
                }`}
              >
                <RotateCw className="w-4 h-4 text-[#E11D2E]" />
                <span>{show360 ? 'Tampilkan Galeri Foto' : 'Buka Studio 360° Turntable'}</span>
              </button>
            </div>

            {show360 ? (
              <Car360Turntable car={car} />
            ) : (
              <div className="relative rounded-3xl overflow-hidden bg-[#120708] border border-neutral-200 dark:border-[#261012] shadow-xl">
                <div className="relative h-[340px] sm:h-[480px] w-full overflow-hidden">
                  <img
                    src={galleryList[activeSlide]?.url}
                    alt={galleryList[activeSlide]?.caption}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0405]/90 via-transparent to-transparent" />

                  {/* Lightbox Zoom Button */}
                  <button
                    type="button"
                    onClick={() => setLightboxImage(galleryList[activeSlide]?.url)}
                    aria-label="Perbesar foto (Lightbox)"
                    className="absolute top-4 right-4 p-3 rounded-xl bg-[#0A0405]/80 hover:bg-[#8A0303] text-[#F5F0F0] border border-[#8A0303]/60 backdrop-blur-md transition-colors"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>

                  {/* Prev / Next Controls */}
                  {galleryList.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveSlide(
                            (prev) => (prev - 1 + galleryList.length) % galleryList.length
                          )
                        }
                        aria-label="Foto sebelumnya"
                        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-xl bg-[#0A0405]/80 hover:bg-[#8A0303] text-[#F5F0F0] border border-[#261012]"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveSlide((prev) => (prev + 1) % galleryList.length)
                        }
                        aria-label="Foto berikutnya"
                        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-xl bg-[#0A0405]/80 hover:bg-[#8A0303] text-[#F5F0F0] border border-[#261012]"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}

                  {/* Caption Bar */}
                  <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-xs sm:text-sm font-mono text-[#F5F0F0]">
                    <span>{galleryList[activeSlide]?.caption}</span>
                    <span className="text-[#E11D2E] font-bold">
                      {activeSlide + 1} / {galleryList.length}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </section>

          {/* 3. TECHNICAL SPECIFICATIONS & MODIFICATIONS ACCORDION (2 COLUMNS) */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Left 5 Cols: Technical Specs Table */}
            <div className="lg:col-span-5">
              <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#120708] border border-neutral-200 dark:border-[#261012] shadow-lg">
                <div className="flex items-center gap-2 text-[#E11D2E] font-mono text-xs uppercase mb-2">
                  <Cpu className="w-4 h-4" />
                  <span>TECHNICAL TELEMETRY</span>
                </div>
                <h2 className="font-racing font-black text-3xl uppercase mb-6">
                  SPESIFIKASI TEKNIS
                </h2>

                <dl className="divide-y divide-neutral-200/70 dark:divide-[#261012] text-sm">
                  {[
                    { label: 'Kode Sasis', value: car.chassisCode },
                    { label: 'Mesin', value: car.engine },
                    { label: 'Tenaga Maksimum', value: car.power },
                    { label: 'Torsi Puncak', value: car.torque },
                    { label: 'Transmisi', value: car.transmission },
                    { label: 'Sistem Penggerak', value: car.drivetrain },
                    { label: 'Bobot Kosong', value: car.weight },
                    { label: 'Akselerasi 0-100 km/h', value: car.zeroToHundred },
                    { label: 'Kecepatan Puncak', value: car.topSpeed },
                    { label: 'Warna Eksterior', value: car.color },
                    { label: 'Nomor Produksi', value: car.productionNumber },
                  ].map((spec) => (
                    <div
                      key={spec.label}
                      className="py-3 flex items-center justify-between gap-4"
                    >
                      <dt className="font-mono text-xs text-neutral-500 dark:text-[#B8A9A9] uppercase">
                        {spec.label}
                      </dt>
                      <dd className="font-semibold text-right text-neutral-900 dark:text-[#F5F0F0]">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                {car.status === 'Dijual' && (
                  <div className="mt-6 pt-5 border-t border-[#8A0303]/40">
                    <a
                      href={`${garageConfig.contacts.whatsapp}?text=${encodeURIComponent(
                        `Halo ${garageConfig.ownerName}, saya tertarik menanyakan unit ${car.year} ${car.name} (${car.chassisCode}) di ${garageConfig.collectionName}.`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#8A0303] hover:bg-[#B30B0B] text-[#F5F0F0] font-racing font-black text-lg tracking-wider uppercase shadow-lg transition-colors"
                    >
                      <MessageCircle className="w-5 h-5" />
                      <span>TANYA AKUISISI UNIT INI VIA WHATSAPP</span>
                    </a>
                  </div>
                )}
              </div>
            </div>

            {/* Right 7 Cols: Modifications List Accordion + Car Story */}
            <div className="lg:col-span-7 space-y-10">
              {/* Modifications Accordion */}
              <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#120708] border border-neutral-200 dark:border-[#261012] shadow-lg">
                <div className="flex items-center gap-2 text-[#E11D2E] font-mono text-xs uppercase mb-2">
                  <Wrench className="w-4 h-4" />
                  <span>AFTERMARKET & OEM+ TUNING SHEET</span>
                </div>
                <h2 className="font-racing font-black text-3xl uppercase mb-6">
                  DAFTAR MODIFIKASI LENGKAP
                </h2>

                <div className="space-y-3">
                  {car.modifications.map((mod, idx) => {
                    const isOpen = openAccordion === idx;
                    return (
                      <div
                        key={mod.category}
                        className="rounded-2xl bg-neutral-50 dark:bg-[#0A0405] border border-neutral-200 dark:border-[#261012] overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenAccordion(isOpen ? -1 : idx)}
                          className="w-full px-5 py-4 flex items-center justify-between text-left font-heading font-bold text-base text-neutral-900 dark:text-[#F5F0F0] hover:text-[#E11D2E] transition-colors"
                        >
                          <span className="flex items-center gap-2.5">
                            <span className="w-2 h-2 rounded-full bg-[#E11D2E]" />
                            <span>{mod.category}</span>
                            <span className="text-xs font-mono text-[#B8A9A9]">
                              ({mod.items.length} parts)
                            </span>
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#E11D2E] transition-transform duration-200 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                            >
                              <ul className="px-5 pb-4 pt-1 space-y-2 border-t border-neutral-200/60 dark:border-[#261012]">
                                {mod.items.map((item, i) => (
                                  <li
                                    key={i}
                                    className="flex items-start gap-2.5 text-sm text-neutral-700 dark:text-[#B8A9A9]"
                                  >
                                    <CheckCircle2 className="w-4 h-4 text-[#E11D2E] shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Car Story Card */}
              <div className="p-6 sm:p-7 rounded-3xl bg-white dark:bg-[#120708] border border-neutral-200 dark:border-[#261012] shadow-lg">
                <div className="flex items-center gap-2 text-[#E11D2E] font-mono text-xs uppercase mb-2">
                  <History className="w-4 h-4" />
                  <span>CURATOR'S LOGBOOK</span>
                </div>
                <h2 className="font-racing font-black text-3xl uppercase mb-5">
                  CERITA & RIWAYAT RESTORASI
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-[#0A0405] border border-neutral-200 dark:border-[#261012]">
                    <span className="block text-[10px] font-mono text-[#E11D2E] uppercase mb-1">
                      KAPAN DIDAPAT
                    </span>
                    <p className="text-sm font-semibold">{car.story.acquiredDate}</p>
                  </div>
                  <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-[#0A0405] border border-neutral-200 dark:border-[#261012]">
                    <span className="block text-[10px] font-mono text-[#E11D2E] uppercase mb-1">
                      KONDISI AWAL
                    </span>
                    <p className="text-sm text-neutral-600 dark:text-[#B8A9A9]">
                      {car.story.initialCondition}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-[#0A0405] border border-neutral-200 dark:border-[#261012]">
                    <span className="block text-[10px] font-mono text-[#E11D2E] uppercase mb-1">
                      PROSES RESTORASI & BUILD
                    </span>
                    <p className="text-sm text-neutral-600 dark:text-[#B8A9A9]">
                      {car.story.restorationProcess}
                    </p>
                  </div>
                  <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-[#0A0405] border border-neutral-200 dark:border-[#261012]">
                    <span className="block text-[10px] font-mono text-[#E11D2E] uppercase mb-1">
                      MOMEN BERKESAN
                    </span>
                    <p className="text-sm text-neutral-600 dark:text-[#B8A9A9]">
                      {car.story.memorableMoment}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4. SCROLL-DRAWN BUILD PROGRESS TIMELINE */}
          <section className="p-6 sm:p-9 rounded-3xl bg-white dark:bg-[#120708] border border-neutral-200 dark:border-[#261012]">
            <div className="text-center max-w-xl mx-auto mb-12">
              <span className="text-xs font-mono text-[#E11D2E] uppercase tracking-wider">
                // BUILD LOG TIMELINE
              </span>
              <h2 className="font-racing font-black text-3xl sm:text-4xl uppercase mt-1">
                TAHAPAN PEMBANGUNAN ({car.chassisCode})
              </h2>
            </div>

            <div ref={timelineRef} className="relative max-w-3xl mx-auto pl-8 sm:pl-12">
              <div className="absolute top-2 bottom-2 left-3.5 sm:left-5 w-0.5 bg-neutral-200 dark:bg-[#261012]" />
              <motion.div
                style={{ scaleY: timelineScaleY }}
                className="absolute top-2 bottom-2 left-3.5 sm:left-5 w-0.5 bg-gradient-to-b from-[#8A0303] via-[#B30B0B] to-[#E11D2E] origin-top shadow-[0_0_12px_#E11D2E]"
              />

              <div className="space-y-8">
                {car.buildTimeline.map((stage, idx) => (
                  <motion.div
                    key={stage.stage}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.08 }}
                    className="relative"
                  >
                    <div className="absolute -left-8 sm:-left-12 top-1 w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-[#0A0405] border-2 border-[#E11D2E] text-[#E11D2E] flex items-center justify-center font-mono text-xs font-bold">
                      0{idx + 1}
                    </div>
                    <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-[#0A0405] border border-neutral-200 dark:border-[#261012]">
                      <div className="flex items-center justify-between text-xs font-mono text-[#E11D2E] mb-1">
                        <span>{stage.stage}</span>
                        <span>{stage.date}</span>
                      </div>
                      <h3 className="font-heading font-bold text-lg mb-1">{stage.title}</h3>
                      <p className="text-sm text-neutral-600 dark:text-[#B8A9A9]">
                        {stage.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* 5. BOTTOM NAVIGATION: BACK TO COLLECTION & NEXT CAR */}
          <div className="pt-6 border-t border-neutral-200 dark:border-[#261012] flex flex-col sm:flex-row items-center justify-between gap-4">
            {prevCar && (
              <button
                type="button"
                onClick={() => navigate(`/car/${prevCar.slug}`)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-white dark:bg-[#120708] hover:border-[#B30B0B] border border-neutral-200 dark:border-[#261012] text-xs font-mono font-bold transition-all"
              >
                <ArrowLeft className="w-4 h-4 text-[#E11D2E]" />
                <span>
                  SEBELUMNYA: {prevCar.name} ({prevCar.chassisCode})
                </span>
              </button>
            )}

            <Link
              to="/#koleksi"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-2xl bg-neutral-200/70 dark:bg-[#1A090B] hover:bg-[#8A0303] hover:text-[#F5F0F0] text-xs font-mono font-bold transition-colors"
            >
              <Gauge className="w-4 h-4" />
              <span>KEMBALI KE KOLEKSI</span>
            </Link>

            {nextCar && (
              <button
                type="button"
                onClick={() => navigate(`/car/${nextCar.slug}`)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-[#8A0303] hover:bg-[#B30B0B] text-[#F5F0F0] text-xs font-mono font-bold shadow-lg shadow-[#8A0303]/30 transition-all"
              >
                <span>
                  MOBIL BERIKUTNYA: {nextCar.name} ({nextCar.chassisCode})
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* FULLSCREEN LIGHTBOX MODAL */}
        <AnimatePresence>
          {lightboxImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setLightboxImage(null)}
              className="fixed inset-0 z-[95] bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Tutup Lightbox"
                className="absolute top-6 right-6 p-3 rounded-full bg-[#8A0303] text-[#F5F0F0]"
              >
                <X className="w-6 h-6" />
              </button>
              <img
                src={lightboxImage}
                alt={car.name}
                className="max-w-5xl max-h-[85vh] w-auto h-auto rounded-2xl border border-[#8A0303]/50 shadow-2xl"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </article>
    </SpeedWipeTransition>
  );
}
