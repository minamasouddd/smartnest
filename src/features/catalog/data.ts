import type {
  CategoryMeta,
  CollectionItem,
  Product,
  ProductCategory,
} from '@/types'

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  'Home Decor',
  'Kitchen',
  'Lighting',
  'Smart Home',
  'Lifestyle',
]

export const DEMO_CATEGORIES: CategoryMeta[] = [
  {
    name: 'Home Decor',
    description: 'Sculptural ceramics, travertine accents, and tactile textiles.',
    image:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Kitchen',
    description: 'Stoneware vessels, pour-over rituals, and refined culinary tools.',
    image:
      'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Lighting',
    description: 'Warm ambient lamps, linen shades, and architectural silhouettes.',
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Smart Home',
    description: 'Discreet climate, air, and lighting technology built for calm spaces.',
    image:
      'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=900&q=80',
  },
  {
    name: 'Lifestyle',
    description: 'Daily carry, botanical care, and unhurried personal rituals.',
    image:
      'https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&w=900&q=80',
  },
]

export const DEMO_COLLECTIONS: CollectionItem[] = [
  {
    slug: 'best-sellers',
    name: 'Best Sellers',
    tagline: 'Most-saved pieces across our global community',
    description:
      'Timeless objects that balance architectural restraint with everyday utility—frequently chosen by readers in the US, UK, UAE, and Europe.',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80',
  },
  {
    slug: 'home-essentials',
    name: 'Home Essentials',
    tagline: 'Foundational textures for living & dining',
    description:
      'Tactile linen, stoneware, and warm wood accents curated to bring quiet cohesion to every room.',
    image:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1000&q=80',
  },
  {
    slug: 'smart-living',
    name: 'Smart Living',
    tagline: 'Technology that blends into the architecture',
    description:
      'Thoughtfully designed connected devices that refine air quality, sound, and circadian light without visual clutter.',
    image:
      'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=1000&q=80',
  },
  {
    slug: 'everyday-favorites',
    name: 'Everyday Favorites',
    tagline: 'Small rituals elevated through craft',
    description:
      'Morning brewware, woven throws, and tabletop companions designed for daily use and lasting patina.',
    image:
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=80',
  },
]

