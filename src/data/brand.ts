export const BRAND_INFO = {
  name: 'Rins Home Snack',
  tagline: 'Teman Ngemil, Teman Setiap Momen.',
  description:
    'Rins Home Snack hadir dengan beragam camilan lezat pilihan terbaik dari proses yang higienis dan bahan berkualitas, cocok untuk setiap momen spesialmu.',
  foundedYear: '2021',
  whatsappNumber: '6281234567890',
  whatsappDisplay: '0812-3456-7890',
  instagramHandle: '@rinshomesnack',
  instagramUrl: 'https://instagram.com/rinshomesnack',
  email: 'rinshomesnack@gmail.com',
  location: 'Kota Tasikmalaya, Jawa Barat',
  marketplaces: [
    { name: 'Shopee', url: 'https://shopee.co.id' },
    { name: 'Tokopedia', url: 'https://tokopedia.com' },
    { name: 'GoFood', url: 'https://gofood.co.id' },
    { name: 'Instagram', url: 'https://instagram.com/rinshomesnack' },
  ],
};

export function getWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encoded}`;
}
