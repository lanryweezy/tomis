export const colourGrid = [
  { name: 'BLACK', slug: 'black', sub: 'The Essential', bg: '#101114', image: '/images/lifestyle/black-office.jpg' },
  { name: 'NAVY', slug: 'navy', sub: 'The Classic', bg: '#0B1F5E', image: '/images/lifestyle/navy-model.jpg' },
  { name: 'OLIVE', slug: 'olive', sub: 'The Natural', bg: '#5D634B', image: '/images/lifestyle/olive-glasses.jpg' },
  { name: 'DUSTY PINK', slug: 'pink', sub: 'The Unexpected', bg: '#B98585', image: '/images/lifestyle/pink-office.jpg' },
  { name: 'BURGUNDY', slug: 'burgundy', sub: 'Evening Mood', bg: '#642C35', image: '/images/lifestyle/burgundy-model.jpg' },
];

export const marqueeItems = [
  '100% COMBED COTTON · 140 GSM',
  'SIGNATURE HALF-COLLAR',
  'FREE LAGOS DELIVERY OVER ₦50,000',
  'CRAFTED IN LAGOS, NIGERIA',
  '14-DAY FREE EXCHANGES',
  'SECURE CHECKOUT',
];

export const timeOfDay = [
  { time: '08:00', label: 'The Office', description: 'From boardroom to brainstorm.', image: '/images/lifestyle/white-executive.jpg', slug: 'half-collar-shirt-cream' },
  { time: '13:00', label: 'Midday Coffee', description: 'Relaxed poise for lunch meetings.', image: '/images/lifestyle/olive-cafe.jpg', slug: 'half-collar-shirt-olive' },
  { time: '17:30', label: 'Golden Hour', description: 'From desk to waterfront drinks.', image: '/images/lifestyle/tan-waterfront.jpg', slug: 'half-collar-shirt-sand' },
  { time: '21:00', label: 'Evening Terrace', description: 'After-hours elegance, effortless.', image: '/images/lifestyle/burgundy-model.jpg', slug: 'half-collar-shirt-burgundy' },
];

export const navItems = [
  { label: 'SHOP', href: '/shop' },
  { label: 'NEW IN', href: '/new-in' },
  { label: 'COLLECTIONS', href: '/collections' },
  { label: 'ABOUT', href: '/about' },
  { label: 'JOURNAL', href: '/journal' },
];

export const shopDropdown = [
  { label: 'All Signature Shirts', href: '/shop' },
  { label: 'Best Seller — Black', href: '/products/half-collar-shirt-black' },
  { label: 'Curated Edit', href: '/new-in' },
];

export const shopByColour = [
  { label: 'Black', href: '/shop?color=black' },
  { label: 'Navy', href: '/shop?color=navy' },
  { label: 'Olive', href: '/shop?color=olive' },
  { label: 'Dusty Pink', href: '/shop?color=pink' },
  { label: 'Burgundy', href: '/shop?color=burgundy' },
];

export const values = [
  { title: 'The Half-Collar', description: 'Our signature mandarin collar design delivers clean architectural lines and modern confidence. One silhouette, infinite versatility.' },
  { title: 'Crafted in Lagos', description: 'Every Tomis shirt is cut and finished in Lagos, Nigeria — celebrating meticulous local tailoring and African excellence.' },
  { title: '140 GSM Cotton', description: 'Breathable, pre-washed combed cotton engineered for warm climates and designed to soften gracefully with every wear.' },
  { title: 'Everyday Versatility', description: 'From boardroom to brunch, airport lounge to evening terrace. One signature shirt that works everywhere you go.' },
];

export const milestones = [
  { year: '2024', event: 'The first Tomis half-collar pattern is drafted and refined in Lagos.' },
  { year: '2024', event: 'Fit and fabric testing with 50 founders, creatives, and executives across Lagos.' },
  { year: '2025', event: 'Tomis launches its signature 13-colour Half-Collar Collection.' },
  { year: '2026', event: 'Nationwide express delivery and the reimagined Tomis digital flagship.' },
];

export interface JournalArticle {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  featuredProductSlug: string;
  body: string[];
}

