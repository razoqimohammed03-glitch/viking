export interface ProductAddon {
  id: string;
  name: string;
  price: number;
}

export interface Product {
  slug: string;
  title: string;
  category: string;
  description: string;
  shortDescription: string;
  images: string[];
  beforeImage: string;
  afterImage: string;
  startingPrice: number; // base price
  duration: string;      // e.g. "90 min"
  rating: number;
  reviews: number;
  material: string;
  size: string;
  included: string[];
  addons: ProductAddon[];
}

export const products: Product[] = [
  {
    slug: '3-sits-soffa',
    title: '3‑sits Soffa',
    category: 'Soffor',
    description:
      'Djuprengöring av din 3‑sits soffa. Våra tekniker tar bort fläckar, damm och allergener. Resultatet syns direkt.',
    shortDescription: 'Komplett tvätt av 3‑sits soffa',
    images: [
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80',
    ],
    beforeImage:
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=70',
    afterImage:
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80',
    startingPrice: 995,
    duration: '90 min',
    rating: 4.9,
    reviews: 128,
    material: 'Tyg',
    size: 'Medium',
    included: ['Djuprengöring', 'Fläckborttagning', 'Deodorisering'],
    addons: [
      { id: 'impregnering', name: 'Impregnering', price: 199 },
      { id: 'luktbehandling', name: 'Luktbehandling', price: 149 },
      { id: 'extra-flack', name: 'Extra fläckbehandling', price: 99 },
    ],
  },
  {
    slug: 'hornsoffa',
    title: 'Hörnsoffa',
    category: 'Soffor',
    description:
      'Vi rengör din hörnsoffa från alla vinklar – inklusive sittdynor, armstöd och rygg.',
    shortDescription: 'Rengöring av hörnsoffa, alla delar',
    images: [
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=800&q=80',
      'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?w=800&q=80',
    ],
    beforeImage:
      'https://images.unsplash.com/photo-1586105251261-72a756497a11?w=600&q=70',
    afterImage:
      'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=600&q=80',
    startingPrice: 1495,
    duration: '120 min',
    rating: 4.8,
    reviews: 97,
    material: 'Tyg',
    size: 'Stor',
    included: ['Djuprengöring', 'Fläckborttagning', 'Armstöd & kuddar'],
    addons: [
      { id: 'impregnering', name: 'Impregnering', price: 249 },
      { id: 'luktbehandling', name: 'Luktbehandling', price: 199 },
    ],
  },
  {
    slug: 'stor-matta',
    title: 'Stor matta',
    category: 'Mattor',
    description:
      'Professionell mattvätt för stora mattor upp till 12 m². Vi använder miljövänliga produkter.',
    shortDescription: 'Mattvätt för stora mattor',
    images: [
      'https://images.unsplash.com/photo-1600166898405-da9535204843?w=800&q=80',
      'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=800&q=80',
    ],
    beforeImage:
      'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=600&q=70',
    afterImage:
      'https://images.unsplash.com/photo-1600166898405-da9535204843?w=600&q=80',
    startingPrice: 1295,
    duration: '110 min',
    rating: 4.9,
    reviews: 85,
    material: 'Ull',
    size: 'Stor',
    included: ['Dammsugning', 'Fläckborttagning', 'Torkning'],
    addons: [
      { id: 'impregnering', name: 'Impregnering', price: 299 },
      { id: 'extra-flack', name: 'Extra fläckbehandling', price: 149 },
    ],
  },
  {
    slug: 'queen-madrass',
    title: 'Queen‑madrass',
    category: 'Madrasser',
    description:
      'Sanera din queen‑size madrass från kvalster, bakterier och fläckar.',
    shortDescription: 'Allergisanering av queen‑madrass',
    images: [
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80',
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80',
    ],
    beforeImage:
      'https://images.unsplash.com/photo-1586105251261-72a756497a11?w=600&q=70',
    afterImage:
      'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600&q=80',
    startingPrice: 895,
    duration: '80 min',
    rating: 4.7,
    reviews: 64,
    material: 'Tyg',
    size: 'Queen',
    included: ['Dammsugning', 'Fläckborttagning', 'UV‑sanering'],
    addons: [
      { id: 'luktbehandling', name: 'Luktbehandling', price: 149 },
    ],
  },
  {
    slug: 'fatolj',
    title: 'Fåtölj',
    category: 'Fåtöljer',
    description:
      'Rengör din fåtölj och få den att se ut som ny igen.',
    shortDescription: 'Tvätt av fåtölj',
    images: [
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80',
    ],
    beforeImage:
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=70',
    afterImage:
      'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=600&q=80',
    startingPrice: 695,
    duration: '60 min',
    rating: 4.8,
    reviews: 42,
    material: 'Tyg',
    size: 'Liten',
    included: ['Djuprengöring', 'Fläckborttagning'],
    addons: [
      { id: 'impregnering', name: 'Impregnering', price: 99 },
    ],
  },
];

export const categories = [
  { name: 'Soffor', slug: 'soffor' },
  { name: 'Mattor', slug: 'mattor' },
  { name: 'Madrasser', slug: 'madrasser' },
  { name: 'Fåtöljer', slug: 'fatoljer' },
];