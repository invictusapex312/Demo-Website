export type Language = 'en' | 'pl';

export interface Translations {
  skipToContent: string;
  nav: {
    home: string;
    menu: string;
    offers: string;
    delivery: string;
    reservations: string;
    story: string;
    contact: string;
    orderNow: string;
    openMenu: string;
    closeMenu: string;
  };
  seo: {
    homeTitle: string;
    homeDesc: string;
    menuTitle: string;
    menuDesc: string;
    offersTitle: string;
    offersDesc: string;
    deliveryTitle: string;
    deliveryDesc: string;
    reservationsTitle: string;
    reservationsDesc: string;
    storyTitle: string;
    storyDesc: string;
    contactTitle: string;
    contactDesc: string;
    notFoundTitle: string;
    notFoundDesc: string;
  };
  home: {
    greeting: string;
    eyebrow: string;
    heroLine1: string;
    heroLine2Start: string;
    heroLine2End: string;
    heroCopy: string;
    heroCta: string;
    heroStoryLink: string;
    heroRightLabel: string;
    heroRightSub: string;
    storyNumber: string;
    storyTitle: string;
    storyBody: string;
    storyCta: string;
    categoriesNumber: string;
    categoriesTitle: string;
    categoriesAside: string;
    categoriesBottomCopy: string;
    categoriesCta: string;
    featuredNumber: string;
    featuredTitle: string;
    featuredIntroLeft: string;
    featuredIntroRight: string;
    featuredViewMenu: string;
    offersNumber: string;
    offersTitle: string;
    offersBody: string;
    offersCta: string;
    twoWorldsTitle: string;
    twoWorldsBody: string;
    twoWorldsLeftTitle: string;
    twoWorldsLeftText: string;
    twoWorldsRightTitle: string;
    twoWorldsRightText: string;
    visitNumber: string;
    visitTitle: string;
    visitDeliveryTitle: string;
    visitDeliveryText: string;
    visitDeliveryCta: string;
    visitTableTitle: string;
    visitTableText: string;
    visitTableCta: string;
    closingTitle: string;
    closingSubtitle: string;
  };
  menu: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    searchLabel: string;
    all: string;
    vegetarian: string;
    vegan: string;
    dishesCount: string;
    dishCountOne: string;
    emptyTitle: string;
    emptyBody: string;
    resetFilters: string;
    orderFullMenu: string;
    orderVia: string;
  };
  offers: {
    eyebrow: string;
    title: string;
    emptyHeading: string;
    emptyBody: string;
    exploreMenu: string;
    checkPlatforms: string;
  };
  delivery: {
    eyebrow: string;
    title: string;
    intro: string;
    choiceDeliveryTitle: string;
    choiceDeliveryBody: string;
    choiceCollectionTitle: string;
    choiceCollectionBody: string;
    platformsHeading: string;
    pyszneLabel: string;
    uberEatsLabel: string;
    visitStore: string;
    note: string;
  };
  reservations: {
    eyebrow: string;
    title: string;
    noticeTitle: string;
    noticeBody: string;
    visitHeading: string;
    addressLabel: string;
    hoursLabel: string;
    daily: string;
    directionsCta: string;
    orderCta: string;
  };
  story: {
    eyebrow: string;
    title: string;
    intro: string;
    chapters: Array<{
      number: string;
      label: string;
      title: string;
      body: string;
      quote: string;
    }>;
    ctaLabel: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    intro: string;
    addressLabel: string;
    hoursLabel: string;
    daily: string;
    directionsCta: string;
    orderHeading: string;
    orderBody: string;
  };
  notFound: {
    eyebrow: string;
    title: string;
    body: string;
    homeCta: string;
    menuCta: string;
  };
  footer: {
    navigation: string;
    visit: string;
    orderOnline: string;
    daily: string;
    rights: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    skipToContent: 'Skip to main content',
    nav: {
      home: 'Home',
      menu: 'Menu',
      offers: 'Offers',
      delivery: 'Delivery',
      reservations: 'Visit',
      story: 'Story',
      contact: 'Contact',
      orderNow: 'Order Now',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    seo: {
      homeTitle: 'Delhi — Warsaw',
      homeDesc:
        'Crisp chaat, samosas, vada pav and spiced chai at Wynalazek 2/U10, Warsaw. Open daily 11:00–22:00.',
      menuTitle: 'Menu — Delhi Warsaw',
      menuDesc:
        'Browse Chaat ki Thaat starters and spiced masala chai with transparent prices in zł. Vegetarian and vegan options clearly marked.',
      offersTitle: 'Offers — Delhi Warsaw',
      offersDesc: 'Current promotions and seasonal updates from Wynalazek 2/U10, Warsaw.',
      deliveryTitle: 'Delivery & Collection — Delhi Warsaw',
      deliveryDesc: 'Order for delivery or collection via Pyszne.pl and Uber Eats in Warsaw.',
      reservationsTitle: 'Visit — Delhi Warsaw',
      reservationsDesc:
        'Plan your visit to Wynalazek 2/U10, 02-677 Warszawa. Open daily from 11:00 to 22:00.',
      storyTitle: 'Story — Delhi Warsaw',
      storyDesc:
        'Rooted in India. Inspired by Poland. Four chapters on street food, spice, home and the shared table.',
      contactTitle: 'Contact — Delhi Warsaw',
      contactDesc:
        'Find us at Wynalazek 2/U10, 02-677 Warszawa. Open daily 11:00–22:00 with directions.',
      notFoundTitle: 'Page Not Found — Delhi',
      notFoundDesc: "This dish isn't on the menu. Return home or explore our menu.",
    },
    home: {
      greeting: 'Cześć!',
      eyebrow: 'Wynalazek 2/U10 · Warsaw',
      heroLine1: 'Two Cultures,',
      heroLine2Start: 'One',
      heroLine2End: 'Taste',
      heroCopy:
        'Crisp semolina, spiced potatoes, cooling yogurt and warming chai — served daily in Warsaw.',
      heroCta: 'Explore Menu',
      heroStoryLink: 'Read Our Story',
      heroRightLabel: 'Wynalazek 2/U10',
      heroRightSub: 'Daily 11:00–22:00',
      storyNumber: '01',
      storyTitle: 'Rooted in India. Inspired by Poland.',
      storyBody:
        'Every plate begins with whole spices, crisp textures and sauces balanced between sweet tamarind, sharp mint and cool yogurt. Served plainly and warmly in Warsaw, every day from morning until evening.',
      storyCta: 'Read Our Story',
      categoriesNumber: '02',
      categoriesTitle: 'Our Categories',
      categoriesAside:
        'Starters and slow-simmered chai, prepared fresh to order every day.',
      categoriesBottomCopy:
        'Start with crisp chaat for the table, or pair golden samosas with a hot cup of spiced masala chai.',
      categoriesCta: 'View Menu',
      featuredNumber: '03',
      featuredTitle: 'A meeting of two culinary worlds.',
      featuredIntroLeft:
        'Bold street snacks built on crunch, heat, tang and cool yogurt — made to be shared.',
      featuredIntroRight:
        'From crisp gol gappe to Mumbai vada pav and slow-brewed saffron chai.',
      featuredViewMenu: 'Full Menu',
      offersNumber: '04',
      offersTitle: 'Tradition, with a fresh perspective.',
      offersBody:
        'No active specials are listed right now. Browse the everyday menu or check our delivery platforms for current offers.',
      offersCta: 'View Offers',
      twoWorldsTitle: 'Different roots. Shared love for food.',
      twoWorldsBody:
        'Poland and India share a quiet understanding of hospitality: warm plates, generous portions and unhurried conversation around one table.',
      twoWorldsLeftTitle: 'Indian Kitchen',
      twoWorldsLeftText:
        'Authentic recipes built on chickpeas, potatoes, crisp semolina, tamarind, mint and cardamom.',
      twoWorldsRightTitle: 'Warsaw Table',
      twoWorldsRightText:
        'An approachable neighbourhood spot at Wynalazek 2/U10 where every dish is served fresh, daily from 11:00 to 22:00.',
      visitNumber: '05',
      visitTitle: 'Your table. Your experience.',
      visitDeliveryTitle: 'Delivery & Collection',
      visitDeliveryText:
        'Order directly through Pyszne.pl or Uber Eats for delivery or pickup across Warsaw.',
      visitDeliveryCta: 'Order Online',
      visitTableTitle: 'Visit Us in Warsaw',
      visitTableText:
        'Walk in any day between 11:00 and 22:00 at Wynalazek 2/U10, 02-677 Warszawa.',
      visitTableCta: 'Plan Your Visit',
      closingTitle: 'Good Food Brings Worlds Together.',
      closingSubtitle: 'Come hungry. Leave with a story.',
    },
    menu: {
      eyebrow: 'Menu',
      title: 'The art of flavour',
      subtitle:
        'Crisp textures, roasted spices and house chutneys. All prices in Polish złoty (zł).',
      searchPlaceholder: 'Search dish…',
      searchLabel: 'Search dishes',
      all: 'All',
      vegetarian: 'Vegetarian',
      vegan: 'Vegan',
      dishesCount: 'dishes',
      dishCountOne: 'dish',
      emptyTitle: 'No dishes match your filter.',
      emptyBody: 'Try another search term or reset the dietary filter to see the full selection.',
      resetFilters: 'Reset Filters',
      orderFullMenu: 'Order Online',
      orderVia: 'Order via',
    },
    offers: {
      eyebrow: 'Offers',
      title: 'Seasonal updates & offers',
      emptyHeading: 'No offers right now. Explore our menu.',
      emptyBody:
        'Whenever we launch a seasonal combo or dining special, it will appear right here with clear terms and dates.',
      exploreMenu: 'Explore Menu',
      checkPlatforms: 'Or check live availability on Pyszne.pl and Uber Eats.',
    },
    delivery: {
      eyebrow: 'Delivery & Collection',
      title: 'At your door or ready for pickup',
      intro:
        'Choose delivery when you want dinner brought to your table, or collection when you are passing by Wynalazek 2/U10. All online orders are placed securely through our verified partner platforms.',
      choiceDeliveryTitle: 'Delivery',
      choiceDeliveryBody:
        'Place your order directly through Pyszne.pl or Uber Eats. Delivery coverage, fees and estimated arrival times are shown at checkout inside each platform.',
      choiceCollectionTitle: 'Collection',
      choiceCollectionBody:
        'Prefer to pick up in person? Choose pickup on either platform and stop by Wynalazek 2/U10, 02-677 Warszawa between 11:00 and 22:00.',
      platformsHeading: 'Order platforms',
      pyszneLabel: 'Browse menu and order on Pyszne.pl',
      uberEatsLabel: 'Browse menu and order on Uber Eats',
      visitStore: 'Open storefront',
      note: 'We do not operate a separate checkout on this website so you always see accurate live availability and pricing directly on your chosen platform.',
    },
    reservations: {
      eyebrow: 'Visit',
      title: 'A warm seat in Warsaw',
      noticeTitle: 'Online table booking is not connected yet.',
      noticeBody:
        'We do not accept unconfirmed form requests on this website. Guests are warmly welcome as walk-ins at Wynalazek 2/U10 during our daily opening hours.',
      visitHeading: 'Restaurant details',
      addressLabel: 'Address',
      hoursLabel: 'Opening hours',
      daily: 'Monday – Sunday',
      directionsCta: 'Get Directions',
      orderCta: 'Order Online Instead',
    },
    story: {
      eyebrow: 'Story',
      title: 'Rooted in India. Inspired by Poland.',
      intro:
        'Four quiet chapters on what shapes our kitchen in Warsaw: street craft, layered spice, Polish warmth and the shared table.',
      chapters: [
        {
          number: '01',
          label: 'Street',
          title: 'The energy of the street',
          body: 'Crisp hollow semolina filled right before serving, warm spiced potatoes lifted with cold yogurt, sweet tamarind meeting sharp mint in a single bite.',
          quote: 'Every bite should hold crunch, warmth, tang and balance at once.',
        },
        {
          number: '02',
          label: 'Spice',
          title: 'Layers of flavour, never noise',
          body: 'Good spice is about clarity rather than heat alone. Cardamom, saffron, ginger, cumin and roasted chickpea flour each play a distinct role.',
          quote: 'Spices are tuned for aroma and depth, not spectacle.',
        },
        {
          number: '03',
          label: 'Home',
          title: 'Warsaw and Polish hospitality',
          body: 'On Wynalazek street in Warsaw, we welcome neighbours, travellers and curious first-timers alike: unpretentious service, generous plates and a room open every day.',
          quote: 'Cześć! Come as you are, leave full and unhurried.',
        },
        {
          number: '04',
          label: 'Table',
          title: 'Food made to share',
          body: 'From a platter of five different chaats in the centre of the table to two steaming cups of chai masala, our menu is designed for sharing.',
          quote: 'The best meals are rarely eaten alone.',
        },
      ],
      ctaLabel: 'Explore Menu',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Find us on Wynalazek',
      intro:
        'Stop by for crisp chaat, vada pav or hot masala chai. Open seven days a week in Warsaw.',
      addressLabel: 'Address',
      hoursLabel: 'Opening hours',
      daily: 'Every day',
      directionsCta: 'Open in Google Maps',
      orderHeading: 'Order online',
      orderBody: 'Order for delivery or pickup directly via Pyszne.pl or Uber Eats.',
    },
    notFound: {
      eyebrow: '404',
      title: "This dish isn't on the menu.",
      body: 'The page you requested could not be found. Head back to the front page or browse our dishes.',
      homeCta: 'Back to Home',
      menuCta: 'Explore Menu',
    },
    footer: {
      navigation: 'Navigation',
      visit: 'Visit',
      orderOnline: 'Order Online',
      daily: 'Open daily',
      rights: 'Delhi, Warsaw.',
    },
  },
  pl: {
    skipToContent: 'Przejdź do treści głównej',
    nav: {
      home: 'Start',
      menu: 'Menu',
      offers: 'Oferty',
      delivery: 'Dostawa',
      reservations: 'Wizyta',
      story: 'Historia',
      contact: 'Kontakt',
      orderNow: 'Zamów',
      openMenu: 'Otwórz menu',
      closeMenu: 'Zamknij menu',
    },
    seo: {
      homeTitle: 'Delhi — Warszawa',
      homeDesc:
        'Chrupiący chaat, samosa, vada pav i masala chai przy Wynalazek 2/U10 w Warszawie. Otwarte codziennie 11:00–22:00.',
      menuTitle: 'Menu — Delhi Warszawa',
      menuDesc:
        'Sprawdź przystawki Chaat ki Thaat oraz herbaty chai z cenami w zł. Opcje wegetariańskie i wegańskie jasno oznaczone.',
      offersTitle: 'Oferty — Delhi Warszawa',
      offersDesc: 'Aktualne promocje i sezonowe nowości z Wynalazek 2/U10 w Warszawie.',
      deliveryTitle: 'Dostawa i odbiór — Delhi Warszawa',
      deliveryDesc: 'Zamów z dostawą lub odbiorem przez Pyszne.pl i Uber Eats w Warszawie.',
      reservationsTitle: 'Wizyta — Delhi Warszawa',
      reservationsDesc:
        'Odwiedź nas przy ul. Wynalazek 2/U10, 02-677 Warszawa. Otwarte codziennie od 11:00 do 22:00.',
      storyTitle: 'Historia — Delhi Warszawa',
      storyDesc:
        'Zakorzenieni w Indiach. Zainspirowani Polską. Cztery rozdziały o ulicy, przyprawach, domu i wspólnym stole.',
      contactTitle: 'Kontakt — Delhi Warszawa',
      contactDesc:
        'Znajdź nas przy ul. Wynalazek 2/U10, 02-677 Warszawa. Otwarte codziennie 11:00–22:00.',
      notFoundTitle: 'Nie znaleziono strony — Delhi',
      notFoundDesc: 'Tego dania nie ma w menu. Wróć na stronę główną lub przejrzyj menu.',
    },
    home: {
      greeting: 'Cześć!',
      eyebrow: 'Wynalazek 2/U10 · Warszawa',
      heroLine1: 'Dwie kultury,',
      heroLine2Start: 'Jeden',
      heroLine2End: 'smak',
      heroCopy:
        'Chrupiąca semolina, przyprawione ziemniaki, chłodny jogurt i rozgrzewająca chai — codziennie w Warszawie.',
      heroCta: 'Zobacz menu',
      heroStoryLink: 'Poznaj historię',
      heroRightLabel: 'Wynalazek 2/U10',
      heroRightSub: 'Codziennie 11:00–22:00',
      storyNumber: '01',
      storyTitle: 'Zakorzenieni w Indiach. Zainspirowani Polską.',
      storyBody:
        'Każdy talerz zaczyna się od całych przypraw, chrupkości i sosów łączących słodki tamaryndowiec, świeżą miętę i chłodny jogurt. Podawane prosto i serdecznie w Warszawie, codziennie od rana do wieczora.',
      storyCta: 'Przeczytaj historię',
      categoriesNumber: '02',
      categoriesTitle: 'Nasze kategorie',
      categoriesAside: 'Przystawki i powoli parzona chai, przygotowywane codziennie na świeżo.',
      categoriesBottomCopy:
        'Zacznij od chrupiącego chaatu na środek stołu albo połącz złociste samosy z gorącą filiżanką chai masala.',
      categoriesCta: 'Zobacz menu',
      featuredNumber: '03',
      featuredTitle: 'Spotkanie dwóch kulinarnych światów.',
      featuredIntroLeft:
        'Wyraziste przekąski oparte na chrupkości, aromacie przypraw, kwasowości i chłodnym jogurcie — do dzielenia.',
      featuredIntroRight:
        'Od klasycznych gol gappe po bombajski vada pav i szafranową chai.',
      featuredViewMenu: 'Pełne menu',
      offersNumber: '04',
      offersTitle: 'Tradycja w świeżym ujęciu.',
      offersBody:
        'Aktualnie nie mamy aktywnych promocji na stronie. Zajrzyj do codziennego menu albo sprawdź platformy zamówień.',
      offersCta: 'Zobacz oferty',
      twoWorldsTitle: 'Różne korzenie. Wspólna miłość do jedzenia.',
      twoWorldsBody:
        'Polska i Indie dzielą proste rozumienie gościnności: ciepłe dania, szczodre porcje i niespieszne rozmowy przy jednym stole.',
      twoWorldsLeftTitle: 'Indyjska kuchnia',
      twoWorldsLeftText:
        'Autentyczne receptury oparte na ciecierzycy, ziemniakach, semolinie, tamaryndowcu, mięcie i kardamonie.',
      twoWorldsRightTitle: 'Warszawski stół',
      twoWorldsRightText:
        'Sąsiedzkie miejsce przy ul. Wynalazek 2/U10, gdzie każde danie powstaje na świeżo codziennie od 11:00 do 22:00.',
      visitNumber: '05',
      visitTitle: 'Twój stół. Twoje doświadczenie.',
      visitDeliveryTitle: 'Dostawa i odbiór',
      visitDeliveryText:
        'Zamów bezpośrednio przez Pyszne.pl lub Uber Eats z dostawą lub odbiorem w Warszawie.',
      visitDeliveryCta: 'Zamów online',
      visitTableTitle: 'Odwiedź nas w Warszawie',
      visitTableText:
        'Wpadnij dowolnego dnia między 11:00 a 22:00 na ul. Wynalazek 2/U10, 02-677 Warszawa.',
      visitTableCta: 'Zaplanuj wizytę',
      closingTitle: 'Dobre jedzenie łączy światy.',
      closingSubtitle: 'Przyjdź głodny. Wyjdź z historią.',
    },
    menu: {
      eyebrow: 'Menu',
      title: 'Sztuka smaku',
      subtitle:
        'Chrupiące dodatki, prażone przyprawy i domowe sosy. Wszystkie ceny w złotych (zł).',
      searchPlaceholder: 'Szukaj dania…',
      searchLabel: 'Szukaj dań',
      all: 'Wszystkie',
      vegetarian: 'Wegetariańskie',
      vegan: 'Wegańskie',
      dishesCount: 'dań',
      dishCountOne: 'danie',
      emptyTitle: 'Brak dań spełniających kryteria.',
      emptyBody: 'Spróbuj innej frazy lub zresetuj filtr diety, aby zobaczyć pełną listę.',
      resetFilters: 'Resetuj filtry',
      orderFullMenu: 'Zamów online',
      orderVia: 'Zamów przez',
    },
    offers: {
      eyebrow: 'Oferty',
      title: 'Aktualności i oferty',
      emptyHeading: 'Brak aktualnych ofert. Zobacz nasze menu.',
      emptyBody:
        'Gdy pojawią się zestawy sezonowe lub oferty specjalne, opublikujemy je tutaj wraz z jasnymi warunkami i terminem ważności.',
      exploreMenu: 'Zobacz menu',
      checkPlatforms: 'Możesz też sprawdzić bieżącą ofertę na Pyszne.pl oraz Uber Eats.',
    },
    delivery: {
      eyebrow: 'Dostawa i odbiór',
      title: 'Pod Twoje drzwi lub do odbioru',
      intro:
        'Wybierz dostawę, jeśli chcesz zjeść w domu, albo odbiór osobisty po drodze przy ul. Wynalazek 2/U10. Wszystkie zamówienia online realizowane są przez sprawdzone platformy.',
      choiceDeliveryTitle: 'Dostawa',
      choiceDeliveryBody:
        'Złóż zamówienie bezpośrednio przez Pyszne.pl lub Uber Eats. Obszar dostawy, opłaty i szacowany czas zobaczysz w podsumowaniu na wybranej platformie.',
      choiceCollectionTitle: 'Odbiór osobisty',
      choiceCollectionBody:
        'Wolisz odebrać osobiście? Wybierz odbiór na dowolnej platformie i zajrzyj na ul. Wynalazek 2/U10, 02-677 Warszawa w godzinach 11:00–22:00.',
      platformsHeading: 'Platformy zamówień',
      pyszneLabel: 'Przejrzyj menu i zamów na Pyszne.pl',
      uberEatsLabel: 'Przejrzyj menu i zamów na Uber Eats',
      visitStore: 'Przejdź do platformy',
      note: 'Nie prowadzimy osobnego koszyka na tej stronie, aby zawsze gwarantować aktualną dostępność i ceny bezpośrednio na wybranej platformie.',
    },
    reservations: {
      eyebrow: 'Wizyta',
      title: 'Ciepłe miejsce w Warszawie',
      noticeTitle: 'Rezerwacje stolików online nie są jeszcze podłączone.',
      noticeBody:
        'Nie wysyłamy niepotwierdzonych zgłoszeń przez formularz. Zapraszamy serdecznie bez rezerwacji na ul. Wynalazek 2/U10 w codziennych godzinach otwarcia.',
      visitHeading: 'Dane lokalu',
      addressLabel: 'Adres',
      hoursLabel: 'Godziny otwarcia',
      daily: 'Poniedziałek – Niedziela',
      directionsCta: 'Wyznacz trasę',
      orderCta: 'Zamów online',
    },
    story: {
      eyebrow: 'Historia',
      title: 'Zakorzenieni w Indiach. Zainspirowani Polską.',
      intro:
        'Cztery rozdziały o tym, co tworzy naszą kuchnię w Warszawie: rytm ulicy, warstwy przypraw, ciepło polskiej gościnności i wspólny stół.',
      chapters: [
        {
          number: '01',
          label: 'Ulica',
          title: 'Energia ulicy',
          body: 'Kruche kuleczki z semoliny nadziewane tuż przed podaniem, ciepłe przyprawione ziemniaki łączone z chłodnym jogurtem, słodki tamaryndowiec obok świeżej mięty.',
          quote: 'Każdy kęs powinien łączyć chrupkość, ciepło, kwasowość i równowagę.',
        },
        {
          number: '02',
          label: 'Przyprawy',
          title: 'Warstwy smaku, nie chaos',
          body: 'Dobra przyprawa to przede wszystkim wyrazistość aromatu, a nie sama ostrość. Kardamon, szafran, imbir, kumin i mąka z ciecierzycy nadają prostym składnikom głębię.',
          quote: 'Przyprawy budują aromat i harmonię, nie przesadę.',
        },
        {
          number: '03',
          label: 'Dom',
          title: 'Warszawa i polska gościnność',
          body: 'Przy ulicy Wynalazek w Warszawie witamy sąsiadów, podróżnych i wszystkich ciekawych nowych smaków: bez zadęcia, szczodrze i codziennie.',
          quote: 'Cześć! Przyjdź taki, jaki jesteś, i nie spiesz się.',
        },
        {
          number: '04',
          label: 'Stół',
          title: 'Jedzenie do dzielenia',
          body: 'Od półmiska pięciu różnych chaatów na środku stołu po dwie parujące filiżanki chai masala — nasza karta powstała do dzielenia się przy stole.',
          quote: 'Najlepsze posiłki rzadko je się w pojedynkę.',
        },
      ],
      ctaLabel: 'Zobacz menu',
    },
    contact: {
      eyebrow: 'Kontakt',
      title: 'Znajdź nas na Wynalazku',
      intro:
        'Wpadnij na chrupiący chaat, vada pav lub gorącą masala chai. Otwarte przez siedem dni w tygodniu w Warszawie.',
      addressLabel: 'Adres',
      hoursLabel: 'Godziny otwarcia',
      daily: 'Codziennie',
      directionsCta: 'Otwórz w Mapach Google',
      orderHeading: 'Zamów online',
      orderBody: 'Zamów z dostawą lub odbiorem bezpośrednio przez Pyszne.pl lub Uber Eats.',
    },
    notFound: {
      eyebrow: '404',
      title: 'Tego dania nie ma w menu.',
      body: 'Nie znaleźliśmy szukanej strony. Wróć na stronę główną lub przejrzyj nasze menu.',
      homeCta: 'Wróć na start',
      menuCta: 'Zobacz menu',
    },
    footer: {
      navigation: 'Nawigacja',
      visit: 'Odwiedź nas',
      orderOnline: 'Zamów online',
      daily: 'Otwarte codziennie',
      rights: 'Delhi, Warszawa.',
    },
  },
};
