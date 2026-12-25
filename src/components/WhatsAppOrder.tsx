import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { getWhatsAppUrl } from '../data/brand';

export function WhatsAppOrder() {
  return (
    <section className="py-20 lg:py-24 bg-[#1C1209] text-[#FFF3E6] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#FF8A00]">
              Pesan Mudah &amp; Cepat
            </span>
            <h2 className="font-heading font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white leading-tight">
              Pesan Cemilan Favoritmu Sekarang!
            </h2>
            <p className="text-[#FFD8AB]/85 text-base sm:text-lg leading-relaxed max-w-xl">
              Cemilan lezat siap menemani setiap momenmu. Pesan langsung melalui WhatsApp
              untuk pelayanan cepat dan nikmati kerenyahannya.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={getWhatsAppUrl(
                  'Halo Tim Rins Home Snack, saya ingin memesan cemilan. Mohon informasinya mengenai pilihan produk yang tersedia dan cara pemesanannya. Terima kasih.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#FF8A00] hover:bg-[#e57c00] text-white font-semibold px-7 py-4 rounded-full shadow-lg shadow-[#FF8A00]/25 transition-all active:scale-95"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.77 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.83-4.2-4.97-4.39-.15-.2-1.19-1.58-1.19-3.01 0-1.43.75-2.14 1.02-2.43.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.18.29.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.42 1.5.3.15.47.12.64-.07.18-.2.74-.86.94-1.16.2-.29.4-.24.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.34.07.12.07.7-.17 1.38Z" />
                </svg>
                <span>Pesan via WhatsApp</span>
              </a>

              <a
                href="#produk"
                className="inline-flex items-center gap-2 bg-transparent hover:bg-white/10 text-[#FFD8AB] border border-[#FFD8AB]/30 font-semibold px-6 py-4 rounded-full transition-colors"
              >
                <span>Lihat Produk</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="rounded-3xl overflow-hidden border border-[#FFD8AB]/15 shadow-2xl bg-[#3A230F]/40">
              <img
                src="/images/whatsapp-order-rins.jpg"
                alt="Pemesanan Rins Home Snack melalui WhatsApp"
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
