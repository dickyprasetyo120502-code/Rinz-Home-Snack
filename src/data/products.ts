export type ProductCategory = 'Semua' | 'Keripik' | 'Basreng' | 'Snack' | 'Lainnya';

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'Semua'>;
  description: string;
  image: string;
  isBestSeller?: boolean;
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Semua',
  'Keripik',
  'Basreng',
  'Snack',
  'Lainnya',
];

export const PRODUCTS: Product[] = [
  {
    id: 'keripik-usus-original',
    name: 'Keripik Usus Ayam Original',
    category: 'Keripik',
    description:
      'Keripik usus ayam renyah dengan racikan bumbu gurih khas rumahan yang pas di lidah.',
    image: '/images/rins-home-hero.png',
    isBestSeller: true,
  },
  {
    id: 'keripik-usus-pedas',
    name: 'Keripik Usus Ayam Pedas',
    category: 'Keripik',
    description:
      'Sensasi renyah keripik usus ayam berpadu dengan bumbu pedas mantap yang bikin nagih.',
    image: '/images/about-rins-home.png',
  },
  {
    id: 'keripik-usus-daun-jeruk',
    name: 'Keripik Usus Ayam Pedas Daun Jeruk',
    category: 'Keripik',
    description:
      'Perpaduan gurih, pedas, dan aroma segar daun jeruk asli yang menggugah selera.',
    image: '/images/rins-home-hero.png',
    isBestSeller: true,
  },
  {
    id: 'basreng-original',
    name: 'Basreng Original',
    category: 'Basreng',
    description:
      'Bakso goreng renyah dengan rasa gurih autentik, cocok untuk camilan santai kapan saja.',
    image: '/images/about-rins-home.png',
  },
  {
    id: 'basreng-pedas',
    name: 'Basreng Pedas',
    category: 'Basreng',
    description:
      'Irisan bakso goreng garing dengan balutan bumbu cabai pedas yang nikmat.',
    image: '/images/rins-home-hero.png',
    isBestSeller: true,
  },
  {
    id: 'basreng-kriuk',
    name: 'Basreng Kriuk',
    category: 'Basreng',
    description:
      'Tekstur ekstra renyah dengan bumbu spesial yang meresap sempurna di setiap gigitan.',
    image: '/images/about-rins-home.png',
  },
  {
    id: 'keripik-kulit-ayam',
    name: 'Keripik Kulit Ayam',
    category: 'Keripik',
    description:
      'Kulit ayam pilihan yang diolah higienis hingga garing dan gurih tanpa rasa amis.',
    image: '/images/rins-home-hero.png',
  },
  {
    id: 'keripik-singkong-jumbo',
    name: 'Keripik Singkong Jumbo',
    category: 'Keripik',
    description:
      'Potongan singkong pilihan yang renyah dan gurih untuk menemani waktu berkumpul.',
    image: '/images/about-rins-home.png',
  },
  {
    id: 'keripik-bawang',
    name: 'Keripik Bawang',
    category: 'Keripik',
    description:
      'Camilan klasik dengan aroma bawang yang harum dan tekstur renyah yang disukai semua usia.',
    image: '/images/rins-home-hero.png',
  },
  {
    id: 'snack-gabus-manis',
    name: 'Snack Gabus Manis',
    category: 'Snack',
    description:
      'Kue gabus lembut dan renyah dengan balutan rasa manis yang pas dan tidak bikin enek.',
    image: '/images/about-rins-home.png',
  },
  {
    id: 'snack-kentang',
    name: 'Snack Kentang',
    category: 'Snack',
    description:
      'Olahan kentang renyah dengan cita rasa gurih ringan, teman ideal di segala suasana.',
    image: '/images/rins-home-hero.png',
  },
  {
    id: 'keripik-lainnya',
    name: 'Keripik Lainnya',
    category: 'Lainnya',
    description:
      'Beragam pilihan camilan musiman dan varian spesial lainnya dari dapur Rins Home Snack.',
    image: '/images/about-rins-home.png',
  },
];
