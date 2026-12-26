export type MenuCategory = 'Semua' | 'Kopi' | 'Non-Kopi' | 'Pastry';
export type GalleryCategory = 'Semua' | 'Ruang' | 'Minuman' | 'Pastry';

export interface HighlightItem {
  number: string;
  title: string;
  description: string;
}

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategory, 'Semua'>;
  name: string;
  note: string;
  description: string;
  image: string;
  alt: string;
  width: number;
  height: number;
}

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
  caption: string;
  category: Exclude<GalleryCategory, 'Semua'>;
  width: number;
  height: number;
  layoutClass?: string;
  aspectClass?: string;
}

export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Story', to: '/story' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
] as const;

export const HIGHLIGHTS: HighlightItem[] = [
  {
    number: '01',
    title: 'Kopi Spesialti',
    description: 'Seduhan filter single-origin dan espresso seimbang yang diseduh saat dipesan.',
  },
  {
    number: '02',
    title: 'Panggang Segar',
    description: 'Croissant, sourdough, dan kue yang dipanggang dalam batch kecil setiap pagi.',
  },
  {
    number: '03',
    title: 'Bahan Musiman',
    description: 'Menu berubah mengikuti ketersediaan buah, rempah, dan hasil panen terbaik.',
  },
  {
    number: '04',
    title: 'Suasana Taman',
    description: 'Cahaya alami, meja kayu oak, dan tanaman hijau yang menemani setiap sudut duduk.',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'es-kopi-susu-ruang',
    category: 'Kopi',
    name: 'Es Kopi Susu Ruang',
    note: 'Andalan rumah',
    description: 'Perpaduan espresso panggang medium, susu segar, dan manis gula aren yang lembut.',
    image: '/products/es-kopi-susu-ruang.webp',
    alt: 'Gelas kaca berisi es kopi susu berlapis espresso, susu, dan gula aren di meja kayu',
    width: 800,
    height: 800,
  },
  {
    id: 'senopati-house-latte',
    category: 'Kopi',
    name: 'Senopati House Latte',
    note: 'Espresso susu',
    description: 'Espresso ganda dengan tekstur susu lembut yang hangat dan seimbang.',
    image: '/products/senopati-house-latte.webp',
    alt: 'Secangkir latte hangat dengan latte art lembut di meja kayu',
    width: 800,
    height: 800,
  },
  {
    id: 'single-origin-pour-over',
    category: 'Kopi',
    name: 'Single Origin Pour Over',
    note: 'Seduh manual',
    description: 'Diseduh perlahan dalam teko kaca untuk rasa buah bersih dan aroma floral ringan.',
    image: '/products/single-origin-pour-over.webp',
    alt: 'Teko kaca berisi kopi filter hangat di samping cangkir keramik krem di meja kayu',
    width: 800,
    height: 800,
  },
  {
    id: 'vanilla-cream-cold-brew',
    category: 'Kopi',
    name: 'Vanilla Cream Cold Brew',
    note: 'Seduh dingin',
    description: 'Kopi seduh dingin rendah keasaman dengan lapisan krim vanila tipis di atasnya.',
    image: '/products/vanilla-cream-cold-brew.webp',
    alt: 'Gelas es cold brew dengan pusaran krim vanila lembut di meja kafe',
    width: 800,
    height: 800,
  },
  {
    id: 'brown-sugar-oat-shaken',
    category: 'Kopi',
    name: 'Brown Sugar Oat Shaken',
    note: 'Berbasis oat',
    description: 'Espresso dikocok bersama gula cokelat dan es, lalu dilengkapi susu oat creamy.',
    image: '/products/brown-sugar-oat-shaken.webp',
    alt: 'Es kopi kocok gula cokelat dengan susu oat dalam gelas bening di atas meja kayu',
    width: 800,
    height: 800,
  },
  {
    id: 'caramel-cloud-macchiato',
    category: 'Kopi',
    name: 'Caramel Cloud Macchiato',
    note: 'Manis lembut',
    description: 'Susu dingin dan espresso dengan busa karamel halus di bagian permukaan.',
    image: '/products/caramel-cloud-macchiato.webp',
    alt: 'Gelas es caramel macchiato berlapis busa lembut dengan siraman karamel',
    width: 800,
    height: 800,
  },
  {
    id: 'mocha-signature',
    category: 'Kopi',
    name: 'Mocha Signature',
    note: 'Espresso & kakao',
    description: 'Espresso dan cokelat hitam beraroma hangat tanpa rasa manis berlebihan.',
    image: '/products/mocha-signature.webp',
    alt: 'Minuman mocha espresso dengan cokelat gelap dalam gelas di meja kafe',
    width: 800,
    height: 800,
  },
  {
    id: 'ceremonial-matcha-oat',
    category: 'Non-Kopi',
    name: 'Ceremonial Matcha Oat',
    note: 'Matcha & oat',
    description: 'Bubuk matcha ceremonial dikocok halus lalu dituangkan di atas susu oat dingin.',
    image: '/products/ceremonial-matcha-oat.webp',
    alt: 'Gelas es matcha latte hijau cerah berlapis susu oat di atas taplak linen krem',
    width: 800,
    height: 800,
  },
  {
    id: 'dark-java-hot-chocolate',
    category: 'Non-Kopi',
    name: 'Dark Java Hot Chocolate',
    note: 'Cokelat hangat',
    description: 'Seduhan cokelat hitam pekat bertekstur lembut untuk menemani sore yang pelan.',
    image: '/products/dark-java-hot-chocolate.webp',
    alt: 'Cangkir cokelat hitam hangat di atas meja kafe dengan cahaya jendela alami',
    width: 800,
    height: 800,
  },
  {
    id: 'french-butter-croissant',
    category: 'Pastry',
    name: 'French Butter Croissant',
    note: 'Panggangan pagi',
    description: 'Adonan laminasi mentega yang renyah berlapis di luar dan lembut hangat di dalam.',
    image: '/products/french-butter-croissant.webp',
    alt: 'Butter croissant keemasan yang renyah di atas piring keramik krem di meja kayu',
    width: 800,
    height: 800,
  },
  {
    id: 'cinnamon-cardamom-bun',
    category: 'Pastry',
    name: 'Cinnamon Cardamom Bun',
    note: 'Panggangan pagi',
    description: 'Roti pilin hangat beraroma kayu manis dan kapulaga dengan taburan gula halus.',
    image: '/products/cinnamon-cardamom-bun.webp',
    alt: 'Roti pilin kayu manis kapulaga panggang keemasan di atas piring keramik',
    width: 800,
    height: 800,
  },
  {
    id: 'burnt-honey-basque-cheesecake',
    category: 'Pastry',
    name: 'Burnt Honey Basque Cheesecake',
    note: 'Kue andalan',
    description:
      'Permukaan karamel kecokelatan dengan bagian tengah lembut dan creamy, disajikan sedikit dingin.',
    image: '/products/menu-cake.webp',
    alt: 'Sepotong Basque cheesecake madu bakar di atas piring keramik berbintik dengan garpu kecil',
    width: 800,
    height: 600,
  },
];

