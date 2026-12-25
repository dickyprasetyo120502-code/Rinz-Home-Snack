import { motion } from 'framer-motion';
import { CheckCircle2, Flame, ShieldCheck, Sparkles, HeartHandshake } from 'lucide-react';
import { BRAND_INFO } from '../data/brand';

const PILLARS = [
  {
    icon: Sparkles,
    title: 'Bahan Pilihan',
    description: 'Kami memilih bahan baku segar dan berkualitas terbaik di setiap batch produksi.',
  },
  {
    icon: Flame,
    title: 'Resep Spesial',
    description: 'Racikan bumbu khas rumahan dengan cita rasa gurih dan pedas yang menggugah selera.',
  },
  {
    icon: ShieldCheck,
    title: 'Proses Higienis',
    description: 'Diproduksi dengan standar kebersihan tinggi agar camilan tetap renyah dan aman.',
  },
  {
    icon: HeartHandshake,
    title: 'Kepuasan Pelanggan',
    description: 'Kepuasan dan kepercayaan pelanggan adalah prioritas utama kami sejak awal berdiri.',
  },
];

const MISSIONS = [
  'Menggunakan bahan baku berkualitas dan segar tanpa kompromi.',
  'Menghasilkan camilan yang lezat, renyah, dan higienis di setiap kemasan.',
  'Memberikan pelayanan terbaik dan responsif untuk pelanggan maupun mitra.',
];

export function About() {
  return (
    <section id="tentang-kami" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Top Editorial Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-5"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF8A00]">
              Tentang Kami
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1C1209] leading-tight">
              Cerita di Balik Keripik &amp; Camilan Rins Home Snack
            </h2>
            <p className="text-[#3A230F]/85 leading-relaxed">
              Rins Home Snack adalah brand camilan rumahan yang berdiri sejak {BRAND_INFO.foundedYear}.
              Berawal dari kecintaan terhadap camilan autentik Indonesia, kami berkomitmen
              menghadirkan camilan berkualitas dengan bahan terbaik dan proses pengolahan yang higienis.
            </p>
            <p className="text-[#3A230F]/85 leading-relaxed">
              Setiap produk diolah secara cermat untuk menjaga kerenyahan dan kelezatan rasa,
              menjadikannya teman setia di berbagai momen santai maupun kumpul keluarga.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl overflow-hidden shadow-lg border border-[#3A230F]/10 aspect-[16/10] bg-[#FFF3E6]">
              <img
                src="/images/about-rins-home.png"
                alt="Proses produksi higienis Rins Home Snack"
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>

        {/* 4 Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="p-6 rounded-2xl bg-[#FFF3E6]/70 border border-[#3A230F]/10 hover:border-[#FF8A00]/40 transition-colors"
              >
                <div className="w-11 h-11 rounded-xl bg-[#FFD8AB]/70 text-[#3A230F] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-lg text-[#1C1209] mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-[#3A230F]/80 leading-relaxed">{pillar.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Dark Chocolate Vision & Mission Banner with Chef Image */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-[#1C1209] text-[#FFF3E6] overflow-hidden shadow-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-7 p-8 sm:p-12 space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <h3 className="font-heading font-bold text-2xl text-[#FF8A00]">Visi</h3>
                  <p className="text-[#FFD8AB]/90 text-sm sm:text-base leading-relaxed">
                    Menjadi brand camilan pilihan utama keluarga Indonesia dengan kualitas,
                    kebersihan, dan cita rasa terbaik.
                  </p>
                </div>

                <div className="space-y-3">
                  <h3 className="font-heading font-bold text-2xl text-[#FF8A00]">Misi</h3>
                  <ul className="space-y-2.5">
                    {MISSIONS.map((mission, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-[#FFD8AB]/90">
                        <CheckCircle2 className="w-4 h-4 text-[#FF8A00] shrink-0 mt-0.5" />
                        <span>{mission}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 h-72 lg:h-full min-h-[280px] relative">
              <img
                src="/images/chef-rins.png"
                alt="Chef dan tim produksi Rins Home Snack"
                className="w-full h-full object-cover object-top"
                loading="lazy"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
