import { motion } from 'framer-motion';
import { ArrowRight, Play, Award, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';
import { PRODUCTS } from '../data/products';

const TRUST_BADGES = [
  {
    icon: Award,
    title: '100%',
    subtitle: 'Bahan Berkualitas',
  },
  {
    icon: ShieldCheck,
    title: 'Higienis',
    subtitle: 'Proses Terjamin',
  },
  {
    icon: Sparkles,
    title: 'Banyak Pilihan',
    subtitle: 'Beragam Cita Rasa',
  },
  {
    icon: Users,
    title: 'Trusted',
    subtitle: 'Ribuan Pelanggan Puas',
  },
];

export function Hero() {
  const bestSellers = PRODUCTS.filter((p) => p.isBestSeller).slice(0, 3);

  return (
    <section
      id="beranda"
      className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 bg-[#1C1209] overflow-hidden"
    >
      {/* Full-bleed Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
        aria-hidden="true"
      />
      {/* Directional Dark Chocolate Overlay for Text Readability */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#1C1209]/92 via-[#1C1209]/75 to-[#1C1209]/25"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3A230F]/80 backdrop-blur-sm border border-[#FF8A00]/40 text-[#FFD8AB] text-xs font-semibold tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-[#FF8A00]" />
              <span>Camilan Rumahan Premium Sejak {BRAND_INFO.foundedYear}</span>
            </div>

            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-[3.25rem] text-white leading-[1.15] tracking-tight">
              Teman Ngemil, <br className="hidden sm:block" />
              <span className="text-[#FFD8AB]">Teman Setiap Momen.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#FFF3E6]/85 leading-relaxed max-w-xl">
              {BRAND_INFO.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#produk"
                className="inline-flex items-center gap-2.5 bg-[#FF8A00] hover:bg-[#e57c00] text-white font-semibold px-7 py-3.5 rounded-full shadow-lg shadow-[#FF8A00]/25 transition-all active:scale-95"
              >
                <span>Lihat Produk</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#tentang-kami"
                className="inline-flex items-center gap-2.5 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-[#FFD8AB]/30 font-semibold px-7 py-3.5 rounded-full transition-all"
              >
                <span className="w-6 h-6 rounded-full bg-[#FF8A00] text-white flex items-center justify-center">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </span>
                <span>Tentang Kami</span>
              </a>
            </div>

            {/* Best Seller Quick Strip */}
            <div className="pt-4 border-t border-[#FFD8AB]/15">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FFD8AB]/80 mb-2.5">
                Best Seller Favorit Pelanggan:
              </p>
              <div className="flex flex-wrap gap-2">
                {bestSellers.map((item) => (
                  <a
                    key={item.id}
                    href="#produk"
                    className="text-xs font-medium bg-[#1C1209]/70 hover:bg-[#FF8A00] text-[#FFF3E6] px-3 py-1.5 rounded-lg border border-[#FFD8AB]/20 transition-colors"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Trust Badges Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-14 lg:mt-20 bg-[#FFF3E6]/95 backdrop-blur-md rounded-2xl border border-[#FFD8AB]/30 shadow-xl p-6 sm:p-8"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {TRUST_BADGES.map((badge, idx) => {
              const Icon = badge.icon;
              return (
                <div key={idx} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-[#FF8A00]/25 flex items-center justify-center text-[#FF8A00] shrink-0 shadow-sm">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-base sm:text-lg text-[#1C1209]">
                      {badge.title}
                    </p>
                    <p className="text-xs sm:text-sm text-[#3A230F]/80">{badge.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