export const FEATURED_MENU_IDS = [
  'es-kopi-susu-ruang',
  'single-origin-pour-over',
  'ceremonial-matcha-oat',
  'french-butter-croissant',
  'burnt-honey-basque-cheesecake',
] as const;

export const FEATURED_MENU_ITEMS: MenuItem[] = FEATURED_MENU_IDS.map(
  (id) => MENU_ITEMS.find((item) => item.id === id)!
);

export const ALL_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'courtyard-room',
    image: '/gallery/hero-garden.webp',
    alt: 'Interior kafe bernuansa taman dengan meja kayu oak, dinding plester krem, dan tanaman pot',
    caption: 'Dinding krem hangat, kayu oak, dan tanaman di ruang utama.',
    category: 'Ruang',
    width: 1152,
    height: 864,
    layoutClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'sudut-ruang-nyaman',
    image: '/gallery/sudut-ruang-nyaman.webp',
    alt: 'Sudut duduk bundar kayu dengan dua kursi rotan dan lampu gantung krem di samping jendela',
    caption: 'Sudut meja bundar di bawah bayangan cahaya pagi.',
    category: 'Ruang',
    width: 900,
    height: 1200,
  },
  {
    id: 'bar-espresso-pagi',
    image: '/gallery/bar-espresso-pagi.webp',
    alt: 'Tangan barista mengekstraksi espresso dari mesin stainless steel ke cangkir keramik krem',
    caption: 'Ekstraksi espresso pertama sebelum meja mulai terisi.',
    category: 'Minuman',
    width: 900,
    height: 1125,
  },
  {
    id: 'window-nook',
    image: '/gallery/gallery-corner.webp',
    alt: 'Sudut duduk dekat jendela dengan bangku kayu, bantal linen krem, es kopi, dan taman di luar',
    caption: 'Cahaya sore di bangku jendela menghadap taman.',
    category: 'Ruang',
    width: 1200,
    height: 675,
    layoutClass: 'md:col-span-7',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'galeri-croissant-mentega',
    image: '/gallery/galeri-croissant-mentega.webp',
    alt: 'Dua butter croissant keemasan di atas piring keramik lonjong dengan mangkuk kecil mentega',
    caption: 'Dua butter croissant hangat disajikan bersama mentega lembut.',
    category: 'Pastry',
    width: 900,
    height: 1200,
  },
  {
    id: 'seduhan-dekat-jendela',
    image: '/gallery/seduhan-dekat-jendela.webp',
    alt: 'Dua gelas es kopi susu berdampingan di ambang jendela kayu berlatar dedaunan taman',
    caption: 'Dua gelas es kopi susu di tepi jendela taman.',
    category: 'Minuman',
    width: 1200,
    height: 900,
  },
  {
    id: 'galeri-caramel-cloud',
    image: '/gallery/galeri-caramel-cloud.webp',
    alt: 'Tangan menuangkan saus karamel ke atas busa putih es kopi dalam gelas tinggi di meja kayu',
    caption: 'Siraman karamel hangat di atas lapisan busa dingin.',
    category: 'Minuman',
    width: 900,
    height: 1125,
  },
  {
    id: 'morning-table',
    image: '/gallery/hero-detail.webp',
    alt: 'Cangkir keramik krem berisi cappuccino di samping butter croissant di atas serbet linen',
    caption: 'Meja tenang yang disiapkan untuk pagi hari.',
    category: 'Pastry',
    width: 720,
    height: 960,
    layoutClass: 'md:col-span-5 md:row-span-2',
    aspectClass: 'aspect-[4/5]',
  },
  {
    id: 'sangrai-segar',
    image: '/gallery/sangrai-segar.webp',
    alt: 'Biji kopi panggang di mangkuk keramik krem di samping sendok ukur kuningan dan kain linen',
    caption: 'Biji kopi panggang siap digiling untuk seduhan hari ini.',
    category: 'Minuman',
    width: 900,
    height: 900,
  },
  {
    id: 'galeri-matcha-oat',
    image: '/gallery/galeri-matcha-oat.webp',
    alt: 'Gelas es matcha latte hijau berlapis susu oat di samping mangkuk keramik dan pengocok bambu',
    caption: 'Matcha oat dingin yang dikocok halus bersama chasen bambu.',
    category: 'Minuman',
    width: 900,
    height: 1200,
  },
  {
    id: 'teman-sore-pastry',
    image: '/gallery/teman-sore-pastry.webp',
    alt: 'Croissant renyah di piring keramik, gelas es kopi susu, dan buku terbuka di meja kayu',
    caption: 'Teman sore: croissant renyah, es kopi, dan buku terbuka.',
    category: 'Pastry',
    width: 1200,
    height: 900,
  },
  {
    id: 'galeri-es-kopi-susu',
    image: '/gallery/galeri-es-kopi-susu.webp',
    alt: 'Gelas es kopi susu di meja kayu berbayang daun di samping kacamata dan buku catatan linen',
    caption: 'Es kopi susu dan catatan pagi di sudut tenang.',
    category: 'Minuman',
    width: 900,
    height: 900,
  },
  {
    id: 'obrolan-hangat',
    image: '/gallery/obrolan-hangat.webp',
    alt: 'Dua orang memegang cangkir latte art hangat di meja kayu dengan sepiring croissant dan pastry',
    caption: 'Obrolan hangat ditemani dua cangkir latte dan panggangan pagi.',
    category: 'Pastry',
    width: 1200,
    height: 900,
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  ALL_GALLERY_ITEMS.find((item) => item.id === 'window-nook')!,
  ALL_GALLERY_ITEMS.find((item) => item.id === 'morning-table')!,
  ALL_GALLERY_ITEMS.find((item) => item.id === 'courtyard-room')!,
];

export const CONCEPT_DISCLAIMER =
  'Kopi Ruang adalah proyek konsep fiktif untuk portofolio desain. Alamat, jam buka, kontak, dan harga di situs ini adalah contoh dan bukan layanan nyata.';

export const VISIT_INFO = [
  {
    label: 'Alamat',
    value: 'Jl. Cerita Pagi No. 12, Bandung',
    hint: 'Alamat fiktif untuk proyek konsep. Peta lokasi sengaja tidak ditampilkan karena bukan lokasi nyata.',
  },
  {
    label: 'Jam buka',
    value: 'Senin-Minggu, 07.00-21.00',
    hint: 'Jam buka contoh untuk ilustrasi situs.',
  },
  {
    label: 'Kontak',
    value: 'halo@kopiruang.example',
    hint: 'Telepon contoh: (022) 000-0000. Keduanya bukan kanal kontak nyata.',
  },
] as const;