export const DEMO_PRODUCTS: Product[] = [
  {
    id: 'sn-01',
    slug: 'solis-travertine-table-lamp',
    title: 'Solis Travertine Table Lamp',
    subtitle: 'Honed natural stone base with pleated linen shade',
    category: 'Lighting',
    collections: ['best-sellers', 'home-essentials'],
    price: 245,
    currency: 'USD',
    merchantName: 'Atelier Nordica',
    demoAffiliateUrl: 'https://example.com/demo-offer/solis-travertine-table-lamp',
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Carved from porous Roman travertine and paired with a softly diffused Belgian linen shade, the Solis lamp casts a warm, intimate pool of light ideal for bedside tables and reading alcoves.',
    highlights: [
      'Solid honed travertine cylinder base with unique natural veining',
      'Warm 2700K LED bulb compatible with braided fabric cord',
      'Integrated rotary brass dimmer switch',
      'Demo listing — pricing and availability are illustrative',
    ],
    isTrending: true,
    isEditorsPick: true,
    createdAt: '2026-12-18',
  },
  {
    id: 'sn-02',
    slug: 'kyoto-stoneware-pour-over-set',
    title: 'Kyoto Stoneware Pour-Over Set',
    subtitle: 'Hand-glazed matte ceramic carafe & dripper',
    category: 'Kitchen',
    collections: ['best-sellers', 'everyday-favorites'],
    price: 88,
    currency: 'USD',
    merchantName: 'Kanso Kitchen',
    demoAffiliateUrl: 'https://example.com/demo-offer/kyoto-stoneware-pour-over-set',
    images: [
      'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Engineered for unhurried morning coffee rituals, this speckled stoneware carafe retains heat naturally while the ribbed dripper encourages even extraction.',
    highlights: [
      '600ml thermal-retaining stoneware carafe',
      'Compatible with standard V60 paper filters',
      'Dishwasher-safe satin mineral glaze',
      'Demo listing — pricing and availability are illustrative',
    ],
    isTrending: true,
    createdAt: '2026-12-16',
  },
  {
    id: 'sn-03',
    slug: 'aether-smart-air-purifier-mini',
    title: 'Aether Quiet Air Purifier',
    subtitle: 'HEPA-13 filtration wrapped in woven acoustic fabric',
    category: 'Smart Home',
    collections: ['smart-living', 'best-sellers'],
    price: 310,
    currency: 'USD',
    merchantName: 'Vespera Living Tech',
    demoAffiliateUrl: 'https://example.com/demo-offer/aether-quiet-air-purifier',
    images: [
      'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Designed to disappear into serene interiors, Aether pairs medical-grade HEPA-13 filtration with whisper-quiet 21dB night operation and adaptive air-quality sensing.',
    highlights: [
      'Covers bedrooms and studios up to 420 sq ft',
      'Auto-dimming ambient ring & app scheduling',
      'Replaceable sand-toned textile sleeve',
      'Demo listing — pricing and availability are illustrative',
    ],
    isTrending: true,
    isEditorsPick: true,
    createdAt: '2026-12-20',
  },
  {
    id: 'sn-04',
    slug: 'forma-fluted-ceramic-vase',
    title: 'Forma Fluted Ceramic Vase',
    subtitle: 'Raw unglazed terracotta-taupe vessel',
    category: 'Home Decor',
    collections: ['home-essentials', 'everyday-favorites'],
    price: 64,
    currency: 'USD',
    merchantName: 'Maison Terre',
    demoAffiliateUrl: 'https://example.com/demo-offer/forma-fluted-ceramic-vase',
    images: [
      'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Thrown in small batches with subtle vertical fluting, the Forma vase anchors console tables and shelving with organic warmth—equally striking with dried botanicals or standing alone.',
    highlights: [
      'Watertight interior glaze for fresh stems',
      'Matte raw-clay exterior finish',
      '26 cm height × 14 cm diameter',
      'Demo listing — pricing and availability are illustrative',
    ],
    isEditorsPick: true,
    createdAt: '2026-12-12',
  },
  {
    id: 'sn-05',
    slug: 'meridian-merino-throw-blanket',
    title: 'Meridian Bouclé & Merino Throw',
    subtitle: 'Loomed in warm oat and espresso herringbone',
    category: 'Lifestyle',
    collections: ['best-sellers', 'home-essentials'],
    price: 165,
    currency: 'USD',
    merchantName: 'Loom & Harbor',
    demoAffiliateUrl: 'https://example.com/demo-offer/meridian-merino-throw',
    images: [
      'https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Woven from superfine Australian merino wool and undyed alpaca fibers, this generously proportioned throw offers breathable warmth without bulk.',
    highlights: [
      '140 × 200 cm generous sofa & bed drape',
      'Hand-twisted raw fringe detailing',
      'OEKO-TEX certified natural dye palette',
      'Demo listing — pricing and availability are illustrative',
    ],
    isTrending: true,
    createdAt: '2026-12-14',
  },
  {
    id: 'sn-06',
    slug: 'halo-cordless-brass-table-light',
    title: 'Halo Cordless Brass Light',
    subtitle: 'Portable rechargeable dimmable dining lamp',
    category: 'Lighting',
    collections: ['everyday-favorites', 'smart-living'],
    price: 138,
    currency: 'USD',
    merchantName: 'Lumiere Studio',
    demoAffiliateUrl: 'https://example.com/demo-offer/halo-cordless-brass-light',
    images: [
      'https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Machined from brushed antique brass with a downward-casting dome, Halo brings candlelight-inspired ambiance to dining tables, patios, and reading corners.',
    highlights: [
      'Up to 48 hours of cordless illumination per USB-C charge',
      'Three-stage touch dimming (2200K–2700K)',
      'IP44 splash-resistant for covered terraces',
      'Demo listing — pricing and availability are illustrative',
    ],
    createdAt: '2026-12-11',
  },
  {
    id: 'sn-07',
    slug: 'aura-smart-aroma-diffuser',
    title: 'Aura Stone Ultrasonic Diffuser',
    subtitle: 'App-scheduled scent & humidity ritual',
    category: 'Smart Home',
    collections: ['smart-living', 'everyday-favorites'],
    price: 118,
    currency: 'USD',
    merchantName: 'Vespera Living Tech',
    demoAffiliateUrl: 'https://example.com/demo-offer/aura-stone-diffuser',
    images: [
      'https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Housed in a matte limestone-composite shell, Aura disperses fine botanical mist on custom morning and evening schedules.',
    highlights: [
      '180ml reservoir with automatic low-water shutoff',
      'Wi-Fi & Apple Home / Matter compatible',
      'Zero-plastic exterior silhouette',
      'Demo listing — pricing and availability are illustrative',
    ],
    isEditorsPick: true,
    createdAt: '2026-12-19',
  },
  {
    id: 'sn-08',
    slug: 'artisan-olivewood-serving-board',
    title: 'Mediterranean Olivewood Board',
    subtitle: 'Hand-finished single-slab charcuterie & bread board',
    category: 'Kitchen',
    collections: ['home-essentials', 'everyday-favorites'],
    price: 76,
    currency: 'USD',
    merchantName: 'Kanso Kitchen',
    demoAffiliateUrl: 'https://example.com/demo-offer/olivewood-serving-board',
    images: [
      'https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Sustainably pruned from mature olive groves and conditioned with organic beeswax, each board carries distinct natural grain patterns.',
    highlights: [
      'Naturally dense, knife-friendly hardwood',
      'Hand-carved recessed grip edge',
      '45 × 22 cm generous table presentation',
      'Demo listing — pricing and availability are illustrative',
    ],
    createdAt: '2026-12-09',
  },
  {
    id: 'sn-09',
    slug: 'sienna-linen-cushion-duo',
    title: 'Sienna Washed Linen Cushion Pair',
    subtitle: 'Belgian flax covers with ethically sourced feather inserts',
    category: 'Home Decor',
    collections: ['home-essentials', 'best-sellers'],
    price: 112,
    currency: 'USD',
    merchantName: 'Loom & Harbor',
    demoAffiliateUrl: 'https://example.com/demo-offer/sienna-linen-cushion-duo',
    images: [
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Stonewashed for an effortlessly relaxed drape, these heavyweight flax cushions add subtle tonal depth to neutral sofas and daybeds.',
    highlights: [
      'Set of two 50 × 50 cm cushions',
      'Concealed YKK brass zipper closure',
      'Machine washable removable covers',
      'Demo listing — pricing and availability are illustrative',
    ],
    createdAt: '2026-12-07',
  },
  {
    id: 'sn-10',
    slug: 'chrono-smart-sunrise-clock',
    title: 'Chrono Linen Sunrise Alarm',
    subtitle: 'Circadian wake light & warm analog-inspired display',
    category: 'Smart Home',
    collections: ['smart-living', 'best-sellers'],
    price: 185,
    currency: 'USD',
    merchantName: 'Vespera Living Tech',
    demoAffiliateUrl: 'https://example.com/demo-offer/chrono-sunrise-alarm',
    images: [
      'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Keep phones out of the bedroom with Chrono—a tactile bedside companion that simulates a 30-minute dawn progression paired with acoustic chime tones.',
    highlights: [
      'Glare-free matte E-ink inspired time readout',
      'Customizable sunset wind-down glow',
      'Physical brushed-aluminum snooze dial',
      'Demo listing — pricing and availability are illustrative',
    ],
    isTrending: true,
    createdAt: '2026-12-17',
  },
  {
    id: 'sn-11',
    slug: 'atelier-leather-desk-valet',
    title: 'Atelier Saddle Leather Valet Tray',
    subtitle: 'Molded vegetable-tanned tray for keys & everyday carry',
    category: 'Lifestyle',
    collections: ['everyday-favorites'],
    price: 92,
    currency: 'USD',
    merchantName: 'Maison Terre',
    demoAffiliateUrl: 'https://example.com/demo-offer/atelier-leather-valet',
    images: [
      'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1544457070-4cd773b4d71e?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Crafted from full-grain vegetable-tanned leather in deep espresso, this structured entryway tray develops a rich patina over years of daily use.',
    highlights: [
      'Suede-lined base protects wood & marble surfaces',
      'Hand-burnished beveled edges',
      '22 × 15 cm compact entryway footprint',
      'Demo listing — pricing and availability are illustrative',
    ],
    createdAt: '2026-12-05',
  },
  {
    id: 'sn-12',
    slug: 'precision-gooseneck-kettle',
    title: 'Monolith Matte Electric Kettle',
    subtitle: 'Variable-temperature gooseneck pourer with walnut handle',
    category: 'Kitchen',
    collections: ['smart-living', 'best-sellers'],
    price: 155,
    currency: 'USD',
    merchantName: 'Kanso Kitchen',
    demoAffiliateUrl: 'https://example.com/demo-offer/monolith-electric-kettle',
    images: [
      'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1517256064527-09c73fc73e38?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Balanced for effortless pour control, the Monolith kettle pairs a 1-degree PID temperature controller with a warm walnut grip and minimalist base.',
    highlights: [
      '0.9L 304 stainless steel interior',
      '60-minute hold mode & hidden OLED readout',
      'Available in US/UK/EU voltage variants (demo)',
      'Demo listing — pricing and availability are illustrative',
    ],
    isEditorsPick: true,
    createdAt: '2026-12-21',
  },
  {
    id: 'sn-13',
    slug: 'arch-sandstone-wall-sconce',
    title: 'Arch Sandstone Wall Sconce',
    subtitle: 'Sculptural indirect halo lighting for hallways',
    category: 'Lighting',
    collections: ['home-essentials'],
    price: 210,
    currency: 'USD',
    merchantName: 'Atelier Nordica',
    demoAffiliateUrl: 'https://example.com/demo-offer/arch-sandstone-sconce',
    images: [
      'https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'Inspired by Mediterranean plasterwork, this curved sandstone sconce washes walls in glare-free ambient light.',
    highlights: [
      'Hardwired or plug-in brass canopy option',
      'Integrated 2700K warm-dimming LED module',
      'Hand-cast mineral composite',
      'Demo listing — pricing and availability are illustrative',
    ],
    createdAt: '2026-12-03',
  },
  {
    id: 'sn-14',
    slug: 'botanical-glass-mister-carafe',
    title: 'Amber Glass Bedside Carafe Set',
    subtitle: 'Mouth-blown borosilicate carafe with matching tumbler',
    category: 'Home Decor',
    collections: ['everyday-favorites', 'home-essentials'],
    price: 54,
    currency: 'USD',
    merchantName: 'Maison Terre',
    demoAffiliateUrl: 'https://example.com/demo-offer/amber-glass-carafe',
    images: [
      'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=80',
      'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=900&q=80',
    ],
    description:
      'A quiet bedside staple—the inverted tumbler doubles as a dust-proof lid over the slender smoked-amber carafe.',
    highlights: [
      '750ml mouth-blown borosilicate glass',
      'Lightweight, heat- and cold-resistant',
      'Dishwasher safe on top rack',
      'Demo listing — pricing and availability are illustrative',
    ],
    createdAt: '2026-12-10',
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return DEMO_PRODUCTS.find((product) => product.slug === slug)
}

export function getRelatedProducts(
  product: Product,
  limit = 4,
): Product[] {
  return DEMO_PRODUCTS.filter(
    (item) =>
      item.id !== product.id &&
      (item.category === product.category ||
        item.collections.some((col) => product.collections.includes(col))),
  ).slice(0, limit)
}

export function formatDemoPrice(price: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(price)
}
