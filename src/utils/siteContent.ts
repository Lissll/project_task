export const SITE_CONTENT = {
  brand: {
    name: 'NeoBank',
    footerName: 'Neoflex',
  },

  header: {
    navigation: [
      { label: 'Credit card', href: '#cards' },
      { label: 'Product', href: '#features' },
      { label: 'Account', href: '#rates' },
      { label: 'Resources', href: '#news' },
    ],
    onlineBank: 'Online Bank',
    navigationLabel: 'Main navigation',
  },

  hero: {
    title: 'Choose the design you like and apply for card right now',
    button: 'Choose the card',
    cardsLabel: 'Варианты банковских карт',
    cards: [
      { src: '/cardImage1.png', alt: 'Первый вариант банковской карты NeoBank' },
      { src: '/cardImage2.png', alt: 'Второй вариант банковской карты NeoBank' },
      { src: '/cardImage3.png', alt: 'Третий вариант банковской карты NeoBank' },
      { src: '/cardImage4.png', alt: 'Четвёртый вариант банковской карты NeoBank' },
    ],
  },

  features: {
    title: 'We Provide Many Features You Can Use',
    description:
      'You can explore the features that we provide with fun and have their own functions each feature',
    illustrationAlt: 'Человек с ноутбуком',
    benefits: [
      'Powerful online protection.',
      'Cashback without borders.',
      'Personal design.',
      'Work anywhere in the world.',
    ],
  },

  currency: {
    title: 'Exchange rate in internet bank',
    updateInterval: 'Update every 15 minutes',
    label: 'Currency',
    loading: 'Loading exchange rates...',
    error: 'Не удалось загрузить курсы валют. Попробуйте позже.',
    quoteCurrency: 'RUB',
    allCourses: 'All courses',
    apiUrl: 'https://currencyrateapi.com/api/latest',
    currencies: ['USD', 'EUR', 'CAD', 'CNY', 'CHF', 'SGD'],
  },

  globalTransfer: {
    title: 'You can use our services anywhere in the world',
    description: 'Withdraw and transfer money online through our application',
    mapAlt: 'Карта мира с отмеченными точками международных переводов',
  },

  news: {
    title: 'Current news from the world of finance',
    description:
      'We update the news feed every 15 minutes. You can learn more by clicking on the news you are interested in.',
    ariaLabel: 'Новости финансового мира',
    previous: 'Предыдущие новости',
    next: 'Следующие новости',
    items: [
      {
        image: '/demo1.jpg',
        alt: 'Золотая монета Ethereum',
        title:
          'Ethereum just pulled off its final test run ahead of one of the most important events in crypto - CNBC',
        description:
          'Ethereum is moving closer to adopting a proof-of-stake model for its network, which is less energy intensive.',
      },
      {
        image: '/demo2.jpg',
        alt: 'Джим Крамер в студии CNBC',
        title:
          "Jim Cramer explains what Wednesday's market action reveals about the state of inflation - CNBC Television",
        description:
          'The “Mad Money” host gave his take on what the market action on Wednesday suggests about inflation’s outlook.',
      },
      {
        image: '/demo3.jpg',
        alt: 'Трейдер на фондовом рынке',
        title: "Dow futures tick higher after Wednesday's market rally - CNBC",
        description:
          'Dow futures inched higher in overnight trading after all the major averages posted sharp gains on the day.',
      },
      {
        image: '/demo4.jpg',
        alt: 'Золотые монеты Bitcoin',
        title: "Bitcoin 'Might Rally Significantly'",
        description:
          'Major coins rallied on the market as investors watched the latest changes in digital assets.',
      },
    ],
  },

  newsletter: {
    eyebrow: 'Support',
    title: 'Subscribe Newsletter & get',
    subtitle: 'Bank News',
    emailLabel: 'Your email',
    emailPlaceholder: 'Your email',
    submit: 'Subscribe',
    sending: 'Sending...',
    success: 'Вы успешно подписались на новости.',
    error: 'Не удалось оформить подписку. Попробуйте позже.',
  },

  footer: {
    phone: '+7 (495) 984 25 13',
    phoneLink: 'tel:+74959842513',
    email: 'info@neoflex.ru',
    emailLink: 'mailto:info@neoflex.ru',
    logoAlt: 'Neoflex',
    ariaLabel: 'Ссылки в подвале',
    links: [
      'About bank',
      'Ask a Question',
      'Quality of service',
      'Requisites',
      'Press center',
      'Bank career',
      'Investors',
      'Analytics',
      'Business and processes',
      'Compliance and business ethics',
    ],
    cookies:
      'We use cookies to personalize our services and improve the user experience of our website. Cookies are small files containing information about previous visits to a website. If you do not want to use cookies, please change your browser settings.',
  },
} as const;

export const CURRENCY_CODES = SITE_CONTENT.currency.currencies;

export const NEWS_ITEMS = SITE_CONTENT.news.items;

export type Direction = -1 | 1;