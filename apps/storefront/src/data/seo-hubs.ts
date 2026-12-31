export interface CitySeoHub {
  slug: string;
  city: string;
  state: string;
  title: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  intro: string;
  deliveryWindow: string;
  deliveryRate: string;
  neighborhoods: string[];
  storyParagraphs: string[];
  featuredSlugs: string[];
  keywords: string[];
  faqs: { q: string; a: string }[];
}

export interface StyleSeoHub {
  slug: string;
  title: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  intro: string;
  sections: { heading: string; body: string }[];
  featuredSlugs: string[];
  keywords: string[];
  faqs: { q: string; a: string }[];
}

export const nigerianCityHubs: CitySeoHub[] = [
  {
    slug: 'lagos',
    city: 'Lagos',
    state: 'Lagos State',
    title: 'Men’s Half-Collar & Mandarin Shirts in Lagos (1-2 Day Delivery)',
    metaDescription:
      'Shop TOMIS signature 140 GSM combed cotton mandarin half-collar shirts crafted in Lagos. 13 curated colourways at ₦28,000. 1-2 day Lagos delivery, free over ₦50,000, Pay on Delivery available.',
    eyebrow: 'Lagos Flagship Delivery',
    headline: 'TAILORED IN LAGOS. BUILT FOR EVERY ROOM.',
    intro:
      'From Victoria Island morning pitches to Ikoyi gallery openings and Lekki weekend dinners, TOMIS half-collar shirts are cut in Lagos from breathable 140 GSM combed cotton engineered for coastal heat and sharp modern dressing.',
    deliveryWindow: '1-2 working days (Same-day / Next-day Express available)',
    deliveryRate: '₦1,500 Standard (FREE on orders ₦50,000+) · ₦3,000 Express',
    neighborhoods: ['Victoria Island', 'Ikoyi', 'Lekki Phase 1', 'Ikeja GRA', 'Surulere', 'Yaba', 'Gbagada', 'Maryland'],
    storyParagraphs: [
      'Lagos moves fast and the weather never slows down. Traditional stiff dress shirts trap heat by midday, while casual tees feel underdressed in a boardroom or restaurant. Every TOMIS shirt is built around a clean 2.8 cm mandarin half-collar that frames the neckline cleanly without heavy collar interlining.',
      'Because our atelier operates right in Lagos, orders across Victoria Island, Ikoyi, Lekki, Ikeja GRA, Surulere, and Yaba dispatch quickly with 1-2 working day standard delivery, optional Lagos Express courier, and Pay on Delivery alongside instant Flutterwave checkout.',
    ],
    featuredSlugs: [
      'half-collar-shirt-black',
      'half-collar-shirt-cream',
      'half-collar-shirt-olive',
      'half-collar-shirt-navy',
      'half-collar-shirt-terracotta',
      'half-collar-shirt-sky-blue',
    ],
    keywords: [
      'mens shirts lagos',
      'mandarin collar shirt lagos',
      'half collar shirt lagos',
      'lagos menswear brand',
      'buy cotton shirts in lagos',
      'smart casual shirts victoria island lekki ikoyi',
    ],
    faqs: [
      {
        q: 'How fast is TOMIS shirt delivery within Lagos?',
        a: 'Lagos Standard delivery takes 1-2 working days (₦1,500, or FREE on orders of ₦50,000 or more). Lagos Express delivers same-day or next-day for ₦3,000.',
      },
      {
        q: 'Can I pay on delivery in Lagos?',
        a: 'Yes. Lagos shoppers can pay online via Flutterwave (Card, Bank Transfer, USSD) or select Pay on Delivery at checkout.',
      },
      {
        q: 'What if I want to exchange my size in Lagos?',
        a: 'We offer free size exchanges and returns within 14 days of delivery for unworn shirts with original tags attached.',
      },
    ],
  },
  {
    slug: 'abuja',
    city: 'Abuja',
    state: 'FCT Abuja',
    title: 'Men’s Mandarin & Half-Collar Shirts in Abuja (Fast FCT Delivery)',
    metaDescription:
      'Order TOMIS breathable 140 GSM combed cotton mandarin half-collar shirts delivered across Maitama, Wuse II, Asokoro, and Gwarinpa. 13 colours, ₦28,000 each, free delivery over ₦50,000.',
    eyebrow: 'Abuja & FCT Delivery',
    headline: 'EXECUTIVE SMART CASUAL FOR ABUJA.',
    intro:
      'Designed for Abuja’s crisp diplomacy, boardrooms, and open-air evenings across Maitama, Wuse II, and Asokoro. One structured half-collar silhouette in 13 considered colours, delivered right to your door in the FCT.',
    deliveryWindow: '2-4 working days Standard · 1-3 working days Air Express',
    deliveryRate: '₦2,500 Standard (FREE on orders ₦50,000+) · ₦5,000 Express',
    neighborhoods: ['Maitama', 'Wuse II', 'Asokoro', 'Garki', 'Jabi', 'Gwarinpa', 'Utako', 'Katampe'],
    storyParagraphs: [
      'Abuja style rewards quiet authority. Clean lines, neutral and architectural tones like Navy, Black, Cream, Stone, and Olive transition effortlessly from ministry consultations and corporate meetings in Central Business District to evening dinners in Wuse II.',
      'Order any two TOMIS shirts (₦56,000) and unlock automatic free nationwide standard delivery to Abuja, or choose Nationwide Express air courier for 1-3 working day arrival.',
    ],
    featuredSlugs: [
      'half-collar-shirt-navy',
      'half-collar-shirt-black',
      'half-collar-shirt-cream',
      'half-collar-shirt-stone',
      'half-collar-shirt-olive',
      'half-collar-shirt-burgundy',
    ],
    keywords: [
      'mens shirts abuja',
      'mandarin collar shirt abuja',
      'half collar shirt abuja',
      'buy menswear online abuja',
      'smart casual shirts wuse maitama',
      'nigerian cotton shirts abuja',
    ],
    faqs: [
      {
        q: 'How long does TOMIS delivery to Abuja take?',
        a: 'Nationwide Standard delivery to Abuja takes 2-4 working days (₦2,500, or FREE when you order ₦50,000 or more). Nationwide Express air freight arrives in 1-3 working days for ₦5,000.',
      },
      {
        q: 'Which TOMIS colours are most popular for Abuja offices?',
        a: 'Navy, Black, Cream, Stone, and Sky Blue are top choices for Abuja executive smart casual, pairing cleanly with tailored trousers or under an unstructured jacket.',
      },
      {
        q: 'How do I pick the right size before ordering to Abuja?',
        a: 'TOMIS shirts fit true to size with a modern relaxed drape from S to XXL. Use our interactive cm/inch Size Guide or message our WhatsApp concierge for instant fit advice.',
      },
    ],
  },
  {
    slug: 'port-harcourt',
    city: 'Port Harcourt',
    state: 'Rivers State',
    title: 'Men’s Breathable Cotton & Half-Collar Shirts in Port Harcourt',
    metaDescription:
      'Shop TOMIS 140 GSM breathable combed cotton mandarin half-collar shirts delivered to Port Harcourt (Old GRA, New GRA, Peter Odili). 13 colours at ₦28,000, free delivery over ₦50,000.',
    eyebrow: 'Port Harcourt & Rivers Delivery',
    headline: 'BREATHABLE TAILORING FOR PORT HARCOURT.',
    intro:
      'Engineered from lightweight 140 GSM long-staple combed cotton that stays crisp in Rivers State’s coastal climate. Delivered reliably across Old GRA, New GRA, Trans-Amadi, and Peter Odili Road.',
    deliveryWindow: '2-5 working days Standard · 1-3 working days Express',
    deliveryRate: '₦2,500 Standard (FREE on orders ₦50,000+) · ₦5,000 Express',
    neighborhoods: ['New GRA', 'Old GRA', 'Peter Odili Road', 'Trans-Amadi', 'Woji', 'Rumuola', 'Ada George'],
    storyParagraphs: [
      'Humid coastal weather demands natural fibre that breathes without turning sheer or losing shape. Our 140 GSM combed cotton weave gives Port Harcourt professionals a crisp, airy drape from offshore industry offices to weekend lounges in New GRA.',
      'Every shipment to Port Harcourt includes tracked courier updates and qualifies for free standard shipping once your bag reaches ₦50,000 (two shirts or more).',
    ],
    featuredSlugs: [
      'half-collar-shirt-sky-blue',
      'half-collar-shirt-cream',
      'half-collar-shirt-sage',
      'half-collar-shirt-navy',
      'half-collar-shirt-black',
      'half-collar-shirt-sand',
    ],
    keywords: [
      'mens shirts port harcourt',
      'mandarin collar shirt port harcourt',
      'cotton shirts port harcourt',
      'menswear rivers state',
      'smart casual shirts gra port harcourt',
    ],
    faqs: [
      {
        q: 'Do you deliver TOMIS shirts to Port Harcourt?',
        a: 'Yes. We deliver to all Port Harcourt areas including New GRA, Old GRA, Trans-Amadi, Woji, and Peter Odili Road in 2-5 working days (or 1-3 days via Express).',
      },
      {
        q: 'Is 140 GSM cotton good for Port Harcourt humidity?',
        a: 'Yes. 140 GSM long-staple combed cotton is our sweet spot: light and airy enough for humid afternoons while maintaining clean collar and placket structure.',
      },
    ],
  },
  {
    slug: 'ibadan',
    city: 'Ibadan',
    state: 'Oyo State',
    title: 'Men’s Half-Collar & Mandarin Shirts in Ibadan (Fast Southwest Delivery)',
    metaDescription:
      'Shop TOMIS Lagos-crafted 140 GSM cotton half-collar shirts delivered swiftly to Ibadan (Bodija, Jericho, Ring Road, Akobo). 13 colourways at ₦28,000 each.',
    eyebrow: 'Ibadan & Oyo Delivery',
    headline: 'REFINED LAGOS TAILORING, DELIVERED TO IBADAN.',
    intro:
      'Clean mandarin half-collar shirts crafted in Lagos and dispatched swiftly along the Southwest corridor to Bodija, Jericho, Ring Road, and Akobo.',
    deliveryWindow: '2-3 working days Standard · 1-2 working days Express',
    deliveryRate: '₦2,500 Standard (FREE on orders ₦50,000+) · ₦5,000 Express',
    neighborhoods: ['Bodija', 'Jericho', 'Ring Road', 'Oluyole', 'Akobo', 'UI / Agbowo'],
    storyParagraphs: [
      'Whether dressing for university leadership, creative studios, or family celebrations in Bodija and Jericho, TOMIS delivers understated luxury without stiff traditional collars.',
      'Order two colourways (₦56,000) to unlock free standard shipping to Ibadan automatically at checkout, plus 10% off your first order with code TOMIS10.',
    ],
    featuredSlugs: [
      'half-collar-shirt-olive',
      'half-collar-shirt-brown',
      'half-collar-shirt-cream',
      'half-collar-shirt-black',
      'half-collar-shirt-navy',
      'half-collar-shirt-terracotta',
    ],
    keywords: [
      'mens shirts ibadan',
      'mandarin collar shirt ibadan',
      'nigerian menswear ibadan',
      'buy cotton shirts ibadan',
    ],
    faqs: [
      {
        q: 'How quickly do TOMIS orders reach Ibadan?',
        a: 'Orders from our Lagos studio typically reach Ibadan within 2-3 working days via standard tracked courier, and standard shipping is free on orders of ₦50,000 or more.',
      },
    ],
  },
  {
    slug: 'lekki',
    city: 'Lekki & Victoria Island',
    state: 'Lagos Island',
    title: 'Men’s Half-Collar Shirts in Lekki, Ikoyi & Victoria Island',
    metaDescription:
      'Same-day and 1-2 day delivery across Lekki Phase 1, Victoria Island, Ikoyi, and Chevron. Shop TOMIS 140 GSM cotton mandarin half-collar shirts in 13 colours at ₦28,000.',
    eyebrow: 'Lagos Island Express',
    headline: 'THE ISLAND UNIFORM. LEKKI, IKOYI & VI.',
    intro:
      'Built for Victoria Island tech offices, Ikoyi lunches, and Lekki Phase 1 evenings. Fast island courier dispatch, free delivery over ₦50,000, and Pay on Delivery.',
    deliveryWindow: 'Same-day / Next-day Express · 1-2 working days Standard',
    deliveryRate: '₦1,500 Standard (FREE on orders ₦50,000+) · ₦3,000 Express',
    neighborhoods: ['Lekki Phase 1', 'Victoria Island', 'Ikoyi', 'Oniru', 'Ikate', 'Chevron', 'Banana Island'],
    storyParagraphs: [
      'Life on Lagos Island moves seamlessly between work, dining, and social culture. Our signature half-collar silhouette eliminates collar bulk while keeping sharp architectural poise under AC or coastal sun.',
      'Select Lagos Express at checkout for rapid courier drop-off anywhere across Victoria Island, Oniru, Ikoyi, Lekki Phase 1, and Ikate.',
    ],
    featuredSlugs: [
      'half-collar-shirt-cream',
      'half-collar-shirt-olive',
      'half-collar-shirt-black',
      'half-collar-shirt-sand',
      'half-collar-shirt-dusty-pink',
      'half-collar-shirt-lavender',
    ],
    keywords: [
      'mens shirts lekki',
      'menswear victoria island',
      'ikoyi mens fashion',
      'half collar shirt lekki phase 1',
      'buy shirts online lagos island',
    ],
    faqs: [
      {
        q: 'Can I get same-day or next-day delivery in Lekki and VI?',
        a: 'Yes. Select Lagos Express (₦3,000) at checkout for rapid island dispatch across Lekki Phase 1, Victoria Island, Oniru, and Ikoyi.',
      },
    ],
  },
  {
    slug: 'enugu',
    city: 'Enugu',
    state: 'Enugu State',
    title: 'Men’s Half-Collar & Mandarin Shirts in Enugu (Nationwide Delivery)',
    metaDescription:
      'Shop TOMIS Lagos-tailored 140 GSM combed cotton mandarin half-collar shirts delivered across Independence Layout, New Haven, and GRA Enugu. 13 colours at ₦28,000.',
    eyebrow: 'Enugu & South-East Delivery',
    headline: 'CRISP MODERN TAILORING FOR ENUGU.',
    intro:
      'Lagos-crafted 140 GSM combed cotton mandarin half-collar shirts delivered directly to Independence Layout, GRA, and New Haven in Enugu.',
    deliveryWindow: '2-5 working days Standard · 1-3 working days Air Express',
    deliveryRate: '₦2,500 Standard (FREE on orders ₦50,000+) · ₦5,000 Express',
    neighborhoods: ['Independence Layout', 'GRA Enugu', 'New Haven', 'Trans-Ekulu', 'Achara Layout'],
    storyParagraphs: [
      'Enugu appreciates sharp tailoring and rich earth tones. From deep Burgundy and Terracotta to classic Black and Cream, every TOMIS shirt delivers breathable comfort and effortless presence.',
      'Checkout securely with Flutterwave (Card, Transfer, or USSD) and get free standard delivery on orders of ₦50,000 or more.',
    ],
    featuredSlugs: [
      'half-collar-shirt-burgundy',
      'half-collar-shirt-terracotta',
      'half-collar-shirt-black',
      'half-collar-shirt-cream',
      'half-collar-shirt-navy',
      'half-collar-shirt-olive',
    ],
    keywords: [
      'mens shirts enugu',
      'mandarin collar shirt enugu',
      'buy menswear online enugu',
      'nigerian shirts south east',
    ],
    faqs: [
      {
        q: 'Do you ship TOMIS shirts to Enugu?',
        a: 'Yes, we ship tracked orders across Enugu State in 2-5 working days (free on orders ₦50,000+), with 1-3 working day Express air shipping also available.',
      },
    ],
  },
  {
    slug: 'kano',
    city: 'Kano',
    state: 'Kano State',
    title: 'Breathable Cotton Half-Collar Shirts in Kano (Nationwide Delivery)',
    metaDescription:
      'Order TOMIS 100% breathable 140 GSM combed cotton mandarin half-collar shirts delivered to Kano (Nassarawa GRA, Bompai, Tarauni). 13 colourways at ₦28,000.',
    eyebrow: 'Kano & Northern Delivery',
    headline: 'AIRY 140 GSM COTTON FOR KANO.',
    intro:
      'Natural 100% combed cotton tailored with a clean band collar that stays cool in Northern Nigeria’s dry warmth. Delivered securely to Nassarawa GRA, Bompai, and across Kano.',
    deliveryWindow: '2-5 working days Standard · 1-3 working days Air Express',
    deliveryRate: '₦2,500 Standard (FREE on orders ₦50,000+) · ₦5,000 Express',
    neighborhoods: ['Nassarawa GRA', 'Bompai', 'Tarauni', 'Hotoro', 'Sabon Gari'],
    storyParagraphs: [
      'In Kano’s bright sun and warm climate, synthetic shirts quickly feel heavy. TOMIS weaves 100% long-staple combed cotton at 140 GSM so air circulates freely while keeping an immaculate structured silhouette.',
      'Pair Cream, Sand, Stone, or Sky Blue with tailored trousers for refined daytime poise, or reach for Navy and Black for evening engagements.',
    ],
    featuredSlugs: [
      'half-collar-shirt-cream',
      'half-collar-shirt-sand',
      'half-collar-shirt-stone',
      'half-collar-shirt-sky-blue',
      'half-collar-shirt-navy',
      'half-collar-shirt-black',
    ],
    keywords: [
      'mens shirts kano',
      'cotton shirts kano nigeria',
      'mandarin collar shirt kano',
      'menswear kano',
    ],
    faqs: [
      {
        q: 'How is delivery handled to Kano?',
        a: 'Orders to Kano ship via tracked nationwide courier in 2-5 working days (FREE on orders of ₦50,000+) or 1-3 working days via Nationwide Express.',
      },
    ],
  },
  {
    slug: 'ikeja',
    city: 'Ikeja & Mainland Lagos',
    state: 'Lagos Mainland',
    title: 'Men’s Half-Collar Shirts in Ikeja GRA, Maryland & Yaba',
    metaDescription:
      'Fast 1-2 day Lagos delivery and Pay on Delivery across Ikeja GRA, Maryland, Gbagada, Surulere, and Yaba. Shop TOMIS 140 GSM cotton half-collar shirts in 13 colours at ₦28,000.',
    eyebrow: 'Lagos Mainland Delivery',
    headline: 'SHARP MAINLAND DRESSING. IKEJA TO YABA.',
    intro:
      'From Ikeja GRA corporate hubs and Maryland to Yaba tech studios and Gbagada, TOMIS delivers Lagos-crafted mandarin half-collar shirts in 1-2 working days.',
    deliveryWindow: '1-2 working days Standard · Same-day / Next-day Express',
    deliveryRate: '₦1,500 Standard (FREE on orders ₦50,000+) · ₦3,000 Express',
    neighborhoods: ['Ikeja GRA', 'Allen Avenue', 'Maryland', 'Gbagada', 'Yaba', 'Surulere', 'Magodo'],
    storyParagraphs: [
      'Mainland entrepreneurs, founders, and executives need shirts that look crisp at 8am and still feel breathable at 8pm. Our 140 GSM combed cotton half-collar shirts hold their structure all day without needing a tie.',
      'Enjoy ₦1,500 Lagos Standard delivery (or FREE over ₦50,000), optional Lagos Express, and convenient Pay on Delivery.',
    ],
    featuredSlugs: [
      'half-collar-shirt-black',
      'half-collar-shirt-navy',
      'half-collar-shirt-olive',
      'half-collar-shirt-cream',
      'half-collar-shirt-sage',
      'half-collar-shirt-brown',
    ],
    keywords: [
      'mens shirts ikeja',
      'menswear ikeja gra',
      'shirts delivery yaba gbagada surulere',
      'half collar shirt lagos mainland',
    ],
    faqs: [
      {
        q: 'Is Pay on Delivery available in Ikeja, Surulere, and Gbagada?',
        a: 'Yes. All Lagos Mainland locations qualify for both Flutterwave online payment and Pay on Delivery.',
      },
    ],
  },
];

