import { motion } from 'framer-motion';
import { ArrowRight, Play, Award, ShieldCheck, Sparkles, Users } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';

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
  return (
    <section
      id="beranda"
      className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 bg-[#FFF3E6] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Hero Row: Image sits right above the Trust Badges bar */}
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center lg:min-h-[460px]">
          {/* Desktop: Seamless Right-Side Background Image ending right above Trust Badges */}
          <div
            className="hidden lg:block absolute inset-y-0 right-0 w-[68%] pointer-events-none"
            aria-hidden="true"
          >
            <img
              src="/images/hero-bg.jpg"
              alt=""
              className="w-full h-full object-contain object-right-bottom brightness-135 contrast-115 saturate-115"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#FFF3E6] via-[#FFF3E6]/20 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-[#FFF3E6]/20 via-transparent to-transparent" />
          </div>

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 lg:col-span-6 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFD8AB]/70 border border-[#FF8A00]/25 text-[#3A230F] text-xs font-semibold tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-[#FF8A00]" />
              <span>Camilan Rumahan Premium Sejak {BRAND_INFO.foundedYear}</span>
            </div>

            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-[3.25rem] text-[#1C1209] leading-[1.15] tracking-tight">
              Teman Ngemil, <br className="hidden sm:block" />
              <span className="text-[#3A230F]">Teman Setiap Momen.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#3A230F]/90 leading-relaxed max-w-xl">
              {BRAND_INFO.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#produk"
                className="inline-flex items-center gap-2.5 bg-[#FF8A00] hover:bg-[#e57c00] text-white font-semibold px-7 py-3.5 rounded-full shadow-md shadow-[#FF8A00]/20 hover:shadow-lg transition-all active:scale-95"
              >
                <span>Lihat Produk</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#tentang-kami"
                className="inline-flex items-center gap-2.5 bg-white hover:bg-[#FFD8AB]/40 text-[#1C1209] border border-[#3A230F]/15 font-semibold px-7 py-3.5 rounded-full transition-all"
              >
                <span className="w-6 h-6 rounded-full bg-[#1C1209] text-white flex items-center justify-center">
                  <Play className="w-3 h-3 fill-current ml-0.5" />
                </span>
                <span>Tentang Kami</span>
              </a>
            </div>
          </motion.div>

          {/* Mobile: Uncropped Image Below Text */}
          <div className="lg:hidden mt-2">
            <img
              src="/images/hero-bg.jpg"
              alt="Produk Camilan Rins Home Snack"
              className="w-full h-auto object-contain rounded-2xl brightness-135 contrast-115 saturate-115"
              loading="eager"
            />
          </div>
        </div>

        {/* Trust Badges Marquee Cards */}
        <div className="relative z-10 mt-6 lg:mt-4 overflow-hidden py-2">
          <motion.div
            className="flex gap-4 w-max"
            animate={{ x: ['0%', '-50%'] }}
            transition={{
              repeat: Infinity,
              ease: 'linear',
              duration: 20,
            }}
          >
            {[...TRUST_BADGES, ...TRUST_BADGES].map((badge, idx) => {
              const Icon = badge.icon;
              return (
                <div
                  key={idx}
                  className="flex items-center gap-3.5 bg-white/95 backdrop-blur-md rounded-2xl border border-[#3A230F]/10 shadow-sm px-5 py-4 min-w-[230px] sm:min-w-[260px] shrink-0"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#FFF3E6] border border-[#FF8A00]/20 flex items-center justify-center text-[#FF8A00] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-heading font-bold text-sm sm:text-base text-[#1C1209] leading-tight">
                      {badge.title}
                    </p>
                    <p className="text-xs text-[#3A230F]/80 leading-tight mt-0.5">
                      {badge.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
