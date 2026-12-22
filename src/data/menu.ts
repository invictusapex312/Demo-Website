import { IMAGES } from './business';

export type DietType = 'Vegan' | 'Vegetarian';

export interface Dish {
  id: string;
  name: string;
  description: {
    en: string;
    pl: string;
  };
  price: string; // Formatted in Polish comma notation, e.g. "23,99"
  diet?: DietType;
  image?: string;
  imagePosition?: string;
  featured?: boolean;
}

export interface MenuCategory {
  id: string;
  slug: string;
  title: {
    en: string;
    pl: string;
  };
  subtitle: {
    en: string;
    pl: string;
  };
  image?: string;
  imagePosition?: string;
  dishes: Dish[];
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'starters',
    slug: 'starters',
    title: {
      en: 'Chaat ki Thaat (Starters)',
      pl: 'Chaat ki Thaat (Przystawki)',
    },
    subtitle: {
      en: 'Crisp semolina, spiced potatoes, tamarind, mint and cool whipped yogurt — classic street starters.',
      pl: 'Chrupiąca semolina, przyprawione ziemniaki, tamaryndowiec, mięta i chłodny jogurt — klasyczne uliczne przystawki.',
    },
    image: IMAGES.papdiChaat,
    dishes: [
      {
        id: 'gol-gappe',
        name: '"Gol gappe" shappe',
        description: {
          en: 'Crispy semolina balls, spiced potatoes, two sauces',
          pl: 'Chrupiące kulki z semoliny, przyprawione ziemniaki, dwa sosy',
        },
        price: '23,99',
        diet: 'Vegan',
        image: IMAGES.golGappe,
        imagePosition: '38% 50%',
        featured: true,
      },
      {
        id: 'dahi-puri',
        name: 'Our Incomplete "Dahi Puri"',
        description: {
          en: 'Semolina dumplings, sweet-and-sour sauce, whipped yogurt',
          pl: 'Pierożki z semoliny, sos słodko-kwaśny, ubity jogurt',
        },
        price: '23,99',
        diet: 'Vegetarian',
        image: IMAGES.papdiChaat,
      },
      {
        id: 'sev-puri',
        name: 'Dilwalon ki "Sev Puri"',
        description: {
          en: 'Semolina balls, potatoes, tamarind sauce, crispy chickpea noodles',
          pl: 'Kulki z semoliny, ziemniaki, sos z tamaryndowca, chrupiący makaron z ciecierzycy',
        },
        price: '23,99',
        diet: 'Vegan',
      },
      {
        id: 'samosa',
        name: 'Tharki "Samosa"',
        description: {
          en: 'Fried pastry with spiced potatoes',
          pl: 'Smażone pierożki z przyprawionymi ziemniakami',
        },
        price: '20,99',
        diet: 'Vegan',
      },
      {
        id: 'samosa-chaat',
        name: "Samosa Chaat's Style",
        description: {
          en: 'Samosa, yogurt, tamarind and mint sauce, ginger, beetroot',
          pl: 'Samosa, jogurt, sos z tamaryndowca i mięty, imbir, burak',
        },
        price: '32,99',
        diet: 'Vegetarian',
        image: IMAGES.samosaChaat,
        featured: true,
      },
      {
        id: 'ragda-samosa',
        name: 'Baimaan "Ragda Samosa"',
        description: {
          en: 'Samosa with chickpea curry',
          pl: 'Samosa z curry z ciecierzycy',
        },
        price: '37,99',
        diet: 'Vegan',
      },
      {
        id: 'papdi-chaat',
        name: 'Paapi "Papdi Chaat"',
        description: {
          en: 'Homemade wheat chips, spiced potatoes, sauces',
          pl: 'Domowe chipsy pszenne, przyprawione ziemniaki, sosy',
        },
        price: '27,99',
        diet: 'Vegan',
        image: IMAGES.papdiChaat,
        featured: true,
      },
      {
        id: 'dahi-papdi',
        name: 'Dhurandhar "Dahi Papdi"',
        description: {
          en: 'Wheat chips with creamy yogurt',
          pl: 'Chipsy pszenne z kremowym jogurtem',
        },
        price: '26,99',
        diet: 'Vegetarian',
      },
      {
        id: 'aloo-tikki-chaat',
        name: 'What a thing "Aloo Tikki Chaat"',
        description: {
          en: 'Potato patties, two sauces, yogurt',
          pl: 'Placki ziemniaczane, dwa sosy, jogurt',
        },
        price: '27,99',
        diet: 'Vegetarian',
        image: IMAGES.alooTikki,
        featured: true,
      },
      {
        id: 'ragda-patties',
        name: 'Chaupaati "Ragda Patties"',
        description: {
          en: 'Potato patties with chickpea curry',
          pl: 'Placki ziemniaczane z curry z ciecierzycy',
        },
        price: '30,99',
        diet: 'Vegan',
      },
      {
        id: 'bread-pakoda',
        name: 'Simple "Bread Pakoda"',
        description: {
          en: 'Chickpea-battered fried bread with potato filling',
          pl: 'Smażony chleb w cieście z ciecierzycy z nadzieniem ziemniaczanym',
        },
        price: '26,99',
        diet: 'Vegetarian',
      },
      {
        id: 'bread-pakoda-chaat',
        name: 'Kha lo ji "Bread Pakoda Chaat"',
        description: {
          en: 'Bread pakoda with whipped yogurt',
          pl: 'Bread pakoda z ubitym jogurtem',
        },
        price: '30,99',
        diet: 'Vegetarian',
      },
      {
        id: 'dahi-bhalle',
        name: 'Dahi Bhalle',
        description: {
          en: 'Lentil cakes in spiced yogurt',
          pl: 'Placuszki z soczewicy w przyprawionym jogurcie',
        },
        price: '28,99',
        diet: 'Vegetarian',
      },
      {
        id: 'vada-pav',
        name: 'Our "Vada Pav"',
        description: {
          en: 'Mumbai potato-dumpling burger with mint sauce',
          pl: 'Bombajski burger z ziemniaczaną kulką i sosem miętowym',
        },
        price: '29,99',
        diet: 'Vegan',
        image: IMAGES.vadaPav,
        featured: true,
      },
      {
        id: 'chaat-platter',
        name: 'Chaat Platter',
        description: {
          en: 'Five types of chaat',
          pl: 'Pięć rodzajów chaatu',
        },
        price: '51,99',
      },
    ],
  },
  {
    id: 'drinks',
    slug: 'drinks',
    title: {
      en: 'Drinks',
      pl: 'Napoje',
    },
    subtitle: {
      en: 'Brewed black tea simmered with whole cardamom, warming spices and saffron.',
      pl: 'Czarna herbata parzona z całym kardamonem, rozgrzewającymi przyprawami i szafranem.',
    },
    image: IMAGES.masalaChai,
    dishes: [
      {
        id: 'saffron-chai',
        name: 'Saffron Chai',
        description: {
          en: 'Spiced milk tea infused with saffron threads',
          pl: 'Przyprawiona herbata z mlekiem i nitkami szafranu',
        },
        price: '12,99',
        diet: 'Vegetarian',
        image: IMAGES.masalaChai,
        featured: true,
      },
      {
        id: 'chai-masala',
        name: 'Chai Masala Tapri wala',
        description: {
          en: 'Classic street-style spiced masala tea',
          pl: 'Klasyczna uliczna herbata masala z przyprawami',
        },
        price: '8,99',
        diet: 'Vegetarian',
      },
    ],
  },
];

// Additional kitchen categories available via our live delivery partners.
// Per editorial accuracy rules, only categories with verified local dish data are shown in the menu list above.
export const EXTERNAL_MENU_NOTE = {
  en: 'For the complete live kitchen menu including curries, parathas, rolls, biryani, breads and desserts, explore our Pyszne.pl or Uber Eats storefronts.',
  pl: 'Pełną aktualną kartę kuchni — w tym curry, parathy, rolle, biryani, chlebki i desery — znajdziesz w naszych profilach na Pyszne.pl oraz Uber Eats.',
};
