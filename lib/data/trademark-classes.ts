// USPTO International Trademark Classes
export interface TrademarkClass {
  number: number
  title: string
  description: string
  category: 'goods' | 'services'
  examples: string[]
}

export const trademarkClasses: TrademarkClass[] = [
  // GOODS (Classes 1-34)
  {
    number: 1,
    title: 'Chemicals',
    description: 'Chemicals for use in industry, science and photography, as well as in agriculture, horticulture and forestry',
    category: 'goods',
    examples: ['Industrial chemicals', 'Adhesives', 'Fertilizers', 'Tanning substances'],
  },
  {
    number: 9,
    title: 'Scientific and Electric Apparatus',
    description: 'Scientific, research, navigation, surveying, photographic, cinematographic, audiovisual, optical, weighing, measuring, signalling, detecting, testing, inspecting, life-saving and teaching apparatus and instruments',
    category: 'goods',
    examples: ['Computer software', 'Mobile apps', 'Electronic devices', 'Safety equipment', 'Eyeglasses'],
  },
  {
    number: 16,
    title: 'Paper Goods and Printed Matter',
    description: 'Paper and cardboard; printed matter; bookbinding material; photographs; stationery and office requisites',
    category: 'goods',
    examples: ['Books', 'Magazines', 'Business cards', 'Stationery', 'Packaging materials'],
  },
  {
    number: 25,
    title: 'Clothing',
    description: 'Clothing, footwear, headwear',
    category: 'goods',
    examples: ['T-shirts', 'Shoes', 'Hats', 'Dresses', 'Athletic wear'],
  },
  {
    number: 28,
    title: 'Toys and Sporting Goods',
    description: 'Games, toys and playthings; video game apparatus; gymnastic and sporting articles',
    category: 'goods',
    examples: ['Board games', 'Action figures', 'Sports equipment', 'Fitness equipment'],
  },
  {
    number: 30,
    title: 'Staple Foods',
    description: 'Coffee, tea, cocoa and artificial coffee; rice, pasta and noodles; bread, pastries and confectionery',
    category: 'goods',
    examples: ['Coffee', 'Snack foods', 'Baked goods', 'Sauces', 'Spices'],
  },
  {
    number: 32,
    title: 'Light Beverages',
    description: 'Beers; non-alcoholic beverages; mineral and aerated waters; fruit beverages and fruit juices',
    category: 'goods',
    examples: ['Soft drinks', 'Energy drinks', 'Fruit juices', 'Sports drinks', 'Water'],
  },
  {
    number: 33,
    title: 'Wines and Spirits',
    description: 'Alcoholic beverages, except beers; alcoholic preparations for making beverages',
    category: 'goods',
    examples: ['Wine', 'Spirits', 'Liqueurs', 'Alcoholic cocktails'],
  },

  // SERVICES (Classes 35-45)
  {
    number: 35,
    title: 'Advertising and Business',
    description: 'Advertising; business management, organization and administration; office functions',
    category: 'services',
    examples: ['Retail store services', 'Online retail', 'Marketing services', 'Business consulting'],
  },
  {
    number: 36,
    title: 'Insurance and Financial',
    description: 'Financial, monetary and banking services; insurance services; real estate affairs',
    category: 'services',
    examples: ['Banking', 'Investment services', 'Real estate', 'Insurance underwriting'],
  },
  {
    number: 38,
    title: 'Telecommunications',
    description: 'Telecommunications services',
    category: 'services',
    examples: ['Internet service', 'Streaming services', 'Broadcasting', 'Email services'],
  },
  {
    number: 41,
    title: 'Education and Entertainment',
    description: 'Education; providing of training; entertainment; sporting and cultural activities',
    category: 'services',
    examples: ['Online courses', 'Entertainment services', 'Sports training', 'Publishing'],
  },
  {
    number: 42,
    title: 'Computer and Scientific',
    description: 'Scientific and technological services and research and design relating thereto; industrial analysis, industrial research and industrial design services',
    category: 'services',
    examples: ['Software development', 'SaaS platforms', 'Website hosting', 'IT consulting', 'Scientific research'],
  },
  {
    number: 43,
    title: 'Hotels and Restaurants',
    description: 'Services for providing food and drink; temporary accommodation',
    category: 'services',
    examples: ['Restaurant services', 'Catering', 'Hotels', 'Bar services'],
  },
  {
    number: 44,
    title: 'Medical, Beauty and Agricultural',
    description: 'Medical services; veterinary services; hygienic and beauty care for human beings or animals',
    category: 'services',
    examples: ['Medical clinics', 'Beauty salons', 'Veterinary services', 'Dental services'],
  },
  {
    number: 45,
    title: 'Legal and Personal',
    description: 'Legal services; security services for the physical protection of tangible property and individuals',
    category: 'services',
    examples: ['Legal services', 'Security services', 'Personal concierge', 'Dating services'],
  },
]

// Simplified list for demonstration - in production, all 45 classes would be included


