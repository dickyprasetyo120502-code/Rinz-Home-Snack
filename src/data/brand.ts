export const BRAND_INFO = {
  name: 'Rins Home Snack',
  tagline: 'Teman Ngemil, Teman Setiap Momen.',
  description:
    'Rins Home Snack hadir dengan beragam cemilan lezat pilihan terbaik dari proses yang higienis dan bahan berkualitas, cocok untuk setiap momen spesialmu.',
  foundedYear: '2021',
  whatsappNumber: '6285880462647',
  whatsappDisplay: '0858-8046-2647',
  instagramHandle: '@rinshomesnack',
  instagramUrl: 'https://www.instagram.com/rinshomesnack?hvrq=MWZwaDlzZjNvcjR6NQ==',
  tiktokUrl: 'https://www.tiktok.com/@rinshomesnack?_r=1&_t=ZS-9CWMYmsxxGo',
  email: 'rinshomesnack@gmail.com',
  location: 'Bekasi, Jawa Barat',
  marketplaces: [
    { name: 'Shopee', url: 'https://id.shp.ee/FFM93gMb' },
    { name: 'Tokopedia', url: 'https://tk.tokopedia.com/ZStJ3tx1q/' },
    {
      name: 'TikTok',
      url: 'https://www.tiktok.com/@rinshomesnack?_r=1&_t=ZS-9CWMYmsxxGo',
    },
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/rinshomesnack?hvrq=MWZwaDlzZjNvcjR6NQ==',
    },
  ],
};

export function getWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encoded}`;
}
