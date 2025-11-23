// Constantes de l'application - Configuration globale
// Ces constantes définissent tous les paramètres fixes de l'app

// Devises supportées selon le cahier des charges
export const SUPPORTED_CURRENCIES = [
  {
    code: 'XOF',
    name: 'Franc CFA Ouest',
    symbol: 'CFA',
    country: "Afrique de l'Ouest",
    locale: 'fr-FR',
  },
  {
    code: 'XAF',
    name: 'Franc CFA Centre',
    symbol: 'FCFA',
    country: 'Afrique Centrale',
    locale: 'fr-FR',
  },
  {
    code: 'NGN',
    name: 'Naira Nigérian',
    symbol: '₦',
    country: 'Nigeria',
    locale: 'en-NG',
  },
  {
    code: 'MAD',
    name: 'Dirham Marocain',
    symbol: 'DH',
    country: 'Maroc',
    locale: 'ar-MA',
  },
  {
    code: 'USD',
    name: 'Dollar US',
    symbol: '$',
    country: 'International',
    locale: 'en-US',
  },
  {
    code: 'EUR',
    name: 'Euro',
    symbol: '€',
    country: 'Europe',
    locale: 'fr-FR',
  },
  {
    code: 'CNY',
    name: 'Yuan Chinois',
    symbol: '¥',
    country: 'Chine',
    locale: 'zh-CN',
  },
] as const;

// Langues supportées selon le cahier des charges
export const SUPPORTED_LANGUAGES = [
  {
    code: 'fr',
    name: 'Français',
    flag: '🇫🇷',
    direction: 'ltr',
  },
  {
    code: 'en',
    name: 'English',
    flag: '🇬🇧',
    direction: 'ltr',
  },
] as const;

// Pays de livraison supportés en Afrique
export const SUPPORTED_COUNTRIES = [
  'SN', // Sénégal
  'CI', // Côte d'Ivoire
  'ML', // Mali
  'BF', // Burkina Faso
  'GN', // Guinée
  'BJ', // Bénin
  'TG', // Togo
  'NE', // Niger
  'CM', // Cameroun
  'GA', // Gabon
  'CG', // Congo
  'CD', // Congo Démocratique
  'MG', // Madagascar
  'NG', // Nigeria
  'MA', // Maroc
  'TN', // Tunisie
  'DZ', // Algérie
];

