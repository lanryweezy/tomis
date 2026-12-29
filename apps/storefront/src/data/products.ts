export interface ProductImage {
  id: string;
  src: string;
  alt: string;
  type: 'product' | 'model' | 'lifestyle' | 'detail' | 'editorial';
}

export interface ProductVariant {
  id: string;
  color: string;
  colorCode: string;
  colorSlug: string;
  sku: string;
  price: number;
  salePrice?: number;
  inStock: boolean;
  stockLevel: number;
  images: ProductImage[];
}

export interface ProductSize {
  label: string;
  value: string;
  inStock: boolean;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  longDescription: string;
  category: string;
  collection: string;
  material: string;
  fabricWeight: string;
  countryOfManufacture: string;
  sizes: ProductSize[];
  fitDescription: string;
  careInstructions: string[];
  shippingInfo: string;
  returnPolicy: string;
  variants: ProductVariant[];
  relatedProductIds: string[];
  completeTheLookIds: string[];
  tags: string[];
  rating: number;
  reviewCount: number;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
}

const defaultSizes: ProductSize[] = [
  { label: 'S', value: 'S', inStock: true },
  { label: 'M', value: 'M', inStock: true },
  { label: 'L', value: 'L', inStock: true },
  { label: 'XL', value: 'XL', inStock: true },
  { label: 'XXL', value: 'XXL', inStock: true },
];

const defaultCareInstructions = [
  'Machine wash cold with like colours',
  'Do not bleach',
  'Tumble dry low or line dry in shade',
  'Steam or iron on medium heat',
  'Do not dry clean',
];

