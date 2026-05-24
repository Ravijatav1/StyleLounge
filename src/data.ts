import { Service, Testimonial, TeamMember, BeforeAfterPair, AcademyCourse, GalleryItem } from './types';

export const SERVICES: Service[] = [
  // --- HAIR SERVICES ---
  {
    id: 'h1',
    name: 'Couture Haircut & Stylist consult',
    category: 'hair',
    description: 'Precision cut customized to your face structure, including hair washing, luxurious scalp massage, & high-fashion blow-dry.',
    price: '₹500 - ₹1,800',
    benefits: ['Personalized consultation', 'Premium hair washing', 'Luxury blow-dry finish']
  },
  {
    id: 'h2',
    name: 'Global Hair Color & Balayage',
    category: 'hair',
    description: 'Bespoke hand-painted balayage, ombre, or seamless global colors using luxury Parisian organic pigments.',
    price: '₹2,500 - ₹8,500',
    benefits: ['Deep shine formula', 'Zero damage ammonia-free colors', 'Stylist custom blending']
  },
  {
    id: 'h3',
    name: 'Keratin & Silk Protein Treatment',
    category: 'hair',
    description: 'Premium reconstructing treatment that infuses natural hair bonds with liquid keratin for ultra-sleek, frizz-free movement.',
    price: '₹3,500 - ₹9,000',
    benefits: ['Lasts up to 4-5 months', 'Silk texture definition', 'Heat protection coating']
  },
  {
    id: 'h4',
    name: 'Luxury Spa & Deep Conditioning Oils',
    category: 'hair',
    description: 'Revitalizing steam ritual and nourishing botanical mask application to restore moisture and split end integrity.',
    price: '₹1,200 - ₹2,800',
    benefits: ['Restores moisture balance', 'Stress-relieving head rub', 'Repairs cuticle damage']
  },
  {
    id: 'h5',
    name: 'Scalp & Intense Dandruff Control Therapy',
    category: 'hair',
    description: 'Advanced clinical therapy focusing on scalp health, eliminating flakes, adjusting pH levels, and reinforcing hair roots.',
    price: '₹1,500 - ₹3,500',
    benefits: ['Clears micro-impurities', 'Soothes scalp irritation', 'Promotes micro-circulation']
  },

  // --- SKIN SERVICES ---
  {
    id: 's1',
    name: 'Brightening Luxury Glow Facial',
    category: 'skin',
    description: 'Exquisite multi-step ritual featuring pure gold botanical extracts, deep vitamin C serum infusion, and a calming cold stone contour.',
    price: '₹1,800 - ₹4,500',
    benefits: ['Immediate radiant finish', 'Improves skin elastic index', 'Deep cellular hydration']
  },
  {
    id: 's2',
    name: 'Advanced Anti-Aging Collagen Reset',
    category: 'skin',
    description: 'Focused skin firming treatment with collagen peptides, marine extracts, and a lifting micro-current device massage.',
    price: '₹2,800 - ₹6,000',
    benefits: ['Diminishes fine lines', 'Tones sagging skin contours', 'Replenishes trace moisture']
  },
  {
    id: 's3',
    name: 'Deep Cleansing & Charcoal De-Tan',
    category: 'skin',
    description: 'Removes deep-set tan, environmental pollutants, blackheads, and dead skin cells using cooling tea-tree infused formulations.',
    price: '₹800 - ₹1,800',
    benefits: ['Unclogs congested pores', 'Instantly corrects skin tone', 'Great for post-sun recovery']
  },
  {
    id: 's4',
    name: 'Precision Threading & Silk-Wax Care',
    category: 'skin',
    description: 'Gentle hair removal for face and body using hypoallergenic organic honey-wax and skin-soothing rose water afterward.',
    price: '₹100 - ₹1,500',
    benefits: ['Minimizes skin bumps', 'Longer lasting hair-free stages', 'Suitable for sensitive skin']
  },

  // --- MAKEUP SERVICES ---
  {
    id: 'm1',
    name: 'Signature Royal Bridal Makeup',
    category: 'makeup',
    description: 'Luxe bridal transformation including pre-wedding consultation, high-definition airbrush makeup, saree/lehenga draping, & premium lashes.',
    price: '₹12,000 - ₹25,000',
    benefits: ['Photogenic 24-hour resistance', 'Airbrush flawless blending', 'Dupatta setting & jewelry styling']
  },
  {
    id: 'm2',
    name: 'High-Fashion Party & Editorial Makeup',
    category: 'makeup',
    description: 'Curated high-glamour or sophisticated matte makeup for cocktail parties, social galas, and magazine shoots.',
    price: '₹3,500 - ₹8,000',
    benefits: ['Custom contour highlights', 'Luxury brand eyeshadows', 'Includes lash fitting']
  },
  {
    id: 'm3',
    name: 'Engagement & Pre-Wedding Glamour',
    category: 'makeup',
    description: 'Elegant, luminous makeup designed to look soft under daylight and dazzling during evening professional pre-wedding videography.',
    price: '₹6,000 - ₹12,000',
    benefits: ['Dewy, skin-like complexion', 'HD-Ready under cameras', 'Complements pastel outfits']
  },

  // --- NAILS SERVICES ---
  {
    id: 'n1',
    name: 'Luxury Spa Pedicure & Manicure',
    category: 'nails',
    description: 'Hydrating milk-and-honey soak, salt scrub exfoliation, dead skin removal, massage with warm essential oils, and elegant styling.',
    price: '₹800 - ₹2,000',
    benefits: ['Softens calloused skin', 'Relieves tension in hands/feet', 'Improves nail strength']
  },
  {
    id: 'n2',
    name: 'Couture Nail Extensions & Acrylics',
    category: 'nails',
    description: 'Sculpted gel or acrylic nail tip application with custom shaping (almond, stiletto, coffin) using chip-resistant premium bonds.',
    price: '₹1,500 - ₹3,500',
    benefits: ['Instantly flawless length', 'Durable up to 4 weeks', 'Subtle, natural nail-bed flow']
  },
  {
    id: 'n3',
    name: 'Bespoke hand-drawn Nail Art',
    category: 'nails',
    description: 'Stunning accent nails with 3D elements, metallic gold foils, chrome finishes, or hand-painted aesthetic illustrations.',
    price: '₹500 - ₹1,500',
    benefits: ['Unique personalized designs', 'Incredible light-reflective chrome', 'Sealed with bulletproof UV topcoat']
  },

  // --- HAIR EXTENSIONS ---
  {
    id: 'e1',
    name: 'Seamless Luxury Clip-in Extensions',
    category: 'extensions',
    description: '100% Remy Human Hair extensions for instant volume, bounce, and length. Perfect for brides and special events.',
    price: '₹4,000 - ₹15,000',
    benefits: ['Instant attachment', 'Dye, wash, and style like real hair', 'No damage to native roots']
  },
  {
    id: 'e2',
    name: 'Tape-in & Keratin Bond Micro-Ring Extensions',
    category: 'extensions',
    description: 'Professional semi-permanent hair styling option where extensions are carefully bonded close to your scalp line for invisible volume.',
    price: '₹8,000 - ₹25,000',
    benefits: ['Incredibly flat and lightweight', 'Seamless sleeping comfort', 'Lasts up to 3 months before service']
  },

  // --- HAIR REPLACEMENT ---
  {
    id: 'r1',
    name: 'Non-Surgical Hair Replacement (Men)',
    category: 'replacement',
    description: 'Highly natural Swiss lace or ultra-thin skin-base hair patch, customized to match your original density, color, and hair swirl pattern.',
    price: '₹9,000 - ₹22,000',
    benefits: ['100% pain-free & immediate', 'Allows swimming, gymming & shower', 'Perfect hairline integration']
  },
  {
    id: 'r2',
    name: 'Women’s Silk Top Toppers',
    category: 'replacement',
    description: 'Intelligent parting toppers constructed using premium hair strands to hide crown thinning gracefully and boost volume.',
    price: '₹12,000 - ₹28,000',
    benefits: ['Invisible simulated scalp skin', 'Breathable net design', 'Lightweight secure clips']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Pooja Deshmukh',
    location: 'Arera Colony, Bhopal',
    rating: 5,
    quote: 'Style Lounge did my bridal makeup and it was absolutely magnificent! The airbrush blend stayed immaculate throughout the entire day of humid rituals. I felt like a Vogue model on my special day. Professional standards in Chunabhatti!',
    serviceTaken: 'Signature Royal Bridal Makeup'
  },
  {
    id: 't2',
    name: 'Amrita Shrivastav',
    location: 'Chunabhatti, Bhopal',
    rating: 5,
    quote: 'I had been facing serious thinning on the crown. The experts here recommended a silk topper. It changed my confidence completely. Outstanding work on matches, textures, and cutting to blend with my original hair!',
    serviceTaken: 'Women’s Silk Top Toppers'
  },
  {
    id: 't3',
    name: 'Vikram Singh',
    location: 'Gulmohar, Bhopal',
    rating: 5,
    quote: 'Being a luxury unisex salon, they really know how to take care of men. Had a hair replacement patch and custom fades done by their top stylist. It feels so natural, nobody in my office could guess it was a patch. Excellent hygiene.',
    serviceTaken: 'Non-Surgical Hair Replacement'
  },
  {
    id: 't4',
    name: 'Nisha Mehra',
    location: 'Kolar Road, Bhopal',
    rating: 5,
    quote: 'The team knows fingernails inside out. The chrome gel extensions they styled are gorgeous and lasted without a scratch for five whole weeks during a series of cousin weddings! Very elegant champagne ambiance too.',
    serviceTaken: 'Couture Nail Extensions & Nail Art'
  },
  {
    id: 't5',
    name: 'Rohan Sharma',
    location: '10 Number Market, Bhopal',
    rating: 5,
    quote: 'The balayage and global tint is top-tier. I usually travelled to elite studios in Mumbai for hair coloring, but Style Lounge delivers the exact same luxury and precision right here in Bhopal. Hands down, the best beauty destination.',
    serviceTaken: 'Global Hair Color & Balayage'
  }
];

