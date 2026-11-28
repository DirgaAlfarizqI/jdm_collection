import { ArrowUp, Instagram, Youtube, Mail, MessageCircle, Music2 } from 'lucide-react';
import { garageConfig } from '../../data/cars';

export default function Footer() {
  const { contacts } = garageConfig;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-black py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Clean Typography Garage Identity (No Gauge Icon Box) */}
        <div>
          <p className="text-lg font-racing font-black tracking-[0.1em] text-neutral-900 dark:text-[#F5F0F0]">
            {garageConfig.collectionName}
          </p>
          <p className="text-xs text-neutral-500 dark:text-[#B8A9A9]">
            © {new Date().getFullYear()} • {garageConfig.ownerName} ({garageConfig.city})
          </p>
        </div>

        {/* Center Social Links */}
        <div className="flex items-center gap-2.5">
          <a
            href={contacts.instagram}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="p-2.5 rounded-xl bg-neutral-100 dark:bg-[#120708] hover:bg-[#8A0303] hover:text-[#F5F0F0] text-neutral-600 dark:text-[#B8A9A9] border border-neutral-200 dark:border-[#261012] transition-all duration-200"
          >
            <Instagram className="w-4 h-4" />
          </a>
          <a
            href={contacts.youtube}
            target="_blank"
            rel="noreferrer"
            aria-label="YouTube"
            className="p-2.5 rounded-xl bg-neutral-100 dark:bg-[#120708] hover:bg-[#8A0303] hover:text-[#F5F0F0] text-neutral-600 dark:text-[#B8A9A9] border border-neutral-200 dark:border-[#261012] transition-all duration-200"
          >
            <Youtube className="w-4 h-4" />
          </a>
          <a
            href={contacts.tiktok}
            target="_blank"
            rel="noreferrer"
            aria-label="TikTok"
            className="p-2.5 rounded-xl bg-neutral-100 dark:bg-[#120708] hover:bg-[#8A0303] hover:text-[#F5F0F0] text-neutral-600 dark:text-[#B8A9A9] border border-neutral-200 dark:border-[#261012] transition-all duration-200"
          >
            <Music2 className="w-4 h-4" />
          </a>
          <a
            href={contacts.whatsapp}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            className="p-2.5 rounded-xl bg-neutral-100 dark:bg-[#120708] hover:bg-[#8A0303] hover:text-[#F5F0F0] text-neutral-600 dark:text-[#B8A9A9] border border-neutral-200 dark:border-[#261012] transition-all duration-200"
          >
            <MessageCircle className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${contacts.email}`}
            aria-label="Email"
            className="p-2.5 rounded-xl bg-neutral-100 dark:bg-[#120708] hover:bg-[#8A0303] hover:text-[#F5F0F0] text-neutral-600 dark:text-[#B8A9A9] border border-neutral-200 dark:border-[#261012] transition-all duration-200"
          >
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Back to Top Button */}
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Kembali ke atas"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-100 dark:bg-[#120708] hover:bg-[#8A0303] hover:text-[#F5F0F0] text-neutral-700 dark:text-[#F5F0F0] border border-neutral-200 dark:border-[#261012] text-xs font-mono font-semibold transition-all duration-200 group"
        >
          <span>KEMBALI KE ATAS</span>
          <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>
    </footer>
  );
}