export const journalArticles: JournalArticle[] = [
  {
    id: 'the-half-collar-story',
    title: 'The Half-Collar Story',
    excerpt: 'How a single refined collar architecture became the unmistakable Tomis signature.',
    date: 'January 2026',
    readTime: '4 min read',
    category: 'Brand',
    image: '/images/products/olive-front.jpg',
    featuredProductSlug: 'half-collar-shirt-olive',
    body: [
      'Most menswear forces a binary choice: the rigid formality of a full spread collar or the informality of a basic crew neck. In Lagos — where a single Tuesday can move from a Victoria Island pitch meeting to an Ikoyi gallery opening — neither extreme feels right.',
      'We spent eight months perfecting a collar band that stands cleanly without stiffness. Cut precisely at 2.8 cm with a softly curved front placket, the Tomis half-collar frames the jawline, lays neatly beneath an unstructured blazer, and breathes effortlessly in tropical heat.',
      'Rather than chasing disposable seasonal trends, we committed to perfecting one iconic silhouette across thirteen deliberate colourways — so getting dressed takes thirty seconds and feels effortless all day.',
    ],
  },
  {
    id: 'dressing-in-lagos',
    title: 'Dressing in Lagos: A Modern Style Guide',
    excerpt: 'From morning boardrooms to golden-hour waterfront dinners — navigating warm-weather elegance.',
    date: 'February 2026',
    readTime: '6 min read',
    category: 'Style',
    image: '/images/lifestyle/olive-glasses.jpg',
    featuredProductSlug: 'half-collar-shirt-navy',
    body: [
      'Great warm-weather dressing starts with silhouette and airflow, not heavy layering. Our 140 GSM combed cotton gives enough structure to hold a sharp shoulder line while staying remarkably breathable from 8am to midnight.',
      'For formal workdays, tuck the Deep Navy or Cream Half-Collar into pleated charcoal trousers with penny loafers. For creative studio afternoons, wear Olive or Terracotta untucked with relaxed off-white chinos and two rolled cuffs.',
      'When evening arrives, switch into Jet Black or Burgundy. Deep tones absorb warm ambient lighting and eliminate the need for a tie or heavy jacket.',
    ],
  },
  {
    id: 'cotton-quality',
    title: 'Why We Choose 140 GSM Combed Cotton',
    excerpt: 'Inside the weave, drape, and finishing touches behind every Tomis shirt.',
    date: 'March 2026',
    readTime: '4 min read',
    category: 'Craft',
    image: '/images/editorial/craft-tools.jpg',
    featuredProductSlug: 'half-collar-shirt-brown',
    body: [
      'Fabric weight makes or breaks a shirt. Go too light and the cloth turns sheer and loses shape by noon; go too heavy and it traps heat in West African humidity.',
      'After testing twenty-four mills and weaves, we settled on 140 GSM long-staple combed cotton. Combing removes short, brittle fibers before spinning — leaving a smooth, matte surface that resists pilling and holds rich pigment.',
      'Every seam is single-needle stitched for flat interior comfort, finished with genuine mother-of-pearl buttons that catch subtle light without shouting.',
    ],
  },
  {
    id: 'one-shirt-many-places',
    title: 'One Shirt, Many Places',
    excerpt: 'How founders, architects, and creatives style the Tomis silhouette from morning to night.',
    date: 'April 2026',
    readTime: '5 min read',
    category: 'Stories',
    image: '/images/lifestyle/white-architecture.jpg',
    featuredProductSlug: 'half-collar-shirt-cream',
    body: [
      'When we asked our earliest customers why they owned four or five Tomis shirts, the answer was rarely about fashion — it was about mental clarity.',
      'Architects wear the Stone and Cream colourways on site visits and client presentations alike. Tech founders pair Black with minimal sneakers on flight days and loafers at investor dinners.',
      'When your fit is dialed in and your palette harmonizes effortlessly, every colour works with every pair of trousers you own.',
    ],
  },
  {
    id: 'made-in-lagos',
    title: 'Crafted in Lagos',
    excerpt: 'Step inside the workshop and meet the pattern makers and tailors behind every stitch.',
    date: 'May 2026',
    readTime: '5 min read',
    category: 'Behind the Scenes',
    image: '/images/lifestyle/tan-waterfront.jpg',
    featuredProductSlug: 'half-collar-shirt-sand',
    body: [
      'Lagos has one of the richest sartorial cultures on earth. Yet modern smart-casual ready-to-wear crafted locally to international finishing standards remained surprisingly rare.',
      'Every Tomis shirt is cut in small batches in our Lagos studio, inspected collar-to-hem for stitch tension, button alignment, and drape before it enters a garment bag.',
      'Buying Tomis means investing directly in skilled Nigerian craftspeople building enduring global luxury from home.',
    ],
  },
  {
    id: 'capsule-wardrobe',
    title: 'The 5-Shirt Tomis Capsule Wardrobe',
    excerpt: 'Build a complete, zero-stress weekly rotation with five complementary colourways.',
    date: 'June 2026',
    readTime: '4 min read',
    category: 'Style',
    image: '/images/lifestyle/black-office.jpg',
    featuredProductSlug: 'half-collar-shirt-black',
    body: [
      'Start with two foundational anchors: Jet Black and Deep Navy. Together they handle every high-stakes meeting and evening reservation effortlessly.',
      'Add Cream or Stone for bright daytime sharpness, then bring warmth with Olive or Sand for relaxed midweek and weekend dressing.',
      'Finally, add one signature statement — Dusty Pink, Terracotta, or Burgundy — for days when you want effortless presence. Five shirts, zero wardrobe fatigue.',
    ],
  },
];

export const nigerianStates = [
  'Abia', 'Adamawa', 'Akwa Ibom', 'Anambra', 'Bauchi', 'Bayelsa', 'Benue', 'Borno',
  'Cross River', 'Delta', 'Ebonyi', 'Edo', 'Ekiti', 'Enugu', 'FCT - Abuja', 'Gombe',
  'Imo', 'Jigawa', 'Kaduna', 'Kano', 'Katsina', 'Kebbi', 'Kogi', 'Kwara', 'Lagos',
  'Nasarawa', 'Niger', 'Ogun', 'Ondo', 'Osun', 'Oyo', 'Plateau', 'Rivers', 'Sokoto',
  'Taraba', 'Yobe', 'Zamfara',
];