export const TEAM: TeamMember[] = [
  {
    id: 'tm1',
    name: 'Siddharth Sen',
    role: 'Artistic Director & Hair Master',
    specialization: 'High-Fashion Cuts, Balayage, Non-surgical Hair Replacement',
    experience: '12+ Years with International Academies',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'tm2',
    name: 'Aishwarya Roy',
    role: 'Head Bridal Makeup Artist',
    specialization: 'Royal Bridal HD Makeup, Airbrush, Editorial Fashion looks',
    experience: '8+ Years (Trained at London & Paris Fashion Academies)',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'tm3',
    name: 'Kabir Malhotra',
    role: 'Clinical Skin Expert',
    specialization: 'Advanced Collagen Facials, Laser Glow Peels, De-tan therapy',
    experience: '7+ Years (Licensed Cosmetologist)',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400'
  },
  {
    id: 'tm4',
    name: 'Divya Chawla',
    role: 'Nail Art Specialist',
    specialization: '3D Gel Sculptures, Acrylic Extensions, Luxury Chrome Styling',
    experience: '5+ Years of Couture Nail Styling',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400'
  }
];

export const BEFORE_AFTER_PAIRS: BeforeAfterPair[] = [
  {
    id: 'ba1',
    category: 'Hair Replacement',
    title: 'Non-Surgical Hair Patch matching original density',
    beforeImage: 'https://images.unsplash.com/photo-1550614000-4895a10e1bfd?auto=format&fit=crop&q=80&w=600', // Thinning scalp view
    afterImage: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600' // Young handsome look
  },
  {
    id: 'ba2',
    category: 'Bridal Transformation',
    title: 'Signature HD makeup and traditional dupatta contouring',
    beforeImage: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&q=80&w=600', // Natural skin portrait
    afterImage: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=600' // Bridal makeup close-up
  },
  {
    id: 'ba3',
    category: 'Balayage Color',
    title: 'From uneven dull hair tones to seamless Luxury Caramel Ombre',
    beforeImage: 'https://images.unsplash.com/photo-1481824429379-07aa5e5b0739?auto=format&fit=crop&q=80&w=600', // Flat dark hair
    afterImage: 'https://images.unsplash.com/photo-1620331713541-b29c219400ef?auto=format&fit=crop&q=80&w=600' // Gorgeous balayage back
  },
  {
    id: 'ba4',
    category: 'Acrylic Nail Sculpturing',
    title: 'Bespoke extension length restoration & Hand-painted gold flakes',
    beforeImage: 'https://images.unsplash.com/photo-1522337094846-8a81113522f0?auto=format&fit=crop&q=80&w=600', // Natural bare nails
    afterImage: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=600' // Glorious polished manicure
  }
];

