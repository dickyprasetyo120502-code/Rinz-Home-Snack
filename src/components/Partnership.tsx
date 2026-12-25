import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import {
  Tag,
  PackageCheck,
  Briefcase,
  LineChart,
  Check,
  Send,
  MessageCircle,
} from 'lucide-react';
import { getWhatsAppUrl } from '../data/brand';

const BENEFITS = [
  {
    icon: Tag,
    title: 'Harga Bersaing',
    description: 'Margin keuntungan menarik khusus untuk reseller dan agen resmi.',
  },
  {
    icon: PackageCheck,
    title: 'Produk Berkualitas',
    description: 'Cemilan favorit yang mudah dijual dengan repeat order tinggi.',
  },
  {
    icon: Briefcase,
    title: 'Support Pemasaran',
    description: 'Tersedia materi promosi foto dan konten untuk mendukung penjualan.',
  },
  {
    icon: LineChart,
    title: 'Keuntungan Menarik',
    description: 'Skema kemitraan fleksibel yang bisa disesuaikan dengan skala usaha Anda.',
  },
];

const REQUIREMENTS = [
  'Memiliki minat berjualan produk cemilan berkualitas.',
  'Bersedia menjaga standar kualitas penyimpanan dan pelayanan.',
  'Mengisi formulir pendaftaran atau berkonsultasi via WhatsApp.',
];

