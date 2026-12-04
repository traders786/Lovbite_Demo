export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: 'Exterior' | 'Interior' | 'Food' | 'Beverages';
  aspect?: 'portrait' | 'landscape' | 'square';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    src: '/images/exterior/exterior-day.png',
    alt: 'LovBites Café & Kitchen exterior at Om Sai Plaza, Hirapur, Dhanbad',
    category: 'Exterior',
    aspect: 'portrait',
  },
  {
    id: 'gal-2',
    src: '/images/interior/interior-main.png',
    alt: 'Main dining area at LovBites Café with warm pendant lighting and teal seating',
    category: 'Interior',
    aspect: 'landscape',
  },
  {
    id: 'gal-3',
    src: '/images/food/crispy-starter.jpg',
    alt: 'Crispy golden starter served with house dip at LovBites',
    category: 'Food',
    aspect: 'square',
  },
  {
    id: 'gal-4',
    src: '/images/beverages/chocolate-shake.jpg',
    alt: 'Thick Belgian chocolate shake topped with whipped cream and chocolate drizzle',
    category: 'Beverages',
    aspect: 'square',
  },
  {
    id: 'gal-5',
    src: '/images/interior/interior-notes-wall.jpg',
    alt: 'LovBites guest memory wall filled with handwritten sticky notes and vintage decor',
    category: 'Interior',
    aspect: 'portrait',
  },
  {
    id: 'gal-6',
    src: '/images/food/tandoori-tikka.jpg',
    alt: 'Charcoal-grilled tandoori tikka served with mint chutney and onion rings',
    category: 'Food',
    aspect: 'portrait',
  },
  {
    id: 'gal-7',
    src: '/images/beverages/mocha-latte.jpg',
    alt: 'Freshly brewed mocha cappuccino with latte art at LovBites',
    category: 'Beverages',
    aspect: 'square',
  },
  {
    id: 'gal-8',
    src: '/images/exterior/exterior-night.png',
    alt: 'LovBites Café illuminated storefront at dusk in Dhanbad',
    category: 'Exterior',
    aspect: 'landscape',
  },
  {
    id: 'gal-9',
    src: '/images/food/dum-biryani.jpg',
    alt: 'Aromatic Hyderabadi Biryani served with cooling raita',
    category: 'Food',
    aspect: 'landscape',
  },
  {
    id: 'gal-10',
    src: '/images/interior/interior-counter.jpg',
    alt: 'LovBites bakery display counter and warm café bar seating',
    category: 'Interior',
    aspect: 'portrait',
  },
  {
    id: 'gal-11',
    src: '/images/beverages/duo-cappuccino.jpg',
    alt: 'Two cups of freshly poured cappuccino served on a wooden café table',
    category: 'Beverages',
    aspect: 'portrait',
  },
  {
    id: 'gal-12',
    src: '/images/food/hariyali-tikka.jpg',
    alt: 'Herb-marinated Hariyali Tikka skewer served with fresh salad',
    category: 'Food',
    aspect: 'portrait',
  },
];
