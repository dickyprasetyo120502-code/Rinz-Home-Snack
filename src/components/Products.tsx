import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Star } from 'lucide-react';
import { PRODUCTS, PRODUCT_CATEGORIES, type ProductCategory } from '../data/products';
import { getWhatsAppUrl } from '../data/brand';

export function Products() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('Semua');

  const filteredProducts =
    selectedCategory === 'Semua'
      ? PRODUCTS
      : PRODUCTS.filter((product) => product.category === selectedCategory);

  return (
    <section id="produk" className="py-20 lg:py-28 bg-[#FFF3E6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-10">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF8A00]">
            Katalog Pilihan
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1C1209]">
            Produk Kami
          </h2>
          <p className="text-[#3A230F]/80 text-sm sm:text-base">
            Beragam pilihan camilan lezat dengan cita rasa autentik untuk menemani setiap momen spesialmu.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center justify-center gap-2.5 mb-12"
          role="tablist"
          aria-label="Filter kategori produk"
        >
          {PRODUCT_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#FF8A00] text-white shadow-md shadow-[#FF8A00]/20'
                    : 'bg-white text-[#3A230F] hover:bg-[#FFD8AB]/60 border border-[#3A230F]/10'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product) => (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="group bg-white rounded-2xl border border-[#3A230F]/10 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                {/* Product Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-[#FFD8AB]/30">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 bg-[#1C1209]/85 backdrop-blur-sm text-[#FFF3E6] text-[11px] font-semibold px-3 py-1 rounded-full">
                    {product.category}
                  </span>
                  {product.isBestSeller && (
                    <span className="absolute top-3 right-3 bg-[#FF8A00] text-white text-[11px] font-semibold px-2.5 py-1 rounded-full inline-flex items-center gap-1 shadow-sm">
                      <Star className="w-3 h-3 fill-current" />
                      Best Seller
                    </span>
                  )}
                </div>

                {/* Product Info */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <h3 className="font-heading font-bold text-base text-[#1C1209] group-hover:text-[#FF8A00] transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#3A230F]/75 leading-relaxed line-clamp-3">
                      {product.description}
                    </p>
                  </div>

                  <a
                    href={getWhatsAppUrl(
                      `Halo Rins Home Snack, saya ingin memesan produk *${product.name}*. Mohon info ketersediaannya.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 w-full bg-[#FFF3E6] hover:bg-[#FF8A00] text-[#1C1209] hover:text-white border border-[#3A230F]/15 hover:border-[#FF8A00] font-semibold text-xs sm:text-sm py-2.5 px-4 rounded-xl transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Pesan via WhatsApp</span>
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