export const ACADEMY_COURSES: AcademyCourse[] = [
  {
    id: 'ac1',
    name: 'Professional Hair Styling Course',
    duration: '3 Months (Part-time / Full-time options)',
    eligibility: 'Open to freshers & salon beginners with creative mindset',
    description: 'Master structural hair cuts, hot tools styling, global chemistry coloring, scalp biology, and advanced hair spa therapy rituals.',
    curriculum: [
      'Basic to Advanced Sectioning & Angle Cut Theory',
      'Blow-dry Techniques, Beach Waves & Retro Curler setups',
      'Advanced Balayage, Highlights & Color formulation science',
      'Keratin, Botox, Protein smoothening application rules',
      'Client consultation, workspace safety & salon hygiene metrics'
    ],
    price: '₹35,000'
  },
  {
    id: 'ac2',
    name: 'Bridal & Party Makeup Masterclass',
    duration: '2 Months (Intense Daily Labs)',
    eligibility: 'Intermediates or beginners looking to build independent careers',
    description: 'Step into the lucrative world of high-fashion and traditional Indian bridal styling. Learn skin analysis, brush physics, and custom colors.',
    curriculum: [
      'Skin physics: Color identification, primers & HD liquid bases',
      'Eye focus: Smoky eye dynamics, cut crease, falsies placement',
      'Royal Traditional Indian Bridal look + Sangeet Glow makeup',
      'Airbrush machine handling, cleaning, and pressure calibrations',
      'Draping mastery: Traditional Dupattas, Banarasi Silks & Lehengas'
    ],
    price: '₹45,000'
  },
  {
    id: 'ac3',
    name: 'Couture Nail Art & Extensions Course',
    duration: '1 Month (Weekend batches available)',
    eligibility: 'Anyone seeking a fast-growing luxury side-skill',
    description: 'Learn step-by-step application of acrylics, gel extensions, overlay strengthening, infills, chrome mirroring, and professional branding.',
    curriculum: [
      'Gel extensions and clear tip shaping & filing standards',
      'Acrylic liquid-to-powder ratio calibration',
      'Dual forms, overlays & apex builder design rules',
      '3D Embossed Gel art, foil embedding, and chrome stamping',
      'Safe extensions removal procedures & nail hygiene protection'
    ],
    price: '₹18,000'
  },
  {
    id: 'ac4',
    name: 'Advanced Hair Extension & Hair Replacement specialization',
    duration: '1.5 Months (Intended for practicing barbers & stylists)',
    eligibility: 'Stylists or Hairdressers looking to double their income margins',
    description: 'Specially designed by Siddharth Sen. Learn attachment techniques, clip matching, double sided tapes, liquid skin adhesives, styling client patches, and monthly maintenance service.',
    curriculum: [
      'Anatomy of thinning hair: Choosing silk toppers vs patches',
      'Cold-ring, Micro-bead, and Tape-in extension alignment',
      'Custom base template tracing for non-surgical hair replacement',
      'Skin safe acrylic glues and surgical bonds treatment',
      'How to haircut and blend synthetic/artificial wigs to match natural profiles'
    ],
    price: '₹25,000'
  },
  {
    id: 'ac5',
    name: 'Complete Beauty Elite Diploma',
    duration: '6 Months (Comprehensive Career Accelerator)',
    eligibility: 'Fresh graduates desiring full salon manager & stylist roles',
    description: 'Our flagship program encompassing Hair, Skin, Makeup, and Nails, along with a dedicated 1-month on-field internship at Style Lounge Chunabhatti.',
    curriculum: [
      'Full hair designing, styling & coloring curcumferential syllabus',
      'Complete skincare, organic facials, de-tanning and massage therapies',
      'Comprehensive Bridal HD Makeup & pre-bridal preparations',
      'Full scope Nail extension masterclass',
      'Salon business finances, marketing, staff management, and client retention'
    ],
    price: '₹85,000'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    category: 'hair',
    imageUrl: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=500',
    title: 'Luxury Hair Shaping',
    subtitle: 'Classic Layer Cut with Amber Highlights'
  },
  {
    id: 'g2',
    category: 'makeup',
    imageUrl: 'https://images.unsplash.com/photo-1527524808410-f45cb812eb0a?auto=format&fit=crop&q=80&w=500',
    title: 'Metallic Gold Eyes',
    subtitle: 'Editorial Makeup for High-Fashion Editorial'
  },
  {
    id: 'g3',
    category: 'nails',
    imageUrl: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=500',
    title: 'Couture Red Gel',
    subtitle: 'Durable Gloss Acrylic Extensions'
  },
  {
    id: 'g4',
    category: 'makeup',
    imageUrl: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&q=80&w=500',
    title: 'Royal Indian Bride',
    subtitle: 'Signature HD Bridal glow with custom highlights'
  },
  {
    id: 'g5',
    category: 'extensions',
    imageUrl: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&q=80&w=500',
    title: 'Remy Volume Infusion',
    subtitle: 'Seamless Tape-In Premium Extensions'
  },
  {
    id: 'g6',
    category: 'skin',
    imageUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&q=80&w=500',
    title: 'Nourishing Face Ritual',
    subtitle: 'Brightening Gold Peptides facial massage'
  },
  {
    id: 'g7',
    category: 'hair',
    imageUrl: 'https://images.unsplash.com/photo-1620331713541-b29c219400ef?auto=format&fit=crop&q=80&w=500',
    title: 'Caramel Balayage Flow',
    subtitle: 'Hand-Painted Dimension on dark locks'
  },
  {
    id: 'g8',
    category: 'nails',
    imageUrl: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&q=80&w=500',
    title: 'Champagne Glitter tips',
    subtitle: 'Hand-painted Gold Flake & UV Gel finish'
  },
  {
    id: 'g9',
    category: 'skin',
    imageUrl: 'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&q=80&w=500',
    title: 'Micro-Mist Scalp Cure',
    subtitle: 'Deep Conditioning & dandruff reset treatment'
  }
];
