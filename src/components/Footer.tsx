import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { BRAND_INFO, getWhatsAppUrl } from '../data/brand';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1C1209] text-[#FFF3E6] border-t border-[#FFD8AB]/10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <img
                src="/favicon.svg"
                alt="Logo Rins Home Snack"
                className="w-11 h-11 rounded-full shadow-sm"
              />
              <div className="leading-tight">
                <span className="block font-heading font-bold text-lg text-white">Rins</span>
                <span className="block text-[10px] font-semibold tracking-[0.2em] text-[#FFD8AB] uppercase">
                  Home Snack
                </span>
              </div>
            </div>
            <p className="text-sm text-[#FFD8AB]/75 leading-relaxed max-w-sm">
              Camilan rumahan pilihan yang diracik higienis untuk menemani waktu santai,
              kumpul keluarga, hingga peluang usaha Anda.
            </p>
          </div>

          {/* Contact (shifted right for spacing) */}
          <div className="lg:col-start-8 lg:col-span-3 space-y-4">
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-[#FF8A00]">
              Kontak
            </h3>
            <ul className="space-y-3 text-sm text-[#FFD8AB]/80">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FF8A00] shrink-0" />
                <a
                  href={getWhatsAppUrl('Halo Rins Home Snack!')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {BRAND_INFO.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#FF8A00] shrink-0" />
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="hover:text-white transition-colors truncate"
                >
                  {BRAND_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#FF8A00] shrink-0 mt-0.5" />
                <span>{BRAND_INFO.location}</span>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-[#FF8A00]">
              Ikuti Kami
            </h3>
            <div className="flex flex-col items-start gap-2.5">
              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#3A230F] hover:bg-[#FF8A00] text-white text-sm font-medium transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
                </svg>
                <span>Instagram</span>
              </a>
              <a
                href={BRAND_INFO.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#3A230F] hover:bg-[#FF8A00] text-white text-sm font-medium transition-colors"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07Z" />
                </svg>
                <span>TikTok</span>
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-[#FFD8AB]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFD8AB]/60">
          <p>&copy; {currentYear} {BRAND_INFO.name}. Hak Cipta Dilindungi.</p>
          <p>Teman Ngemil, Teman Setiap Momen.</p>
        </div>
      </motion.div>
    </footer>
  );
}
