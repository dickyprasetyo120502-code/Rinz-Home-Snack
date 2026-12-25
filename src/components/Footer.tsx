import { AtSign, Mail, Phone, MapPin } from 'lucide-react';
import { BRAND_INFO, getWhatsAppUrl } from '../data/brand';

const FOOTER_LINKS = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'tentang-kami', label: 'Tentang Kami' },
  { id: 'produk', label: 'Produk Kami' },
  { id: 'kemitraan', label: 'Kemitraan' },
  { id: 'kontak', label: 'Hubungi Kami' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1C1209] text-[#FFF3E6] border-t border-[#FFD8AB]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-[#FF8A00] flex items-center justify-center text-[#1C1209] font-heading font-extrabold text-xl">
                R
              </div>
              <div className="leading-tight">
                <span className="block font-heading font-bold text-lg text-white">Rins</span>
                <span className="block text-[10px] font-semibold tracking-[0.2em] text-[#FFD8AB] uppercase">
                  Home Snack
                </span>
              </div>
            </div>
            <p className="text-sm text-[#FFD8AB]/75 leading-relaxed max-w-sm">
              {BRAND_INFO.description}
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-heading font-semibold text-sm uppercase tracking-wider text-[#FF8A00]">
              Navigasi
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="text-sm text-[#FFD8AB]/80 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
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
            <a
              href={BRAND_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3A230F] hover:bg-[#FF8A00] text-white text-sm font-medium transition-colors"
            >
              <AtSign className="w-4 h-4" />
              <span>Instagram</span>
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-[#FFD8AB]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FFD8AB]/60">
          <p>&copy; {currentYear} {BRAND_INFO.name}. Hak Cipta Dilindungi.</p>
          <p>Teman Ngemil, Teman Setiap Momen.</p>
        </div>
      </div>
    </footer>
  );
}