export const styleIntentHubs: StyleSeoHub[] = [
  {
    slug: 'mandarin-collar-shirts-nigeria',
    title: 'Mandarin Collar Shirts in Nigeria | TOMIS Half-Collar Collection',
    metaDescription:
      'Discover Nigeria’s signature mandarin half-collar shirt by TOMIS. 13 curated colourways crafted in Lagos from 100% 140 GSM combed cotton. ₦28,000 each with nationwide delivery.',
    eyebrow: 'Signature Category Guide',
    headline: 'MANDARIN COLLAR SHIRTS, PERFECTED IN NIGERIA.',
    intro:
      'Why settle for generic imported shirts when one Nigerian house obsessed over a single silhouette? TOMIS crafts the definitive 2.8 cm mandarin half-collar shirt in Lagos across 13 architectural colourways.',
    sections: [
      {
        heading: 'Why the Mandarin Half-Collar Wins in Nigeria',
        body: 'A traditional pointed collar requires starch, stays, or a tie to look composed, and traps warmth around the neck in tropical weather. Our 2.8 cm standing half-collar frames the jawline cleanly, slips smoothly under an unstructured blazer or kaftan vest, and looks equally sharp worn solo with tailored trousers or relaxed chinos.',
      },
      {
        heading: '140 GSM Combed Cotton Built for Real Heat',
        body: 'Many mass-market shirts use stiff polyester blends that cling in Lagos and Port Harcourt humidity. Every TOMIS shirt is cut from 100% long-staple combed cotton at 140 GSM: opaque enough for boardroom confidence, light enough to breathe effortlessly all day, and pre-washed to soften with every wear.',
      },
      {
        heading: '13 Curated Colourways at One Transparent Price',
        body: 'Whether you want core staples like Black, Cream, and Navy, warm earth tones like Olive, Terracotta, Sand, and Brown, or refined accents like Dusty Pink, Burgundy, Sage, Stone, Sky Blue, and Lavender, every colourway is ₦28,000 with free standard delivery across Nigeria on orders of ₦50,000 or more.',
      },
    ],
    featuredSlugs: [
      'half-collar-shirt-black',
      'half-collar-shirt-cream',
      'half-collar-shirt-olive',
      'half-collar-shirt-navy',
      'half-collar-shirt-terracotta',
      'half-collar-shirt-burgundy',
    ],
    keywords: [
      'mandarin collar shirt nigeria',
      'half collar shirt nigeria',
      'chinese collar shirt lagos',
      'band collar shirt nigeria',
      'best mandarin shirt brand nigeria',
    ],
    faqs: [
      {
        q: 'What is the difference between a mandarin collar and a half-collar shirt?',
        a: 'They refer to the same refined stand-up band collar without fold-over points. At TOMIS, we engineered our half-collar to an exact 2.8 cm height with a softly curved front placket so it sits cleanly open or buttoned.',
      },
      {
        q: 'How much is a TOMIS mandarin collar shirt in Nigeria?',
        a: 'Every TOMIS Signature Half-Collar Shirt is ₦28,000 across all 13 colourways and sizes S through XXL. First-time customers can also use code TOMIS10 for 10% off.',
      },
    ],
  },
  {
    slug: 'lagos-smart-casual-shirts',
    title: 'Lagos Smart Casual Shirts for Men | Boardroom to Dinner',
    metaDescription:
      'Master Lagos smart casual dressing with TOMIS 140 GSM cotton half-collar shirts. Effortless from Victoria Island meetings to Ikoyi dinners. 13 colours, ₦28,000, 1-2 day Lagos delivery.',
    eyebrow: 'Lagos Style Authority',
    headline: 'LAGOS SMART CASUAL, SIMPLIFIED.',
    intro:
      'In Lagos, one day easily spans a morning pitch in Victoria Island, an afternoon studio visit, and an evening dinner in Ikoyi. TOMIS builds the shirt that moves between every room without an outfit change.',
    sections: [
      {
        heading: 'The 3-Shirt Lagos Capsule Formula',
        body: 'Start with three high-rotation anchors: Black for evening authority and creative rooms, Cream for sun-drenched weekend lunches and crisp daylight tailoring, and Olive or Navy for weekday smart casual. With just three shirts, you can build over a dozen sharp looks across tailored trousers, linen pants, and loafers.',
      },
      {
        heading: 'Designed to Wear Tucked or Untucked',
        body: 'TOMIS hems are softly curved and proportioned to look crisp tucked into pleated trousers for formal meetings or worn untucked with sleeves neatly rolled to mid-forearm after 6pm.',
      },
    ],
    featuredSlugs: [
      'half-collar-shirt-olive',
      'half-collar-shirt-cream',
      'half-collar-shirt-black',
      'half-collar-shirt-sand',
      'half-collar-shirt-stone',
      'half-collar-shirt-navy',
    ],
    keywords: [
      'lagos smart casual shirts',
      'smart casual menswear nigeria',
      'men dinner shirts lagos',
      'modern african smart casual',
      'best shirts for men in lagos',
    ],
    faqs: [
      {
        q: 'Can I wear a TOMIS half-collar shirt to a Lagos corporate office?',
        a: 'Yes. Pair Black, Navy, Cream, or Sky Blue with tailored wool or cotton trousers and leather loafers for modern executive smart casual.',
      },
    ],
  },
  {
    slug: 'breathable-cotton-shirts-nigeria',
    title: 'Breathable 140 GSM Cotton Shirts for Nigerian Weather | TOMIS',
    metaDescription:
      'Stay cool and sharp in Nigerian heat with TOMIS 100% 140 GSM combed cotton half-collar shirts. Zero polyester sweat traps. Crafted in Lagos with nationwide delivery.',
    eyebrow: 'Fabric & Craft Guide',
    headline: '140 GSM COMBED COTTON FOR NIGERIAN HEAT.',
    intro:
      'Synthetic blends were never meant for 32°C West African afternoons. We calibrated our fabric weight to 140 GSM 100% long-staple combed cotton so your shirt breathes naturally while holding an editorial drape.',
    sections: [
      {
        heading: 'Why 140 GSM Is the Sweet Spot',
        body: 'Below 115 GSM, light cotton shirts turn sheer and crease immediately. Above 180 GSM, heavy oxford weaves trap heat in Lagos and Abuja traffic. At 140 GSM, combed cotton threads deliver airflow, crisp opacity, and quiet durability wash after wash.',
      },
      {
        heading: 'Easy Care That Lasts Years',
        body: 'Machine wash cold at 30°C with like colours, hang dry in shade, and lightly steam or press on medium heat. The natural cotton fibres actually relax and feel softer with every wear.',
      },
    ],
    featuredSlugs: [
      'half-collar-shirt-cream',
      'half-collar-shirt-sky-blue',
      'half-collar-shirt-sage',
      'half-collar-shirt-sand',
      'half-collar-shirt-stone',
      'half-collar-shirt-olive',
    ],
    keywords: [
      'breathable cotton shirts nigeria',
      '100 percent cotton mens shirts lagos',
      '140 gsm cotton shirt',
      'cool shirts for hot weather nigeria',
    ],
    faqs: [
      {
        q: 'Are TOMIS shirts 100% cotton with no polyester?',
        a: 'Yes. Every TOMIS Half-Collar Shirt is crafted from 100% 140 GSM long-staple combed cotton for maximum breathability in Nigerian weather.',
      },
    ],
  },
  {
    slug: 'mens-office-shirts-lagos',
    title: 'Modern Men’s Office & Executive Shirts in Lagos | TOMIS',
    metaDescription:
      'Upgrade your weekday rotation with TOMIS modern executive half-collar shirts. Tailored in Lagos in Navy, Black, Cream, Sky Blue, and Stone. ₦28,000 each with free delivery over ₦50,000.',
    eyebrow: 'Executive Wardrobe',
    headline: 'THE NEW NIGERIAN EXECUTIVE SHIRT.',
    intro:
      'Modern leadership in Lagos and Abuja has moved past stiff, outdated dress shirts. TOMIS delivers clean collar architecture, single-needle seams, and genuine mother-of-pearl buttons built for Monday through Friday.',
    sections: [
      {
        heading: 'Sharp Under a Blazer, Confident Solo',
        body: 'The 2.8 cm band collar sits neatly inside structured or unstructured suit jackets with zero collar collapse, and looks intentional the moment your jacket comes off.',
      },
      {
        heading: 'Build a 5-Day Work Rotation',
        body: 'Combine Black, Navy, Cream, Sky Blue, and Stone for five distinct weekday moods. Orders of ₦50,000+ ship free across Nigeria, and promo code WELCOME5000 takes ₦5,000 off orders of ₦50,000 or more.',
      },
    ],
    featuredSlugs: [
      'half-collar-shirt-navy',
      'half-collar-shirt-black',
      'half-collar-shirt-cream',
      'half-collar-shirt-sky-blue',
      'half-collar-shirt-stone',
      'half-collar-shirt-brown',
    ],
    keywords: [
      'mens office shirts lagos',
      'executive shirts nigeria',
      'corporate smart casual shirts lagos',
      'work shirts for men nigeria',
    ],
    faqs: [
      {
        q: 'Are there discounts when buying multiple office shirts?',
        a: 'Yes. Buying 2 or more shirts (₦56,000+) unlocks automatic FREE standard delivery across Nigeria, plus you can apply code TOMIS10 (10% off) or WELCOME5000 (₦5,000 off ₦50,000+) at checkout.',
      },
    ],
  },
  {
    slug: 'nigerian-menswear-brand',
    title: 'TOMIS | Modern Nigerian Menswear Brand Crafted in Lagos',
    metaDescription:
      'Meet TOMIS, the Lagos-born modern Nigerian menswear brand perfecting one signature garment: the 140 GSM combed cotton mandarin half-collar shirt in 13 timeless colourways.',
    eyebrow: 'About Nigerian Craft',
    headline: 'A MODERN NIGERIAN MENSWEAR HOUSE.',
    intro:
      'Rather than chasing fast seasonal clutter, TOMIS is building Nigeria’s most focused menswear flagship: one iconic half-collar shirt refined down to the stitch, tailored by Lagos artisans for men across Nigeria and the diaspora.',
    sections: [
      {
        heading: 'Crafted in Lagos, Built to Global Standards',
        body: 'Every TOMIS shirt is cut, stitched, and finished in Lagos, Nigeria using single-needle tailoring, calibrated collar interlining, and 140 GSM combed cotton. Supporting local craftsmanship while delivering world-class quality is at the core of our house.',
      },
      {
        heading: 'Seamless Online Shopping Across All 36 States + FCT',
        body: 'Shop directly on tomis.fit with instant Flutterwave checkout (Card, Bank Transfer, USSD), Pay on Delivery in Lagos, real-time order confirmation emails, 14-day complimentary size exchanges, and direct WhatsApp concierge support.',
      },
    ],
    featuredSlugs: [
      'half-collar-shirt-black',
      'half-collar-shirt-cream',
      'half-collar-shirt-olive',
      'half-collar-shirt-navy',
      'half-collar-shirt-burgundy',
      'half-collar-shirt-terracotta',
    ],
    keywords: [
      'best nigerian menswear brand',
      'nigerian clothing brand for men',
      'made in lagos fashion brand',
      'luxury menswear nigeria',
      'african menswear brand',
    ],
    faqs: [
      {
        q: 'Where is TOMIS made?',
        a: 'Every TOMIS half-collar shirt is designed, cut, and finished in Lagos, Nigeria.',
      },
      {
        q: 'Does TOMIS deliver across all of Nigeria?',
        a: 'Yes. We deliver to all 36 Nigerian states and the FCT, with 1-2 working days in Lagos and 2-5 working days nationwide.',
      },
    ],
  },
];

export function getCityHubBySlug(slug: string): CitySeoHub | undefined {
  return nigerianCityHubs.find(hub => hub.slug === slug);
}

export function getStyleHubBySlug(slug: string): StyleSeoHub | undefined {
  return styleIntentHubs.find(hub => hub.slug === slug);
}
