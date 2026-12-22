export interface OrderingPlatform {
  id: 'pyszne' | 'ubereats';
  name: string;
  url: string;
  labelKey: 'pyszneLabel' | 'uberEatsLabel';
}

export const IMAGES = {
  golGappe: '/src/assets/images/plate_gol_gappe_1797965612188.jpg',
  papdiChaat: '/src/assets/images/plate_papdi_chaat_1797965615736.jpg',
  samosaChaat: '/src/assets/images/plate_samosa_chaat_1797965615754.jpg',
  vadaPav: '/src/assets/images/plate_vada_pav_1797965615629.jpg',
  alooTikki: '/src/assets/images/plate_aloo_tikki_1797965617143.jpg',
  masalaChai: '/src/assets/images/plate_masala_chai_1797965616097.jpg',
} as const;

export const BUSINESS = {
  name: 'Delhi',
  street: 'Wynalazek 2/U10',
  postalCode: '02-677',
  city: 'Warszawa',
  cityEn: 'Warsaw',
  country: 'Poland',
  fullAddress: 'Wynalazek 2/U10, 02-677 Warszawa',
  hours: {
    open: '11:00',
    close: '22:00',
    formatted: '11:00 – 22:00',
  },
  coordinates: {
    lat: 52.1782,
    lng: 21.0021,
  },
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Delhi+Indian+Street+Food+Wynalazek+2%2FU10+02-677+Warszawa',
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=20.996%2C52.174%2C21.008%2C52.182&layer=mapnik&marker=52.1782%2C21.0021',
  primaryOrderUrl: 'https://www.pyszne.pl/en/menu/delhi-indian-street-food',
  platforms: [
    {
      id: 'pyszne',
      name: 'Pyszne.pl',
      url: 'https://www.pyszne.pl/en/menu/delhi-indian-street-food',
      labelKey: 'pyszneLabel',
    },
    {
      id: 'ubereats',
      name: 'Uber Eats',
      url: 'https://www.ubereats.com/pl-en/store/delhi-indian-street-food/FbVda62fTx-WU-ZWXpKuRg',
      labelKey: 'uberEatsLabel',
    },
  ] as OrderingPlatform[],
  offers: [] as Array<{
    id: string;
    title: string;
    description: string;
    conditions: string;
    validity: string;
    orderUrl: string;
  }>,
  hasVerifiedReviews: false,
} as const;