export function Partnership() {
  const [formData, setFormData] = useState({
    nama: '',
    whatsapp: '',
    kota: '',
    jenisMitra: 'Reseller',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.nama.trim() || !formData.whatsapp.trim() || !formData.kota.trim()) {
      return;
    }

    const message = `Halo Tim Rins Home Snack,\n\nSaya ingin mengajukan pendaftaran kemitraan dengan data diri sebagai berikut:\nNama Lengkap: ${formData.nama}\nNomor WhatsApp: ${formData.whatsapp}\nKota / Wilayah: ${formData.kota}\nJenis Kemitraan: ${formData.jenisMitra}\n\nMohon informasi lebih lanjut mengenai prosedur selanjutnya. Terima kasih.`;
    setSubmitted(true);
    window.open(getWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="kemitraan" className="py-20 lg:py-28 bg-[#FFF3E6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Info & Visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-6 space-y-6"
          >
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF8A00]">
              Peluang Usaha
            </span>
            <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1C1209] leading-tight">
              Bergabung Menjadi Mitra Rins Home Snack
            </h2>
            <p className="text-[#3A230F]/85 leading-relaxed">
              Dapatkan keuntungan menarik dengan menjadi reseller atau agen resmi kami.
              Bersama Rins Home Snack, bangun bisnis cemilan yang laris dan terpercaya.
            </p>

            {/* Partnership Image */}
            <div className="rounded-3xl overflow-hidden border border-[#3A230F]/10 shadow-md aspect-[16/10] bg-[#FFF3E6]">
              <img
                src="/images/kemitraan-rins.jpg"
                alt="Kerja sama kemitraan Rins Home Snack"
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
            </div>

            {/* Requirements */}
            <div className="bg-white rounded-2xl p-6 border border-[#3A230F]/10 space-y-3 shadow-sm">
              <h3 className="font-heading font-bold text-lg text-[#1C1209]">
                Persyaratan Kemitraan
              </h3>
              <ul className="space-y-2.5">
                {REQUIREMENTS.map((req, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm text-[#3A230F]/85">
                    <span className="w-4 h-4 rounded-full bg-[#1C1209] text-[#FF8A00] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5" strokeWidth={2.5} />
                    </span>
                    <span>{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right Column: Benefits + Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-6 space-y-8"
          >
            {/* Benefits Grid */}
            <div className="space-y-4">
              <h3 className="font-heading font-bold text-xl text-[#1C1209]">
                Keuntungan Menjadi Mitra
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {BENEFITS.map((benefit, idx) => {
                  const Icon = benefit.icon;
                  return (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl bg-white border border-[#3A230F]/10 flex items-start gap-3.5 shadow-sm"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#1C1209] text-[#FF8A00] flex items-center justify-center shrink-0">
                        <Icon className="w-5 h-5" strokeWidth={1.75} />
                      </div>
                      <div>
                        <h4 className="font-heading font-semibold text-sm text-[#1C1209]">
                          {benefit.title}
                        </h4>
                        <p className="text-xs text-[#3A230F]/75 mt-1 leading-relaxed">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Registration Form */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#3A230F]/10 shadow-sm">
              <div className="mb-6">
                <h3 className="font-heading font-bold text-xl text-[#1C1209]">
                  Form Pendaftaran Mitra
                </h3>
                <p className="text-xs sm:text-sm text-[#3A230F]/75 mt-1">
                  Isi form berikut untuk informasi lebih lanjut seputar kemitraan.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="mitra-nama"
                    className="block text-xs font-semibold text-[#1C1209] mb-1.5"
                  >
                    Nama Lengkap
                  </label>
                  <input
                    id="mitra-nama"
                    type="text"
                    required
                    value={formData.nama}
                    onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                    placeholder="Masukkan nama lengkap Anda"
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#3A230F]/15 text-sm text-[#1C1209] placeholder:text-[#3A230F]/40 focus:outline-none focus:border-[#FF8A00] focus:ring-2 focus:ring-[#FF8A00]/20"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="mitra-wa"
                      className="block text-xs font-semibold text-[#1C1209] mb-1.5"
                    >
                      No. WhatsApp
                    </label>
                    <input
                      id="mitra-wa"
                      type="tel"
                      required
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      placeholder="Contoh: 081234567890"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#3A230F]/15 text-sm text-[#1C1209] placeholder:text-[#3A230F]/40 focus:outline-none focus:border-[#FF8A00] focus:ring-2 focus:ring-[#FF8A00]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="mitra-kota"
                      className="block text-xs font-semibold text-[#1C1209] mb-1.5"
                    >
                      Kota / Wilayah
                    </label>
                    <input
                      id="mitra-kota"
                      type="text"
                      required
                      value={formData.kota}
                      onChange={(e) => setFormData({ ...formData, kota: e.target.value })}
                      placeholder="Contoh: Bekasi"
                      className="w-full px-4 py-3 rounded-xl bg-white border border-[#3A230F]/15 text-sm text-[#1C1209] placeholder:text-[#3A230F]/40 focus:outline-none focus:border-[#FF8A00] focus:ring-2 focus:ring-[#FF8A00]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="mitra-jenis"
                    className="block text-xs font-semibold text-[#1C1209] mb-1.5"
                  >
                    Jenis Kemitraan
                  </label>
                  <select
                    id="mitra-jenis"
                    value={formData.jenisMitra}
                    onChange={(e) => setFormData({ ...formData, jenisMitra: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-white border border-[#3A230F]/15 text-sm text-[#1C1209] focus:outline-none focus:border-[#FF8A00] focus:ring-2 focus:ring-[#FF8A00]/20"
                  >
                    <option value="Reseller">Reseller</option>
                    <option value="Agen Resmi">Agen Resmi</option>
                    <option value="Dropshipper">Dropshipper</option>
                  </select>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    className="flex-1 inline-flex items-center justify-center gap-2 bg-[#FF8A00] hover:bg-[#e57c00] text-white font-semibold text-sm py-3.5 px-6 rounded-xl shadow-sm transition-all active:scale-95 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Kirim Pendaftaran</span>
                  </button>
                  <a
                    href={getWhatsAppUrl(
                      'Halo Tim Rins Home Snack, saya ingin berkonsultasi lebih lanjut mengenai program kemitraan Rins Home Snack. Mohon informasinya terkait syarat dan keuntungannya. Terima kasih.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#FFD8AB]/50 text-[#1C1209] border border-[#3A230F]/15 font-semibold text-sm py-3.5 px-5 rounded-xl transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#FF8A00]" />
                    <span>Konsultasi WA</span>
                  </a>
                </div>

                {submitted && (
                  <p className="text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-2.5">
                    Terima kasih! Data Anda telah disiapkan dan diarahkan ke WhatsApp resmi Rins Home Snack.
                  </p>
                )}
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
