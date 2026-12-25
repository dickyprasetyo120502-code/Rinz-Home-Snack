import { motion } from 'framer-motion';
import { Phone, Mail, MapPin } from 'lucide-react';
import { BRAND_INFO, getWhatsAppUrl } from '../data/brand';

function MarketplaceLogo({ name }: { name: string }) {
  switch (name) {
    case 'Shopee':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <path
            d="M12 3a3.5 3.5 0 0 0-3.5 3.5V7H5.75a.75.75 0 0 0-.74.66l-1 11A2.75 2.75 0 0 0 6.75 21.5h10.5a2.75 2.75 0 0 0 2.74-2.84l-1-11A.75.75 0 0 0 18.25 7H15.5v-.5A3.5 3.5 0 0 0 12 3Zm2 4h-4v-.5a2 2 0 1 1 4 0V7Z"
            fill="#EE4D2D"
          />
          <path
            d="M14.2 12.2c0-.9-.95-1.5-2.2-1.5-1.15 0-2.05.55-2.05 1.35 0 .85.85 1.2 2.1 1.45 1.25.25 1.55.55 1.55 1 0 .55-.65.9-1.55.9-.95 0-1.65-.4-1.85-1l-1.1.4c.3 1.05 1.4 1.7 2.95 1.7 1.55 0 2.7-.75 2.7-1.9 0-1-.75-1.55-2.15-1.85-1.1-.22-1.5-.48-1.5-.9 0-.4.45-.68 1.05-.68.65 0 1.05.28 1.15.65l1-.32Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'Tokopedia':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <path
            d="M6.5 7.5A3.5 3.5 0 0 1 10 4h4a3.5 3.5 0 0 1 3.5 3.5V9h1.25a.75.75 0 0 1 .75.75v8.5A2.75 2.75 0 0 1 16.75 21H7.25A2.75 2.75 0 0 1 4.5 18.25v-8.5A.75.75 0 0 1 5.25 9H6.5V7.5Z"
            fill="#42B549"
          />
          <circle cx="9.5" cy="14" r="1.75" fill="#FFFFFF" />
          <circle cx="14.5" cy="14" r="1.75" fill="#FFFFFF" />
          <circle cx="9.5" cy="14" r="0.75" fill="#1C1209" />
          <circle cx="14.5" cy="14" r="0.75" fill="#1C1209" />
        </svg>
      );
    case 'TikTok':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#1C1209" />
          <path
            d="M16.5 8.8a3.6 3.6 0 0 1-2.8-3.2V5h-2.5v9.8a2.1 2.1 0 1 1-1.5-2v-2.6a4.6 4.6 0 1 0 4 4.6V9.9a6 6 0 0 0 2.8 1V8.8Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" fill="#E1306C" />
          <circle cx="12" cy="12" r="4" stroke="#FFFFFF" strokeWidth="1.8" />
          <circle cx="17" cy="7" r="1.1" fill="#FFFFFF" />
        </svg>
      );
  }
}

export function Contact() {
  return (
    <section id="kontak" className="py-20 lg:py-28 bg-[#FFF3E6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Contact Info & Marketplaces */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-8"
          >
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF8A00]">
                Hubungi Kami
              </span>
              <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1C1209]">
                Kami Siap Membantu Anda
              </h2>
              <p className="text-[#3A230F]/85 leading-relaxed">
                Punya pertanyaan seputar produk, pemesanan jumlah besar, atau kemitraan?
                Jangan ragu untuk menghubungi kami melalui kanal resmi berikut.
              </p>
            </div>

            {/* Contact Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={getWhatsAppUrl('Halo Rins Home Snack, saya ingin bertanya.')}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-white border border-[#3A230F]/10 hover:border-[#FF8A00]/50 transition-colors flex items-center gap-4 group shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-[#1C1209] text-[#FF8A00] flex items-center justify-center shrink-0 group-hover:bg-[#FF8A00] group-hover:text-white transition-colors">
                  <Phone className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-xs text-[#3A230F]/70 font-medium">WhatsApp</p>
                  <p className="font-heading font-semibold text-sm text-[#1C1209]">
                    {BRAND_INFO.whatsappDisplay}
                  </p>
                </div>
              </a>

              <a
                href={BRAND_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-white border border-[#3A230F]/10 hover:border-[#FF8A00]/50 transition-colors flex items-center gap-4 group shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-[#1C1209] text-[#FF8A00] flex items-center justify-center shrink-0 group-hover:bg-[#FF8A00] group-hover:text-white transition-colors">
                  <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-[#3A230F]/70 font-medium">Instagram</p>
                  <p className="font-heading font-semibold text-sm text-[#1C1209]">
                    {BRAND_INFO.instagramHandle}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="p-4 rounded-2xl bg-white border border-[#3A230F]/10 hover:border-[#FF8A00]/50 transition-colors flex items-center gap-4 group shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-[#1C1209] text-[#FF8A00] flex items-center justify-center shrink-0 group-hover:bg-[#FF8A00] group-hover:text-white transition-colors">
                  <Mail className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#3A230F]/70 font-medium">Email</p>
                  <p className="font-heading font-semibold text-sm text-[#1C1209] truncate">
                    {BRAND_INFO.email}
                  </p>
                </div>
              </a>

              <div className="p-4 rounded-2xl bg-white border border-[#3A230F]/10 flex items-center gap-4 shadow-sm">
                <div className="w-11 h-11 rounded-xl bg-[#1C1209] text-[#FF8A00] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" strokeWidth={1.75} />
                </div>
                <div>
                  <p className="text-xs text-[#3A230F]/70 font-medium">Lokasi</p>
                  <p className="font-heading font-semibold text-sm text-[#1C1209]">
                    {BRAND_INFO.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Marketplaces - Centered with Brand Logos */}
            <div className="bg-white rounded-2xl p-6 border border-[#3A230F]/10 shadow-sm space-y-4 text-center">
              <p className="font-heading font-semibold text-sm text-[#1C1209]">
                Temukan Kami di Marketplace
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {BRAND_INFO.marketplaces.map((mp) => (
                  <a
                    key={mp.name}
                    href={mp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FFF3E6] hover:bg-[#FFD8AB]/60 text-[#1C1209] text-xs sm:text-sm font-semibold border border-[#3A230F]/10 transition-colors"
                  >
                    <MarketplaceLogo name={mp.name} />
                    <span>{mp.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="rounded-3xl overflow-hidden border border-[#3A230F]/10 shadow-xl bg-white">
              <img
                src="/images/contact-rins.jpg"
                alt="Kontak dan pemesanan Rins Home Snack"
                className="w-full h-auto object-contain"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
