import { images } from './images';

export const MENU_CATEGORIES = [
  {
    id: 'specjalnosci',
    label: 'Specjalności',
    items: [
      {
        id: 'rozowa',
        name: 'Różowa Pizza',
        description: 'Różowy sos na bazie pomidora i buraka, świeża stracciatella, oliwa bazyliowa.',
        price: '52',
        image: images.menu.rozowa,
        allergens: 'gluten, mleko',
        featured: true,
      },
      {
        id: 'burrata',
        name: 'Burrata e Basilico',
        description: 'Sos pomidorowy, mozzarella fior di latte, świeża burrata, bazylia, oliwa extra vergine.',
        price: '48',
        image: images.menu.burrata,
        allergens: 'gluten, mleko',
      },
      {
        id: 'nduja',
        name: "'Nduja e Miele",
        description: 'Pikantna nduja kalabryjska, mozzarella, miód, płatki chili.',
        price: '46',
        image: images.menu.nduja,
        allergens: 'gluten, mleko',
      },
      {
        id: 'pistacchio',
        name: 'Mortadella e Pistacchio',
        description: 'Mozzarella fior di latte, mortadela, krem pistacjowy, płatki migdałów.',
        price: '50',
        image: images.menu.pistacchio,
        allergens: 'gluten, mleko, orzechy',
      },
    ],
  },
  {
    id: 'klasyczne',
    label: 'Klasyczne',
    items: [
      {
        id: 'margherita',
        name: 'Margherita',
        description: 'Sos pomidorowy San Marzano, mozzarella fior di latte, świeża bazylia.',
        price: '36',
        image: images.menu.margherita,
        allergens: 'gluten, mleko',
      },
      {
        id: 'marinara',
        name: 'Marinara',
        description: 'Sos pomidorowy San Marzano, czosnek, oregano, oliwa extra vergine.',
        price: '32',
        image: images.menu.marinara,
        allergens: 'gluten',
      },
    ],
  },
];

export const ALL_PIZZAS = MENU_CATEGORIES.flatMap((c) => c.items);