export const products: Product[] = [
  {
    id: 'tomis-half-collar-black',
    name: 'Half-Collar Shirt',
    slug: 'half-collar-shirt-black',
    description: 'The signature Tomis half-collar shirt in Black. Designed for everyday confidence.',
    shortDescription: 'Signature half-collar in jet black. Effortless authority from morning meetings to late dinners.',
    longDescription: 'The shirt that started it all. Our signature half-collar (mandarin collar) design delivers a clean, modern silhouette that moves effortlessly between work, leisure, and evening engagements. Cut from breathable 140 GSM combed cotton with tonal mother-of-pearl buttons and a relaxed tailored drape.',
    category: 'Half-Collar Shirts',
    collection: 'Essentials',
    material: '100% Premium Combed Cotton',
    fabricWeight: '140 GSM',
    countryOfManufacture: 'Lagos, Nigeria',
    sizes: defaultSizes,
    fitDescription: 'Relaxed tailored fit. True to size.',
    careInstructions: defaultCareInstructions,
    shippingInfo: 'Lagos delivery 1–2 working days. Nationwide 2–5 working days.',
    returnPolicy: 'Free returns and size exchanges within 14 days of delivery.',
    variants: [
      {
        id: 'var-bw-001',
        color: 'Black',
        colorCode: '#101114',
        colorSlug: 'black',
        sku: 'TOM-HC-BLK-001',
        price: 28000,
        inStock: true,
        stockLevel: 48,
        images: [
          { id: 'img-blk-1', src: '/images/products/black-front.jpg', alt: 'Tomis Half-Collar Shirt in Black flat lay', type: 'product' },
          { id: 'img-blk-2', src: '/images/lifestyle/black-office.jpg', alt: 'Model wearing Tomis Half-Collar Shirt in Black in minimalist studio', type: 'model' },
        ],
      },
    ],
    relatedProductIds: ['tomis-half-collar-navy', 'tomis-half-collar-cream', 'tomis-half-collar-olive'],
    completeTheLookIds: ['tomis-half-collar-stone'],
    tags: ['half-collar', 'black', 'essentials', 'signature', 'best-seller'],
    rating: 4.9,
    reviewCount: 142,
    seoTitle: 'Tomis Half-Collar Shirt — Black | ₦28,000',
    seoDescription: 'The signature Tomis half-collar shirt in Black. 140 GSM premium cotton, crafted in Lagos. Shop now.',
    seoKeywords: ['tomis', 'half-collar', 'shirt', 'black', 'nigerian fashion'],
  },
  {
    id: 'tomis-half-collar-navy',
    name: 'Half-Collar Shirt',
    slug: 'half-collar-shirt-navy',
    description: 'The signature Tomis half-collar shirt in Deep Navy. Classic meets contemporary.',
    shortDescription: 'Signature half-collar in midnight navy. Sharp enough for the boardroom, relaxed enough for brunch.',
    longDescription: 'Our Deep Navy half-collar is the Tomis classic. Rich midnight indigo meets crisp mother-of-pearl buttons in a silhouette that pairs cleanly with cream chinos, dark denim, or tailored wool trousers.',
    category: 'Half-Collar Shirts',
    collection: 'Essentials',
    material: '100% Premium Combed Cotton',
    fabricWeight: '140 GSM',
    countryOfManufacture: 'Lagos, Nigeria',
    sizes: defaultSizes,
    fitDescription: 'Relaxed tailored fit. True to size.',
    careInstructions: defaultCareInstructions,
    shippingInfo: 'Lagos delivery 1–2 working days. Nationwide 2–5 working days.',
    returnPolicy: 'Free returns and size exchanges within 14 days of delivery.',
    variants: [
      {
        id: 'var-nw-001',
        color: 'Navy',
        colorCode: '#0B1F5E',
        colorSlug: 'navy',
        sku: 'TOM-HC-NVY-001',
        price: 28000,
        inStock: true,
        stockLevel: 36,
        images: [
          { id: 'img-nvy-1', src: '/images/products/navy-front.jpg', alt: 'Tomis Half-Collar Shirt in Deep Navy flat lay', type: 'product' },
          { id: 'img-nvy-2', src: '/images/lifestyle/navy-model.jpg', alt: 'Model wearing Tomis Half-Collar Shirt in Deep Navy in sunlit Lagos interior', type: 'model' },
        ],
      },
    ],
    relatedProductIds: ['tomis-half-collar-black', 'tomis-half-collar-sky', 'tomis-half-collar-cream'],
    completeTheLookIds: ['tomis-half-collar-stone'],
    tags: ['half-collar', 'navy', 'essentials', 'signature', 'best-seller', 'classic'],
    rating: 4.9,
    reviewCount: 118,
    seoTitle: 'Tomis Half-Collar Shirt — Navy | ₦28,000',
    seoDescription: 'The signature Tomis half-collar shirt in Deep Navy. Classic meets contemporary. Shop now.',
    seoKeywords: ['tomis', 'half-collar', 'shirt', 'navy', 'lagos fashion'],
  },
  {
    id: 'tomis-half-collar-olive',
    name: 'Half-Collar Shirt',
    slug: 'half-collar-shirt-olive',
    description: 'The signature Tomis half-collar shirt in Olive. Natural tones, confident style.',
    shortDescription: 'Signature half-collar in botanical olive. Grounded earth tone built for effortless daily rotation.',
    longDescription: 'Earthy and refined. Our Olive half-collar brings natural warmth and quiet composure to the signature silhouette. Designed for creative studio hours, weekend coffee runs, and warm Lagos afternoons.',
    category: 'Half-Collar Shirts',
    collection: 'Earth Tones',
    material: '100% Premium Combed Cotton',
    fabricWeight: '140 GSM',
    countryOfManufacture: 'Lagos, Nigeria',
    sizes: [
      { label: 'S', value: 'S', inStock: true },
      { label: 'M', value: 'M', inStock: true },
      { label: 'L', value: 'L', inStock: true },
      { label: 'XL', value: 'XL', inStock: true },
      { label: 'XXL', value: 'XXL', inStock: false },
    ],
    fitDescription: 'Relaxed tailored fit. True to size.',
    careInstructions: defaultCareInstructions,
    shippingInfo: 'Lagos delivery 1–2 working days. Nationwide 2–5 working days.',
    returnPolicy: 'Free returns and size exchanges within 14 days of delivery.',
    variants: [
      {
        id: 'var-ok-001',
        color: 'Olive',
        colorCode: '#7A8065',
        colorSlug: 'olive',
        sku: 'TOM-HC-OLV-001',
        price: 28000,
        inStock: true,
        stockLevel: 24,
        images: [
          { id: 'img-olv-1', src: '/images/products/olive-front.jpg', alt: 'Tomis Half-Collar Shirt in Olive flat lay', type: 'product' },
          { id: 'img-olv-2', src: '/images/lifestyle/olive-glasses.jpg', alt: 'Model wearing Tomis Half-Collar Shirt in Olive with eyeglasses', type: 'model' },
          { id: 'img-olv-3', src: '/images/lifestyle/olive-interior.jpg', alt: 'Model wearing Tomis Half-Collar Shirt in Olive in warm study', type: 'lifestyle' },
          { id: 'img-olv-4', src: '/images/lifestyle/olive-cafe.jpg', alt: 'Model wearing Tomis Olive shirt at Lagos coffee house', type: 'lifestyle' },
        ],
      },
    ],
    relatedProductIds: ['tomis-half-collar-sage', 'tomis-half-collar-brown', 'tomis-half-collar-stone'],
    completeTheLookIds: ['tomis-half-collar-sand'],
    tags: ['half-collar', 'olive', 'earth-tones', 'natural', 'best-seller'],
    rating: 4.8,
    reviewCount: 94,
    seoTitle: 'Tomis Half-Collar Shirt — Olive | ₦28,000',
    seoDescription: 'The signature Tomis half-collar shirt in Olive. Natural tones, confident style.',
    seoKeywords: ['tomis', 'half-collar', 'shirt', 'olive', 'earth tones'],
  },
  {
    id: 'tomis-half-collar-pink',
    name: 'Half-Collar Shirt',
    slug: 'half-collar-shirt-pink',
    description: 'The signature Tomis half-collar shirt in Dusty Pink. The unexpected choice.',
    shortDescription: 'Signature half-collar in dusty rose. Understated warmth that stands out effortlessly.',
    longDescription: 'Bold without shouting. Our Dusty Pink half-collar is cut for the man who knows that restraint is confidence. A washed blush tone that pairs seamlessly with cream, charcoal, and raw denim.',
    category: 'Half-Collar Shirts',
    collection: 'Bold',
    material: '100% Premium Combed Cotton',
    fabricWeight: '140 GSM',
    countryOfManufacture: 'Lagos, Nigeria',
    sizes: defaultSizes,
    fitDescription: 'Relaxed tailored fit. True to size.',
    careInstructions: defaultCareInstructions,
    shippingInfo: 'Lagos delivery 1–2 working days. Nationwide 2–5 working days.',
    returnPolicy: 'Free returns and size exchanges within 14 days of delivery.',
    variants: [
      {
        id: 'var-pw-001',
        color: 'Dusty Pink',
        colorCode: '#D4A5A5',
        colorSlug: 'pink',
        sku: 'TOM-HC-PNK-001',
        price: 28000,
        inStock: true,
        stockLevel: 30,
        images: [
          { id: 'img-pnk-1', src: '/images/products/pink-front.jpg', alt: 'Tomis Half-Collar Shirt in Dusty Pink flat lay', type: 'product' },
          { id: 'img-pnk-2', src: '/images/lifestyle/pink-office.jpg', alt: 'Model wearing Tomis Half-Collar Shirt in Dusty Pink in sunlit studio', type: 'model' },
          { id: 'img-pnk-3', src: '/images/lifestyle/pink-interior.jpg', alt: 'Model wearing Tomis Half-Collar Shirt in Dusty Pink in minimalist interior', type: 'lifestyle' },
        ],
      },
    ],
    relatedProductIds: ['tomis-half-collar-lavender', 'tomis-half-collar-burgundy', 'tomis-half-collar-black'],
    completeTheLookIds: ['tomis-half-collar-stone'],
    tags: ['half-collar', 'pink', 'bold', 'unexpected', 'best-seller'],
    rating: 4.9,
    reviewCount: 87,
    seoTitle: 'Tomis Half-Collar Shirt — Dusty Pink | ₦28,000',
    seoDescription: 'The signature Tomis half-collar shirt in Dusty Pink. The unexpected choice.',
    seoKeywords: ['tomis', 'half-collar', 'shirt', 'dusty pink', 'smart casual'],
  },
  {
    id: 'tomis-half-collar-brown',
    name: 'Half-Collar Shirt',
    slug: 'half-collar-shirt-brown',
    description: 'The signature Tomis half-collar shirt in Espresso Brown. Warmth meets sophistication.',
    shortDescription: 'Signature half-collar in rich espresso brown. Deep, architectural warmth for day or evening.',
    longDescription: 'Rich roasted espresso meets ivory buttons in a combination that feels like Lagos golden hour. Our Brown half-collar anchors neutral tailoring with depth and quiet luxury.',
    category: 'Half-Collar Shirts',
    collection: 'Earth Tones',
    material: '100% Premium Combed Cotton',
    fabricWeight: '140 GSM',
    countryOfManufacture: 'Lagos, Nigeria',
    sizes: defaultSizes,
    fitDescription: 'Relaxed tailored fit. True to size.',
    careInstructions: defaultCareInstructions,
    shippingInfo: 'Lagos delivery 1–2 working days. Nationwide 2–5 working days.',
    returnPolicy: 'Free returns and size exchanges within 14 days of delivery.',
    variants: [
      {
        id: 'var-bc-001',
        color: 'Brown',
        colorCode: '#5C4033',
        colorSlug: 'brown',
        sku: 'TOM-HC-BRN-001',
        price: 28000,
        inStock: true,
        stockLevel: 28,
        images: [
          { id: 'img-brn-1', src: '/images/products/brown-front.jpg', alt: 'Tomis Half-Collar Shirt in Espresso Brown flat lay', type: 'product' },
          { id: 'img-brn-2', src: '/images/lifestyle/brown-model.jpg', alt: 'Model wearing Tomis Half-Collar Shirt in Espresso Brown at warm lounge', type: 'model' },
        ],
      },
    ],
    relatedProductIds: ['tomis-half-collar-terracotta', 'tomis-half-collar-sand', 'tomis-half-collar-stone'],
    completeTheLookIds: ['tomis-half-collar-cream'],
    tags: ['half-collar', 'brown', 'espresso', 'warmth', 'earth-tones'],
    rating: 4.9,
    reviewCount: 76,
    seoTitle: 'Tomis Half-Collar Shirt — Brown | ₦28,000',
    seoDescription: 'The signature Tomis half-collar shirt in Brown. Warmth meets sophistication.',
    seoKeywords: ['tomis', 'half-collar', 'shirt', 'brown', 'earth tones'],
  },
  {
    id: 'tomis-half-collar-terracotta',
    name: 'Half-Collar Shirt',
    slug: 'half-collar-shirt-terracotta',
    description: 'The signature Tomis half-collar shirt in Terracotta. Bold earth energy.',
    shortDescription: 'Signature half-collar in sun-baked terracotta. Inspired by warm Lagos sunsets.',
    longDescription: 'Terracotta is the colour of Lagos architecture at golden hour. Our Terracotta half-collar brings radiant, grounded energy to the Tomis silhouette — effortless with ivory linen or charcoal trousers.',
    category: 'Half-Collar Shirts',
    collection: 'Earth Tones',
    material: '100% Premium Combed Cotton',
    fabricWeight: '140 GSM',
    countryOfManufacture: 'Lagos, Nigeria',
    sizes: defaultSizes,
    fitDescription: 'Relaxed tailored fit. True to size.',
    careInstructions: defaultCareInstructions,
    shippingInfo: 'Lagos delivery 1–2 working days. Nationwide 2–5 working days.',
    returnPolicy: 'Free returns and size exchanges within 14 days of delivery.',
    variants: [
      {
        id: 'var-tc-001',
        color: 'Terracotta',
        colorCode: '#C67B5C',
        colorSlug: 'terracotta',
        sku: 'TOM-HC-TER-001',
        price: 28000,
        inStock: true,
        stockLevel: 22,
        images: [
          { id: 'img-ter-1', src: '/images/products/terracotta-front.jpg', alt: 'Tomis Half-Collar Shirt in Terracotta flat lay', type: 'product' },
          { id: 'img-ter-2', src: '/images/lifestyle/terracotta-model.jpg', alt: 'Model wearing Tomis Half-Collar Shirt in Terracotta at golden hour', type: 'model' },
        ],
      },
    ],
    relatedProductIds: ['tomis-half-collar-brown', 'tomis-half-collar-sand', 'tomis-half-collar-olive'],
    completeTheLookIds: ['tomis-half-collar-stone'],
    tags: ['half-collar', 'terracotta', 'earth-tones', 'sunset'],
    rating: 4.8,
    reviewCount: 61,
    seoTitle: 'Tomis Half-Collar Shirt — Terracotta | ₦28,000',
    seoDescription: 'The signature Tomis half-collar shirt in Terracotta. Bold earth energy.',
    seoKeywords: ['tomis', 'half-collar', 'shirt', 'terracotta', 'lagos'],
  },
  {
    id: 'tomis-half-collar-lavender',
    name: 'Half-Collar Shirt',
    slug: 'half-collar-shirt-lavender',
    description: 'The signature Tomis half-collar shirt in Lavender Stripe. Quiet luxury.',
    shortDescription: 'Signature half-collar in fine lavender stripe. Crisp woven detail for refined daytime dressing.',
    longDescription: 'Lavender speaks quietly yet commands the room. Crafted with a delicate vertical weave stripe, our Lavender half-collar brings tailored Mediterranean ease to the modern African wardrobe.',
    category: 'Half-Collar Shirts',
    collection: 'Bold',
    material: '100% Premium Combed Cotton',
    fabricWeight: '140 GSM',
    countryOfManufacture: 'Lagos, Nigeria',
    sizes: defaultSizes,
    fitDescription: 'Relaxed tailored fit. True to size.',
    careInstructions: defaultCareInstructions,
    shippingInfo: 'Lagos delivery 1–2 working days. Nationwide 2–5 working days.',
    returnPolicy: 'Free returns and size exchanges within 14 days of delivery.',
    variants: [
      {
        id: 'var-lw-001',
        color: 'Lavender',
        colorCode: '#B8A9C9',
        colorSlug: 'lavender',
        sku: 'TOM-HC-LAV-001',
        price: 28000,
        inStock: true,
        stockLevel: 26,
        images: [
          { id: 'img-lav-1', src: '/images/products/lavender-front.jpg', alt: 'Tomis Half-Collar Shirt in Lavender Stripe flat lay', type: 'product' },
          { id: 'img-lav-2', src: '/images/lifestyle/lavender-product.jpg', alt: 'Model wearing Tomis Half-Collar Shirt in Lavender Stripe by sunlit studio window', type: 'model' },
        ],
      },
    ],
    relatedProductIds: ['tomis-half-collar-pink', 'tomis-half-collar-sky', 'tomis-half-collar-cream'],
    completeTheLookIds: ['tomis-half-collar-stone'],
    tags: ['half-collar', 'lavender', 'stripe', 'bold', 'quiet-luxury'],
    rating: 4.9,
    reviewCount: 64,
    seoTitle: 'Tomis Half-Collar Shirt — Lavender | ₦28,000',
    seoDescription: 'The signature Tomis half-collar shirt in Lavender. Quiet luxury.',
    seoKeywords: ['tomis', 'half-collar', 'shirt', 'lavender', 'stripe'],
  },
  {
    id: 'tomis-half-collar-sage',
    name: 'Half-Collar Shirt',
    slug: 'half-collar-shirt-sage',
    description: 'The signature Tomis half-collar shirt in Sage. Calm confidence.',
    shortDescription: 'Signature half-collar in muted botanical sage. Airy, composed, and effortlessly cool.',
    longDescription: 'Sage green is the colour of composure. Lighter than our signature olive, the Sage half-collar brings serene, sunlit energy to weekend gatherings and smart-casual offices.',
    category: 'Half-Collar Shirts',
    collection: 'Earth Tones',
    material: '100% Premium Combed Cotton',
    fabricWeight: '140 GSM',
    countryOfManufacture: 'Lagos, Nigeria',
    sizes: defaultSizes,
    fitDescription: 'Relaxed tailored fit. True to size.',
    careInstructions: defaultCareInstructions,
    shippingInfo: 'Lagos delivery 1–2 working days. Nationwide 2–5 working days.',
    returnPolicy: 'Free returns and size exchanges within 14 days of delivery.',
    variants: [
      {
        id: 'var-sc-001',
        color: 'Sage',
        colorCode: '#9CAF88',
        colorSlug: 'sage',
        sku: 'TOM-HC-SAG-001',
        price: 28000,
        inStock: true,
        stockLevel: 20,
        images: [
          { id: 'img-sag-1', src: '/images/products/sage-front.jpg', alt: 'Tomis Half-Collar Shirt in Sage flat lay', type: 'product' },
          { id: 'img-sag-2', src: '/images/lifestyle/sage-model.jpg', alt: 'Model wearing Tomis Half-Collar Shirt in Sage in botanical courtyard', type: 'model' },
        ],
      },
    ],
    relatedProductIds: ['tomis-half-collar-olive', 'tomis-half-collar-stone', 'tomis-half-collar-cream'],
    completeTheLookIds: ['tomis-half-collar-stone'],
    tags: ['half-collar', 'sage', 'earth-tones', 'calm', 'natural'],
    rating: 4.8,
    reviewCount: 53,
    seoTitle: 'Tomis Half-Collar Shirt — Sage | ₦28,000',
    seoDescription: 'The signature Tomis half-collar shirt in Sage. Calm confidence.',
    seoKeywords: ['tomis', 'half-collar', 'shirt', 'sage', 'green'],
  },
  {
    id: 'tomis-half-collar-stone',
    name: 'Half-Collar Shirt',
    slug: 'half-collar-shirt-stone',
    description: 'The signature Tomis half-collar shirt in Stone. Timeless neutrality.',
    shortDescription: 'Signature half-collar in architectural stone taupe. The ultimate wardrobe anchor.',
    longDescription: 'Stone is the ultimate architectural neutral. Balanced between warm taupe and cool grey, our Stone half-collar pairs with every trouser in your closet without a second thought.',
    category: 'Half-Collar Shirts',
    collection: 'Essentials',
    material: '100% Premium Combed Cotton',
    fabricWeight: '140 GSM',
    countryOfManufacture: 'Lagos, Nigeria',
    sizes: defaultSizes,
    fitDescription: 'Relaxed tailored fit. True to size.',
    careInstructions: defaultCareInstructions,
    shippingInfo: 'Lagos delivery 1–2 working days. Nationwide 2–5 working days.',
    returnPolicy: 'Free returns and size exchanges within 14 days of delivery.',
    variants: [
      {
        id: 'var-stc-001',
        color: 'Stone',
        colorCode: '#C4B8A8',
        colorSlug: 'stone',
        sku: 'TOM-HC-STN-001',
        price: 28000,
        inStock: true,
        stockLevel: 32,
        images: [
          { id: 'img-stn-1', src: '/images/products/stone-front.jpg', alt: 'Tomis Half-Collar Shirt in Stone flat lay', type: 'product' },
          { id: 'img-stn-2', src: '/images/lifestyle/stone-model.jpg', alt: 'Model wearing Tomis Half-Collar Shirt in Stone in travertine lobby', type: 'model' },
        ],
      },
    ],
    relatedProductIds: ['tomis-half-collar-cream', 'tomis-half-collar-sand', 'tomis-half-collar-black'],
    completeTheLookIds: ['tomis-half-collar-navy'],
    tags: ['half-collar', 'stone', 'essentials', 'timeless', 'neutral'],
    rating: 4.9,
    reviewCount: 81,
    seoTitle: 'Tomis Half-Collar Shirt — Stone | ₦28,000',
    seoDescription: 'The signature Tomis half-collar shirt in Stone. Timeless neutrality.',
    seoKeywords: ['tomis', 'half-collar', 'shirt', 'stone', 'neutral'],
  },
  {
    id: 'tomis-half-collar-cream',
    name: 'Half-Collar Shirt',
    slug: 'half-collar-shirt-cream',
    description: 'The signature Tomis half-collar shirt in Cream. Clean, bright, and endlessly versatile.',
    shortDescription: 'Signature half-collar in warm ivory cream. Luminous tailoring for sunlit days.',
    longDescription: 'Softer than stark white yet just as sharp. Our Cream half-collar brings architectural clarity to office meetings, waterfront dinners, and gallery weekends.',
    category: 'Half-Collar Shirts',
    collection: 'Essentials',
    material: '100% Premium Combed Cotton',
    fabricWeight: '140 GSM',
    countryOfManufacture: 'Lagos, Nigeria',
    sizes: defaultSizes,
    fitDescription: 'Relaxed tailored fit. True to size.',
    careInstructions: defaultCareInstructions,
    shippingInfo: 'Lagos delivery 1–2 working days. Nationwide 2–5 working days.',
    returnPolicy: 'Free returns and size exchanges within 14 days of delivery.',
    variants: [
      {
        id: 'var-cn-001',
        color: 'Cream',
        colorCode: '#F3ECE1',
        colorSlug: 'cream',
        sku: 'TOM-HC-CRM-001',
        price: 28000,
        inStock: true,
        stockLevel: 18,
        images: [
          { id: 'img-crm-1', src: '/images/products/cream-front.jpg', alt: 'Tomis Half-Collar Shirt in Cream flat lay', type: 'product' },
          { id: 'img-crm-2', src: '/images/lifestyle/white-architecture.jpg', alt: 'Model wearing Tomis Half-Collar Shirt in Cream against Lagos architecture', type: 'model' },
          { id: 'img-crm-3', src: '/images/lifestyle/white-executive.jpg', alt: 'Model wearing Tomis Half-Collar Shirt in Cream in executive office', type: 'lifestyle' },
        ],
      },
    ],
    relatedProductIds: ['tomis-half-collar-black', 'tomis-half-collar-navy', 'tomis-half-collar-stone'],
    completeTheLookIds: ['tomis-half-collar-brown'],
    tags: ['half-collar', 'cream', 'white', 'essentials', 'best-seller'],
    rating: 4.9,
    reviewCount: 109,
    seoTitle: 'Tomis Half-Collar Shirt — Cream | ₦28,000',
    seoDescription: 'The signature Tomis half-collar shirt in Cream. Clean, bright, and endlessly versatile.',
    seoKeywords: ['tomis', 'half-collar', 'shirt', 'cream', 'ivory'],
  },
  {
    id: 'tomis-half-collar-sand',
    name: 'Half-Collar Shirt',
    slug: 'half-collar-shirt-sand',
    description: 'The signature Tomis half-collar shirt in Sand. Coastal ease.',
    shortDescription: 'Signature half-collar in warm coastal sand. Built for effortless weekend elegance.',
    longDescription: 'Sand captures the warmth of Victoria Island mornings. Breathable 140 GSM cotton in a golden-tan weave that looks crisp straight from the suitcase.',
    category: 'Half-Collar Shirts',
    collection: 'Earth Tones',
    material: '100% Premium Combed Cotton',
    fabricWeight: '140 GSM',
    countryOfManufacture: 'Lagos, Nigeria',
    sizes: defaultSizes,
    fitDescription: 'Relaxed tailored fit. True to size.',
    careInstructions: defaultCareInstructions,
    shippingInfo: 'Lagos delivery 1–2 working days. Nationwide 2–5 working days.',
    returnPolicy: 'Free returns and size exchanges within 14 days of delivery.',
    variants: [
      {
        id: 'var-sw-001',
        color: 'Sand',
        colorCode: '#D2B48C',
        colorSlug: 'sand',
        sku: 'TOM-HC-SND-001',
        price: 28000,
        inStock: true,
        stockLevel: 25,
        images: [
          { id: 'img-snd-1', src: '/images/products/sand-front.jpg', alt: 'Tomis Half-Collar Shirt in Sand flat lay', type: 'product' },
          { id: 'img-snd-2', src: '/images/lifestyle/tan-waterfront.jpg', alt: 'Model wearing Tomis Half-Collar Shirt in Sand along Lagos waterfront', type: 'model' },
        ],
      },
    ],
    relatedProductIds: ['tomis-half-collar-stone', 'tomis-half-collar-terracotta', 'tomis-half-collar-brown'],
    completeTheLookIds: ['tomis-half-collar-navy'],
    tags: ['half-collar', 'sand', 'earth-tones', 'coastal', 'relaxed'],
    rating: 4.8,
    reviewCount: 68,
    seoTitle: 'Tomis Half-Collar Shirt — Sand | ₦28,000',
    seoDescription: 'The signature Tomis half-collar shirt in Sand. Coastal ease.',
    seoKeywords: ['tomis', 'half-collar', 'shirt', 'sand', 'tan'],
  },
  {
    id: 'tomis-half-collar-burgundy',
    name: 'Half-Collar Shirt',
    slug: 'half-collar-shirt-burgundy',
    description: 'The signature Tomis half-collar shirt in Burgundy. Evening elegance.',
    shortDescription: 'Signature half-collar in deep wine burgundy. Rich sophistication for after-hours.',
    longDescription: 'Burgundy is the colour of Lagos evenings. Deep wine tones paired with crisp mother-of-pearl buttons deliver unmistakable presence at dinners, openings, and celebrations.',
    category: 'Half-Collar Shirts',
    collection: 'Bold',
    material: '100% Premium Combed Cotton',
    fabricWeight: '140 GSM',
    countryOfManufacture: 'Lagos, Nigeria',
    sizes: defaultSizes,
    fitDescription: 'Relaxed tailored fit. True to size.',
    careInstructions: defaultCareInstructions,
    shippingInfo: 'Lagos delivery 1–2 working days. Nationwide 2–5 working days.',
    returnPolicy: 'Free returns and size exchanges within 14 days of delivery.',
    variants: [
      {
        id: 'var-burg-001',
        color: 'Burgundy',
        colorCode: '#642C35',
        colorSlug: 'burgundy',
        sku: 'TOM-HC-BRG-001',
        price: 28000,
        inStock: true,
        stockLevel: 19,
        images: [
          { id: 'img-brg-1', src: '/images/products/burgundy-front.jpg', alt: 'Tomis Half-Collar Shirt in Burgundy flat lay', type: 'product' },
          { id: 'img-brg-2', src: '/images/lifestyle/burgundy-model.jpg', alt: 'Model wearing Tomis Half-Collar Shirt in Burgundy on evening Lagos terrace', type: 'model' },
        ],
      },
    ],
    relatedProductIds: ['tomis-half-collar-black', 'tomis-half-collar-brown', 'tomis-half-collar-pink'],
    completeTheLookIds: ['tomis-half-collar-stone'],
    tags: ['half-collar', 'burgundy', 'bold', 'evening', 'elegant'],
    rating: 4.9,
    reviewCount: 73,
    seoTitle: 'Tomis Half-Collar Shirt — Burgundy | ₦28,000',
    seoDescription: 'The signature Tomis half-collar shirt in Burgundy. Evening elegance.',
    seoKeywords: ['tomis', 'half-collar', 'shirt', 'burgundy', 'evening'],
  },
  {
    id: 'tomis-half-collar-sky',
    name: 'Half-Collar Shirt',
    slug: 'half-collar-shirt-sky',
    description: 'The signature Tomis half-collar shirt in Sky Blue. Fresh perspective.',
    shortDescription: 'Signature half-collar in crisp sky blue. Effortlessly sharp under bright daylight.',
    longDescription: 'Sky blue brings clear, optimistic energy to the Tomis silhouette. Lightweight 140 GSM cotton keeps you cool from morning flights to afternoon client presentations.',
    category: 'Half-Collar Shirts',
    collection: 'Bold',
    material: '100% Premium Combed Cotton',
    fabricWeight: '140 GSM',
    countryOfManufacture: 'Lagos, Nigeria',
    sizes: defaultSizes,
    fitDescription: 'Relaxed tailored fit. True to size.',
    careInstructions: defaultCareInstructions,
    shippingInfo: 'Lagos delivery 1–2 working days. Nationwide 2–5 working days.',
    returnPolicy: 'Free returns and size exchanges within 14 days of delivery.',
    variants: [
      {
        id: 'var-sky-001',
        color: 'Sky Blue',
        colorCode: '#87CEEB',
        colorSlug: 'sky',
        sku: 'TOM-HC-SKY-001',
        price: 28000,
        inStock: true,
        stockLevel: 27,
        images: [
          { id: 'img-sky-1', src: '/images/products/sky-front.jpg', alt: 'Tomis Half-Collar Shirt in Sky Blue flat lay', type: 'product' },
          { id: 'img-sky-2', src: '/images/lifestyle/sky-model.jpg', alt: 'Model wearing Tomis Half-Collar Shirt in Sky Blue in architectural gallery', type: 'model' },
        ],
      },
    ],
    relatedProductIds: ['tomis-half-collar-navy', 'tomis-half-collar-cream', 'tomis-half-collar-lavender'],
    completeTheLookIds: ['tomis-half-collar-stone'],
    tags: ['half-collar', 'sky', 'bold', 'fresh', 'optimistic'],
    rating: 4.8,
    reviewCount: 59,
    seoTitle: 'Tomis Half-Collar Shirt — Sky Blue | ₦28,000',
    seoDescription: 'The signature Tomis half-collar shirt in Sky Blue. Fresh perspective.',
    seoKeywords: ['tomis', 'half-collar', 'shirt', 'sky blue', 'smart casual'],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find(p => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter(p => p.category === category);
}

export function getProductsByCollection(collection: string): Product[] {
  return products.filter(p => p.collection === collection);
}

export function getRelatedProducts(productId: string): Product[] {
  const product = getProductById(productId);
  if (!product) return [];
  return product.relatedProductIds.map(id => getProductById(id)).filter(Boolean) as Product[];
}

export function formatPrice(price: number): string {
  return `₦${price.toLocaleString('en-NG')}`;
}

let cachedColors: Array<{ name: string; code: string; slug: string }> | null = null;
export function getUniqueColors(): Array<{ name: string; code: string; slug: string }> {
  if (cachedColors) return cachedColors;
  const colorMap = new Map<string, { name: string; code: string; slug: string }>();
  products.forEach(p => {
    p.variants.forEach(v => {
      if (!colorMap.has(v.colorSlug)) {
        colorMap.set(v.colorSlug, { name: v.color, code: v.colorCode, slug: v.colorSlug });
      }
    });
  });
  cachedColors = Array.from(colorMap.values());
  return cachedColors;
}
