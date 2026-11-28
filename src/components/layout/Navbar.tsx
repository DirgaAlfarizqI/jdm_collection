import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { garageConfig } from '../../data/cars';

const navLinks = [
  { label: 'Koleksi', href: '#koleksi', id: 'koleksi' },
  { label: 'Supra MK4', href: '#garasi', id: 'garasi' },
  { label: 'Silvia S13', href: '#sejarah', id: 'sejarah' },
  { label: 'Skyline R34', href: '#kontak', id: 'kontak' },
  { label: 'Honda NSX', href: '#screen-nsx', id: 'screen-nsx' },
  { label: 'Mazda RX7', href: '#screen-rx7', id: 'screen-rx7' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('koleksi');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  // Subtle Top Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      if (location.pathname !== '/') return;

      const scrollPosition = window.scrollY + 260;
      for (const item of navLinks) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    setActiveSection(id);

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Blood Red Top Scroll Progress Indicator Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#8A0303] via-[#B30B0B] to-[#E11D2E] origin-left z-[70]"
      />

      {/* Seamless Header with Smooth Black Gradient (No hard bottom border line) */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'py-4 bg-gradient-to-b from-black/95 via-black/80 to-transparent backdrop-blur-md'
            : 'py-6 bg-gradient-to-b from-black/85 via-black/40 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Clean Typography Garage Brand Logo */}
          <Link
            to="/"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 group focus:outline-none"
            aria-label={garageConfig.collectionName}
          >
            <span className="w-2 h-2 rounded-full bg-[#E11D2E] shadow-[0_0_10px_#E11D2E]" />
            <span className="font-racing font-black text-2xl sm:text-3xl tracking-[0.14em] text-[#F5F0F0] leading-none drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
              {garageConfig.collectionName}
            </span>
          </Link>

          {/* Clean Minimal Desktop Navigation (No heavy pill box border) */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden md:flex items-center gap-8"
          >
            {navLinks.map((item) => {
              const isActive = location.pathname === '/' && activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative py-1 text-xs font-mono font-bold uppercase tracking-[0.2em] transition-colors duration-200 ${
                    isActive
                      ? 'text-[#F5F0F0]'
                      : 'text-[#B8A9A9] hover:text-[#F5F0F0]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavUnderline"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute left-0 right-0 -bottom-1 h-0.5 rounded-full bg-[#E11D2E] shadow-[0_0_10px_#E11D2E]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#koleksi"
              onClick={(e) => handleNavClick(e, 'koleksi')}
              className="hidden sm:inline-flex items-center px-5 py-2 rounded-full bg-[#8A0303]/90 hover:bg-[#B30B0B] text-[#F5F0F0] font-racing font-bold text-sm tracking-[0.15em] uppercase shadow-[0_4px_20px_rgba(138,3,3,0.5)] transition-all duration-200"
            >
              COLLECTION
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu Navigasi"
              className="md:hidden p-2 rounded-xl bg-black/60 text-[#F5F0F0]"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              className="md:hidden mx-4 mt-3 p-4 rounded-2xl bg-black/95 backdrop-blur-xl shadow-2xl"
            >
              <div className="flex flex-col gap-1.5">
                {navLinks.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`px-4 py-2.5 rounded-xl text-sm font-mono font-bold uppercase tracking-wider transition-colors ${
                        isActive
                          ? 'bg-[#8A0303] text-[#F5F0F0]'
                          : 'text-[#B8A9A9] hover:text-[#F5F0F0]'
                      }`}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
