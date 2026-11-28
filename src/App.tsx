import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Lenis from 'lenis';
import { useTheme } from './hooks/useTheme';
import CustomCursor from './components/ui/CustomCursor';
import SpeedWipeTransition from './components/ui/SpeedWipeTransition';
import Navbar from './components/layout/Navbar';
import Hero from './components/hero/Hero';
import CarGrid from './components/collection/CarGrid';
import GarageOwnerSection from './components/sections/GarageOwnerSection';
import JdmHistorySection from './components/sections/JdmHistorySection';
import ContactForm from './components/sections/ContactForm';
import HondaNsxSection from './components/sections/HondaNsxSection';
import MazdaRx7Section from './components/sections/MazdaRx7Section';
import CarDetail from './pages/CarDetail';
import { garageConfig } from './data/cars';

function HomeView() {
  useEffect(() => {
    document.title = `${garageConfig.collectionName} | ${garageConfig.collectionTag}`;
  }, []);

  return (
    <SpeedWipeTransition>
      <Hero />
      <CarGrid />
      <GarageOwnerSection />
      <JdmHistorySection />
      <ContactForm />
      <HondaNsxSection />
      <MazdaRx7Section />
    </SpeedWipeTransition>
  );
}

export default function App() {
  useTheme();

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-black text-[#F5F0F0] transition-colors duration-300">
        <CustomCursor />
        <Navbar />

        <main id="main-content">
          <Routes>
            <Route path="/" element={<HomeView />} />
            <Route path="/car/:slug" element={<CarDetail />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}
