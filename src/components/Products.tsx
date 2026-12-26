import { useState, useRef, type MouseEvent } from 'react';
import { motion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  PRODUCTS,
  PRODUCT_CATEGORIES,
  type ProductCategory,
  type Product,
} from '../data/products';
import { getWhatsAppUrl } from '../data/brand';

const SUB_CATEGORIES: Exclude<ProductCategory, 'Semua'>[] = ['Keripik', 'Basreng', 'Snack'];

function ProductSlider({ items }: { items: Product[] }) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    if (!sliderRef.current) return;
    setIsDragging(true);
    setStartX(e.pageX - sliderRef.current.offsetLeft);
    setScrollLeft(sliderRef.current.scrollLeft);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !sliderRef.current) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX) * 1.4;
    sliderRef.current.scrollLeft = scrollLeft - walk;
  };

  const stopDragging = () => setIsDragging(false);

  const scrollByAmount = (direction: 'left' | 'right') => {
    if (!sliderRef.current) return;
    const amount = direction === 'left' ? -320 : 320;
    sliderRef.current.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <div className="relative group/slider">
      {/* Desktop Left/Right Arrow Buttons */}
      <button
        type="button"
        onClick={() => scrollByAmount('left')}
        aria-label="Geser produk ke kiri"
        className="hidden md:flex absolute -left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-[#FF8A00] text-[#1C1209] hover:text-white border border-[#3A230F]/15 shadow-md items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        type="button"
        onClick={() => scrollByAmount('right')}
        aria-label="Geser produk ke kanan"
        className="hidden md:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-[#FF8A00] text-[#1C1209] hover:text-white border border-[#3A230F]/15 shadow-md items-center justify-center transition-colors cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <div
        ref={sliderRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDragging}
        onMouseLeave={stopDragging}
        className={`flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 select-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden ${
          isDragging ? 'cursor-grabbing snap-none' : 'md:cursor-grab'
        }`}
      >
      {items.map((product) => (
        <motion.article
          key={product.id}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
          className="group snap-start shrink-0 w-[72vw] sm:w-[270px] lg:w-[285px] bg-white rounded-2xl border border-[#3A230F]/10 overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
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
                `Halo Tim Rins Home Snack, saya tertarik untuk memesan produk ${product.name}. Mohon informasinya terkait ketersediaan stok dan detail pemesanannya. Terima kasih.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full bg-[#FFF3E6] hover:bg-[#FF8A00] text-[#1C1209] hover:text-white border border-[#3A230F]/15 hover:border-[#FF8A00] font-semibold text-xs sm:text-sm py-2.5 px-4 rounded-xl transition-colors"
            >
              <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.77 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.83-.11-.42-.13-.96-.31-1.66-.61-2.92-1.26-4.83-4.2-4.97-4.39-.15-.2-1.19-1.58-1.19-3.01 0-1.43.75-2.14 1.02-2.43.27-.29.59-.36.79-.36h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.18.29.78 1.29 1.68 2.09 1.15 1.03 2.13 1.35 2.42 1.5.3.15.47.12.64-.07.18-.2.74-.86.94-1.16.2-.29.4-.24.67-.15.27.1 1.72.81 2.02.96.3.15.49.22.56.34.07.12.07.7-.17 1.38Z" />
              </svg>
              <span>Pesan via WhatsApp</span>
            </a>
          </div>
        </motion.article>
      ))}
      </div>
    </div>
  );
}

export function Products() {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory>('Semua');

  return (
    <section id="produk" className="py-12 lg:py-16 bg-[#FFF3E6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center max-w-2xl mx-auto space-y-4 mb-10"
        >
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF8A00]">
            Katalog Pilihan
          </span>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl text-[#1C1209]">
            Produk Kami
          </h2>
          <p className="text-[#3A230F]/80 text-sm sm:text-base">
            Beragam pilihan cemilan lezat dengan cita rasa autentik untuk menemani setiap momen spesialmu.
          </p>
        </motion.div>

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

        {/* Product Display: Grouped by Category when 'Semua', or Direct Slider when filtered */}
        {selectedCategory === 'Semua' ? (
          <div className="space-y-10">
            {SUB_CATEGORIES.map((cat) => {
              const items = PRODUCTS.filter((p) => p.category === cat);
              return (
                <div key={cat} className="space-y-4">
                  <h3 className="font-heading font-bold text-xl sm:text-2xl text-[#1C1209]">
                    {cat}
                  </h3>
                  <ProductSlider items={items} />
                </div>
              );
            })}
          </div>
        ) : (
          <ProductSlider
            items={PRODUCTS.filter((p) => p.category === selectedCategory)}
          />
        )}
      </div>
    </section>
  );
}