// Catégories principales avec sous-catégories détaillées
export const MAIN_CATEGORIES = [
  {
    name: '📱 Électronique',
    slug: 'electronique',
    description: 'Smartphones, tablettes, ordinateurs et accessoires high-tech',
    image: '/images/categories/electronics.jpg',
    subcategories: [
      {
        name: 'Téléphones & Tablettes',
        slug: 'telephones-tablettes',
        items: [
          'Smartphones',
          'Tablettes',
          'Accessoires Téléphones',
          'Montres Connectées',
          'Power Banks',
        ],
      },
      {
        name: 'Ordinateurs & Accessoires',
        slug: 'ordinateurs-accessoires',
        items: [
          'Laptops Gaming',
          'PC de Bureau',
          'Composants PC',
          'Périphériques',
          'Souris',
          'Claviers',
        ],
      },
      {
        name: 'Audio & Vidéo',
        slug: 'audio-video',
        items: [
          'Écouteurs Bluetooth',
          'Enceintes',
          'Casques Gaming',
          'Écrans TV',
          'Soundbars',
        ],
      },
      {
        name: 'Photo & Caméras',
        slug: 'photo-cameras',
        items: [
          'Appareils Photo',
          'Objectifs',
          'Accessoires Photo',
          'Drones',
          'Caméras Sport',
        ],
      },
    ],
  },
  {
    name: '🏠 Électroménager',
    slug: 'electromenager',
    description: 'Appareils électroménagers pour la maison et la cuisine',
    image: '/images/categories/appliances.jpg',
    subcategories: [
      {
        name: 'Cuisine',
        slug: 'cuisine',
        items: [
          'Réfrigérateurs',
          'Fours',
          'Micro-ondes',
          'Mixeurs',
          'Bouilloires',
          'Grill-Pains',
        ],
      },
      {
        name: 'Maison',
        slug: 'maison',
        items: [
          'Climatiseurs',
          'Ventilateurs',
          'Aspirateurs',
          'Fers à Repasser',
          'Chauffe-Eau',
        ],
      },
      {
        name: 'Soins Personnels',
        slug: 'soins-personnels',
        items: [
          'Rasoirs',
          'Brosse à Dents Électrique',
          'Sèche-Cheveux',
          'Appareils Beauté',
        ],
      },
    ],
  },
  {
    name: '👗 Mode & Accessoires',
    slug: 'mode-accessoires',
    description: 'Vêtements, chaussures et accessoires de mode',
    image: '/images/categories/fashion.jpg',
    subcategories: [
      {
        name: 'Vêtements Hommes',
        slug: 'vetements-hommes',
        items: [
          'Chemises',
          'Pantalons',
          'Vestes',
          'Sous-vêtements',
          'Costumes',
        ],
      },
      {
        name: 'Vêtements Femmes',
        slug: 'vetements-femmes',
        items: ['Robes', 'Jupes', 'Tops', 'Sous-vêtements', 'Maillots de Bain'],
      },
      {
        name: 'Chaussures',
        slug: 'chaussures',
        items: [
          'Chaussures Hommes',
          'Chaussures Femmes',
          'Sandales',
          'Baskets',
        ],
      },
      {
        name: 'Accessoires',
        slug: 'accessoires-mode',
        items: ['Sacs', 'Bijoux', 'Montres', 'Lunettes', 'Ceintures'],
      },
    ],
  },
  {
    name: '🚗 Auto & Moto',
    slug: 'auto-moto',
    description: 'Accessoires et pièces pour véhicules',
    image: '/images/categories/auto.jpg',
    subcategories: [
      {
        name: 'Accessoires Auto',
        slug: 'accessoires-auto',
        items: ['GPS', 'Radars', 'Nettoyants', 'Outils', 'Pneus', 'Jantes'],
      },
      {
        name: 'Accessoires Moto',
        slug: 'accessoires-moto',
        items: ['Casques', 'Gants', 'Blousons', 'Accessoires Moto'],
      },
      {
        name: 'Électronique Auto',
        slug: 'electronique-auto',
        items: ['Autoradios', 'Haut-parleurs', 'Caméras de Recul', 'Chargeurs'],
      },
    ],
  },
  {
    name: '🎮 Jeux & Loisirs',
    slug: 'jeux-loisirs',
    description: 'Consoles, jeux vidéo et produits loisirs',
    image: '/images/categories/games.jpg',
    subcategories: [
      {
        name: 'Consoles & Jeux',
        slug: 'consoles-jeux',
        items: ['PlayStation', 'Xbox', 'Nintendo', 'Jeux Vidéo', 'Manettes'],
      },
      {
        name: 'Jouets & Enfants',
        slug: 'jouets-enfants',
        items: [
          'Jouets Éducatifs',
          'Poupées',
          'Voitures Télécommandées',
          'Jeux de Société',
        ],
      },
    ],
  },
  {
    name: '💄 Beauté & Santé',
    slug: 'beaute-sante',
    description: 'Produits cosmétiques et de soins personnels',
    image: '/images/categories/beauty.jpg',
    subcategories: [
      {
        name: 'Cosmétiques',
        slug: 'cosmetiques',
        items: ['Maquillage', 'Soins Visage', 'Soins Corps', 'Parfums'],
      },
      {
        name: 'Santé & Bien-être',
        slug: 'sante-bien-etre',
        items: [
          'Appareils Médicaux',
          'Compléments Alimentaires',
          'Soins Capillaires',
        ],
      },
    ],
  },
] as const;

// Taux de change par défaut (fallback si API hors ligne)
export const DEFAULT_EXCHANGE_RATES = {
  USD: 0.14, // 1 CNY = 0.14 USD
  EUR: 0.13, // 1 CNY = 0.13 EUR
  XOF: 85.5, // 1 CNY = 85.5 XOF
  XAF: 85.5, // 1 CNY = 85.5 XAF
  NGN: 115.5, // 1 CNY = 115.5 NGN
  MAD: 1.4, // 1 CNY = 1.4 MAD
  CNY: 1.0, // 1 CNY = 1 CNY
};

// Configuration des frais de livraison par pays (en XOF)
export const SHIPPING_COSTS = {
  SN: 5000, // Sénégal: 5000 XOF
  CI: 6000, // Côte d'Ivoire: 6000 XOF
  ML: 7000, // Mali: 7000 XOF
  BF: 6500, // Burkina Faso: 6500 XOF
  GN: 7000, // Guinée: 7000 XOF
  BJ: 6000, // Bénin: 6000 XOF
  TG: 6000, // Togo: 6000 XOF
  NE: 8000, // Niger: 8000 XOF
  CM: 7500, // Cameroun: 7500 XOF
  GA: 8000, // Gabon: 8000 XOF
  CG: 8000, // Congo: 8000 XOF
  CD: 9000, // Congo Démocratique: 9000 XOF
  MG: 10000, // Madagascar: 10000 XOF
  NG: 7000, // Nigeria: 7000 XOF
  MA: 5500, // Maroc: 5500 XOF
  TN: 5500, // Tunisie: 5500 XOF
  DZ: 6000, // Algérie: 6000 XOF
};

// Seuil de livraison gratuite (50,000 XOF comme spécifié)
export const FREE_SHIPPING_THRESHOLD = 50000;

// Méthodes de paiement supportées
export const PAYMENT_METHODS = [
  { id: 'card', name: 'Carte Bancaire', icon: '💳' },
  { id: 'wave', name: 'Wave', icon: '📱' },
  { id: 'orange-money', name: 'Orange Money', icon: '🟠' },
  { id: 'mtn-money', name: 'MTN Money', icon: '🟡' },
  { id: 'cod', name: 'Paiement à la Livraison', icon: '📦' },
];
