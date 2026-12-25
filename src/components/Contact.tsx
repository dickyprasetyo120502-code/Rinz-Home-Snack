import { motion } from 'framer-motion';
import { Phone, AtSign, Mail, MapPin, ExternalLink } from 'lucide-react';
import { BRAND_INFO, getWhatsAppUrl } from '../data/brand';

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
                className="p-4 rounded-2xl bg-white border border-[#3A230F]/10 hover:border-[#FF8A00]/50 transition-colors flex items-center gap-4 group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FFF3E6] text-[#FF8A00] flex items-center justify-center shrink-0 group-hover:bg-[#FF8A00] group-hover:text-white transition-colors">
                  <Phone className="w-5 h-5" />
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
                className="p-4 rounded-2xl bg-white border border-[#3A230F]/10 hover:border-[#FF8A00]/50 transition-colors flex items-center gap-4 group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FFF3E6] text-[#FF8A00] flex items-center justify-center shrink-0 group-hover:bg-[#FF8A00] group-hover:text-white transition-colors">
                  <AtSign className="w-5 h-5" />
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
                className="p-4 rounded-2xl bg-white border border-[#3A230F]/10 hover:border-[#FF8A00]/50 transition-colors flex items-center gap-4 group"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FFF3E6] text-[#FF8A00] flex items-center justify-center shrink-0 group-hover:bg-[#FF8A00] group-hover:text-white transition-colors">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#3A230F]/70 font-medium">Email</p>
                  <p className="font-heading font-semibold text-sm text-[#1C1209] truncate">
                    {BRAND_INFO.email}
                  </p>
                </div>
              </a>

              <div className="p-4 rounded-2xl bg-white border border-[#3A230F]/10 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#FFF3E6] text-[#FF8A00] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-[#3A230F]/70 font-medium">Lokasi</p>
                  <p className="font-heading font-semibold text-sm text-[#1C1209]">
                    {BRAND_INFO.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Marketplaces */}
            <div className="bg-white rounded-2xl p-5 border border-[#3A230F]/10 space-y-3">
              <p className="font-heading font-semibold text-sm text-[#1C1209]">
                Temukan Kami di Marketplace:
              </p>
              <div className="flex flex-wrap gap-2.5">
                {BRAND_INFO.marketplaces.map((mp) => (
                  <a
                    key={mp.name}
                    href={mp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#FFF3E6] hover:bg-[#FFD8AB]/60 text-[#1C1209] text-xs font-semibold border border-[#3A230F]/10 transition-colors"
                  >
                    <span>{mp.name}</span>
                    <ExternalLink className="w-3 h-3 text-[#FF8A00]" />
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
            <div className="rounded-3xl overflow-hidden border border-[#3A230F]/10 shadow-xl aspect-[4/3] bg-white">
              <img
                src="/images/contact-rins.png"
                alt="Kontak dan pemesanan Rins Home Snack"
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
