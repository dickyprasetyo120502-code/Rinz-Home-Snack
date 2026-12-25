import { motion } from 'framer-motion';
import { MessageCircle, ArrowRight } from 'lucide-react';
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
              Pesan Camilan Favoritmu Sekarang!
            </h2>
            <p className="text-[#FFD8AB]/85 text-base sm:text-lg leading-relaxed max-w-xl">
              Camilan lezat siap menemani setiap momenmu. Pesan langsung melalui WhatsApp
              untuk pelayanan cepat dan nikmati kerenyahannya.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={getWhatsAppUrl(
                  'Halo Tim Rins Home Snack, saya ingin memesan camilan. Mohon informasinya mengenai pilihan produk yang tersedia dan cara pemesanannya. Terima kasih.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#FF8A00] hover:bg-[#e57c00] text-white font-semibold px-7 py-4 rounded-full shadow-lg shadow-[#FF8A00]/25 transition-all active:scale-95"
              >
                <MessageCircle className="w-5 h-5" />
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
