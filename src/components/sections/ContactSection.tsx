import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Send,
  Mail,
  Github,
  Linkedin,
  Instagram,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
} from 'lucide-react';
import { portfolioConfig } from '../../config/portfolio';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactSection() {
  const { identity, socials } = portfolioConfig;

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Nama wajib diisi (minimal 2 karakter).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Masukkan alamat email yang valid.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Pesan wajib diisi (minimal 10 karakter).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 900);
  };

  return (
    <section
      id="contact"
      className="py-24 relative bg-neutral-100/70 dark:bg-[#120708] border-t border-neutral-200/70 dark:border-[#261012]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Contact Info & Social Cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8A0303]/15 border border-[#8A0303]/40 text-[#8A0303] dark:text-[#E11D2E] text-xs font-mono uppercase tracking-wider mb-3">
              <MessageSquare className="w-3.5 h-3.5" /> Kontak & Kolaborasi
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-extrabold text-neutral-900 dark:text-[#F5F0F0] tracking-tight mb-4">
              Mari Bangun Sesuatu yang Luar Biasa
            </h2>
            <p className="text-base text-neutral-600 dark:text-[#B8A9A9] leading-relaxed mb-8">
              Tertarik untuk diskusi proyek web, tawaran magang (internship), kolaborasi riset
              Informatika, atau sekadar menyapa? Kirimkan pesan melalui formulir atau kanal sosial
              berikut.
            </p>

            <div className="space-y-3.5">
              <a
                href={`mailto:${socials.email}`}
                className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-[#0A0405] border border-neutral-200/80 dark:border-[#261012] hover:border-[#B30B0B] transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#8A0303]/15 text-[#8A0303] dark:text-[#E11D2E] flex items-center justify-center group-hover:bg-[#8A0303] group-hover:text-[#F5F0F0] transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="overflow-hidden">
                  <p className="text-xs font-mono text-neutral-400 dark:text-[#B8A9A9]">
                    EMAIL LANGSUNG
                  </p>
                  <p className="text-sm font-heading font-bold text-neutral-900 dark:text-[#F5F0F0] truncate">
                    {socials.email}
                  </p>
                </div>
              </a>

              <a
                href={socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-[#0A0405] border border-neutral-200/80 dark:border-[#261012] hover:border-[#B30B0B] transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#8A0303]/15 text-[#8A0303] dark:text-[#E11D2E] flex items-center justify-center group-hover:bg-[#8A0303] group-hover:text-[#F5F0F0] transition-colors">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono text-neutral-400 dark:text-[#B8A9A9]">
                    LINKEDIN PROFESSIONAL
                  </p>
                  <p className="text-sm font-heading font-bold text-neutral-900 dark:text-[#F5F0F0]">
                    {socials.linkedin.replace('https://', '')}
                  </p>
                </div>
              </a>

              <a
                href={socials.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-[#0A0405] border border-neutral-200/80 dark:border-[#261012] hover:border-[#B30B0B] transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#8A0303]/15 text-[#8A0303] dark:text-[#E11D2E] flex items-center justify-center group-hover:bg-[#8A0303] group-hover:text-[#F5F0F0] transition-colors">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono text-neutral-400 dark:text-[#B8A9A9]">
                    REPOSITORI KODE
                  </p>
                  <p className="text-sm font-heading font-bold text-neutral-900 dark:text-[#F5F0F0]">
                    {socials.github.replace('https://', '')}
                  </p>
                </div>
              </a>

              <a
                href={socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white dark:bg-[#0A0405] border border-neutral-200/80 dark:border-[#261012] hover:border-[#B30B0B] transition-all group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#8A0303]/15 text-[#8A0303] dark:text-[#E11D2E] flex items-center justify-center group-hover:bg-[#8A0303] group-hover:text-[#F5F0F0] transition-colors">
                  <Instagram className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono text-neutral-400 dark:text-[#B8A9A9]">
                    INSTAGRAM
                  </p>
                  <p className="text-sm font-heading font-bold text-neutral-900 dark:text-[#F5F0F0]">
                    {socials.instagram.replace('https://', '')}
                  </p>
                </div>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Interactive Validated Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="p-7 sm:p-9 rounded-3xl bg-white dark:bg-[#0A0405] border border-neutral-200/80 dark:border-[#261012] shadow-xl">
              <AnimatePresence mode="wait">
                {isSubmitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="py-12 text-center flex flex-col items-center"
                  >
                    <div className="w-16 h-16 rounded-2xl bg-[#8A0303]/20 border border-[#E11D2E]/50 text-[#E11D2E] flex items-center justify-center mb-5">
                      <CheckCircle2 className="w-9 h-9" />
                    </div>
                    <h3 className="text-2xl font-heading font-extrabold text-neutral-900 dark:text-[#F5F0F0] mb-2">
                      Pesan Berhasil Terkirim!
                    </h3>
                    <p className="text-sm text-neutral-600 dark:text-[#B8A9A9] max-w-md mb-6">
                      Terima kasih telah menghubungi {identity.name}. Pesan Anda telah diterima dan
                      akan segera dibalas melalui email.
                    </p>
                    <button
                      type="button"
                      onClick={() => setIsSubmitted(false)}
                      className="px-6 py-2.5 rounded-xl bg-[#8A0303] hover:bg-[#B30B0B] text-[#F5F0F0] text-xs font-heading font-bold transition-colors"
                    >
                      Kirim Pesan Lainnya
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-xs font-mono font-semibold text-neutral-700 dark:text-[#B8A9A9] uppercase mb-2"
                        >
                          Nama Lengkap *
                        </label>
                        <input
                          id="name"
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Masukkan nama Anda"
                          className={`w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-[#120708] border text-sm text-neutral-900 dark:text-[#F5F0F0] focus:outline-none transition-colors ${
                            errors.name
                              ? 'border-[#E11D2E] focus:border-[#E11D2E]'
                              : 'border-neutral-200 dark:border-[#261012] focus:border-[#B30B0B]'
                          }`}
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-[#E11D2E] flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                          </p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-xs font-mono font-semibold text-neutral-700 dark:text-[#B8A9A9] uppercase mb-2"
                        >
                          Alamat Email *
                        </label>
                        <input
                          id="email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="nama@email.com"
                          className={`w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-[#120708] border text-sm text-neutral-900 dark:text-[#F5F0F0] focus:outline-none transition-colors ${
                            errors.email
                              ? 'border-[#E11D2E] focus:border-[#E11D2E]'
                              : 'border-neutral-200 dark:border-[#261012] focus:border-[#B30B0B]'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-[#E11D2E] flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="subject"
                        className="block text-xs font-mono font-semibold text-neutral-700 dark:text-[#B8A9A9] uppercase mb-2"
                      >
                        Subjek / Topik
                      </label>
                      <input
                        id="subject"
                        type="text"
                        value={form.subject}
                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                        placeholder="Diskusi Proyek / Tawaran Internship / Kolaborasi"
                        className="w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-[#120708] border border-neutral-200 dark:border-[#261012] focus:border-[#B30B0B] text-sm text-neutral-900 dark:text-[#F5F0F0] focus:outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-mono font-semibold text-neutral-700 dark:text-[#B8A9A9] uppercase mb-2"
                      >
                        Pesan Anda *
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Ceritakan detail proyek atau pesan Anda..."
                        className={`w-full px-4 py-3 rounded-xl bg-neutral-50 dark:bg-[#120708] border text-sm text-neutral-900 dark:text-[#F5F0F0] focus:outline-none transition-colors resize-none ${
                          errors.message
                            ? 'border-[#E11D2E] focus:border-[#E11D2E]'
                            : 'border-neutral-200 dark:border-[#261012] focus:border-[#B30B0B]'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-[#E11D2E] flex items-center gap-1">
                          <AlertCircle className="w-3.5 h-3.5" /> {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-2xl bg-[#8A0303] hover:bg-[#B30B0B] disabled:opacity-60 text-[#F5F0F0] font-heading font-bold text-sm shadow-lg shadow-[#8A0303]/25 transition-all duration-200"
                    >
                      <Send className="w-4 h-4" />
                      <span>{isSubmitting ? 'Mengirim Pesan...' : 'Kirim Pesan Sekarang'}</span>
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
