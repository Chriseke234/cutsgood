import { StyleQuizAnswers, StyleRecommendation } from '../types';

export const QUIZ_QUESTIONS = [
  {
    id: "preferredLook",
    title: "What overall aesthetic best represents your daily style?",
    subtitle: "Select the aesthetic you feel most confident wearing.",
    options: [
      { id: "classic", label: "Classic & Executive", desc: "Structured, clean side parts, polished professional presence" },
      { id: "modern-texture", label: "Modern & Textured", desc: "Textured crops, messy flow, natural movement with matte finish" },
      { id: "sharp-fade", label: "Sharp & Contemporary", desc: "Skin fades, sharp line-ups, crisp geometric contrast" },
      { id: "easy-going", label: "Low Maintenance & Natural", desc: "Effortless styling that falls into place without heavy effort" },
    ],
  },
  {
    id: "hairType",
    title: "How would you describe your natural hair texture and density?",
    subtitle: "This helps your barber choose the optimal scissor technique.",
    options: [
      { id: "straight-fine", label: "Straight & Fine / Medium", desc: "Lies flat easily, requires volume or structured hold" },
      { id: "thick-wavy", label: "Thick & Coarse / Wavy", desc: "Full body, requires weight removal and de-bulking" },
      { id: "curly-coiled", label: "Curly & Coiled", desc: "Natural coil pattern requiring moisture and curl definition" },
      { id: "thinning-receding", label: "Thinning / Mature", desc: "Benefits from cropped top textures and clean, balanced sides" },
    ],
  },
  {
    id: "stylingTime",
    title: "How many minutes do you realistically spend styling your hair each morning?",
    subtitle: "We prioritize cuts that harmonize with your real lifestyle.",
    options: [
      { id: "zero-to-two", label: "Under 2 Minutes", desc: "Towel dry, quick hand ruffle, and go" },
      { id: "three-to-five", label: "3 to 5 Minutes", desc: "A fingertip of pomade or quick spray of texture mist" },
      { id: "five-plus", label: "5 to 10+ Minutes", desc: "Blow dryer, brush styling, and precision finish" },
    ],
  },
  {
    id: "visitFrequency",
    title: "How often do you prefer to visit the barbershop?",
    subtitle: "Determines how tight your taper or fade should be set.",
    options: [
      { id: "every-2-weeks", label: "Every 1 to 2 Weeks", desc: "I enjoy keeping skin fades and necklines razor-sharp at all times" },
      { id: "every-3-4-weeks", label: "Every 3 to 4 Weeks", desc: "Standard healthy cadence for maintaining structure" },
      { id: "every-6-weeks", label: "Every 6+ Weeks", desc: "I prefer styles that grow out gracefully with soft borders" },
    ],
  },
  {
    id: "facialHair",
    title: "What is your current facial hair setup?",
    subtitle: "Allows us to recommend complementary beard architecture.",
    options: [
      { id: "clean-shaven", label: "Clean Shaven", desc: "I prefer smooth, irritation-free skin" },
      { id: "stubble", label: "Designer Stubble / Short Beard", desc: "1 to 5mm subtle shadow requiring razor definition" },
      { id: "full-beard", label: "Full / Sculpted Beard", desc: "Lush facial hair requiring length balancing and oil hydration" },
      { id: "mustache-goatee", label: "Mustache / Goatee Focus", desc: "Targeted grooming and contouring" },
    ],
  },
  {
    id: "occasion",
    title: "Are you preparing for a specific event or seeking an everyday refresh?",
    subtitle: "Helps tailor the recommendation context.",
    options: [
      { id: "everyday", label: "Everyday Signature Look", desc: "Consistent, dependable confidence for work and casual life" },
      { id: "formal-wedding", label: "Wedding / Black Tie Gala", desc: "Immaculate, photograph-ready elegance and sharp lines" },
      { id: "creative-casual", label: "Creative / Night Out", desc: "Edgy, textured, and fashionable with personality" },
    ],
  },
];

export function computeStyleRecommendation(answers: Partial<StyleQuizAnswers>): StyleRecommendation {
  const look = answers.preferredLook || "classic";
  const styling = answers.stylingTime || "three-to-five";
  const hair = answers.hairType || "straight-fine";

  // Recommendation 1: Executive Low-Drop Taper & Scissor Part
  if (look === "classic" || answers.occasion === "formal-wedding") {
    return {
      title: "The Executive Low-Drop Taper",
      headline: "Polished, distinguished, and engineered for effortless command.",
      description: "A tailored scissor-over-comb cut on top paired with a subtle low drop taper around the sideburns and neckline. It frames masculine facial structure naturally, providing versatility for formal business environments and evening occasions.",
      characteristics: [
        "Soft scissor-blended transition on sides",
        "Defined perimeter clean-up around ears and nape",
        "Pliable natural parting that stays composed all day",
        "Grows out gracefully over 4 weeks",
      ],
      recommendedServiceId: "haircut",
      recommendedServiceName: "Signature Haircut & Consultation",
      recommendedBarberId: "marcus-williams",
      recommendedBarberName: "Marcus Williams (Master Barber)",
      recommendedProductId: "matte-clay-pomade",
      recommendedProductName: "Atelier Matte Clay Pomade",
      stylingTips: [
        "Apply a dime-sized amount of Matte Clay to slightly damp hair.",
        "Use a wide-tooth comb or your fingers to establish your natural parting.",
        "Lock in with a quick 30-second low-heat blow dry for structured all-day hold.",
      ],
      suitableForFaceShapes: ["Oval", "Square", "Rectangle", "Diamond"],
      imageUrl: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80",
    };
  }

  // Recommendation 2: Modern French Crop & Textured Fringe
  if (look === "modern-texture" || styling === "zero-to-two") {
    return {
      title: "The Modern Textured French Crop",
      headline: "Effortless, contemporary texture with zero morning hassle.",
      description: "Features a blunt or micro-textured forward fringe with heavy interior point-cutting for natural separation. Paired with clean mid-tapered sides, this style accentuates hair density while taking under 60 seconds to style in the morning.",
      characteristics: [
        "Heavy texturizing cuts on crown to eliminate bulk",
        "Forward-directed natural flow with organic separation",
        "Low-maintenance morning routine",
        "Sharp temple line-up for modern contrast",
      ],
      recommendedServiceId: "haircut",
      recommendedServiceName: "Signature Haircut & Texture",
      recommendedBarberId: "james-brooks",
      recommendedBarberName: "James Brooks (Texture Specialist)",
      recommendedProductId: "sea-salt-texturizing-spray",
      recommendedProductName: "Atlantic Sea Salt Texture Spray",
      stylingTips: [
        "Mist 3 to 4 pumps of Atlantic Sea Salt Spray onto towel-damp hair.",
        "Ruffle hair forward and downward using fingertips.",
        "Allow to air dry naturally for an organic matte finish with gritty separation.",
      ],
      suitableForFaceShapes: ["Oval", "Heart", "Oblong", "Square"],
      imageUrl: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=80",
    };
  }

  // Recommendation 3: Mid Skin Fade & Sculpted Beard
  if (look === "sharp-fade" || answers.facialHair === "full-beard" || answers.facialHair === "stubble") {
    return {
      title: "The Architectural Mid Fade & Beard Blend",
      headline: "Geometric precision with seamless facial hair transition.",
      description: "A seamless mid-skin fade transitioning smoothly from razor skin at the base up to controlled length on top, paired with a sharp, symmetrical beard sculpt and hot towel cheek line detailing.",
      characteristics: [
        "Microscopic gradient transition from skin to hair",
        "Connected beard taper that narrows at the jawline angle",
        "Straight razor clean-up on upper cheeks and neckline",
        "High-contrast visual presence",
      ],
      recommendedServiceId: "vip-grooming",
      recommendedServiceName: "VIP Grooming Experience (Haircut + Beard)",
      recommendedBarberId: "daniel-carter",
      recommendedBarberName: "Daniel Carter (Beard & Fade Specialist)",
      recommendedProductId: "cedar-sage-beard-oil",
      recommendedProductName: "Botanical Cedar & Sage Beard Oil",
      stylingTips: [
        "Rub 3 drops of Cedar & Sage Beard Oil deep into your beard roots while skin is warm.",
        "Shape hair on top with a dime-sized dab of Matte Pomade.",
        "Comb beard downward using a sandalwood comb to train whisker direction.",
      ],
      suitableForFaceShapes: ["Round", "Oval", "Square", "Triangular"],
      imageUrl: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=80",
    };
  }

  // Fallback: The Timeless Modern Taper
  return {
    title: "The Atelier Timeless Taper",
    headline: "Balanced proportions built around your natural hair growth.",
    description: "A versatile classic cut featuring scissor-sculpted length on top and soft clipper tapering around the sides. Engineered to adapt seamlessly between relaxed weekends and executive workdays.",
    characteristics: [
      "Natural neckline taper that grows out softly",
      "Tailored weight removal on the crown",
      "Flexible styling options (side part or brushed back)",
      "Zero harsh clipper lines",
    ],
    recommendedServiceId: "haircut",
    recommendedServiceName: "Signature Haircut",
    recommendedBarberId: "marcus-williams",
    recommendedBarberName: "Marcus Williams",
    recommendedProductId: "matte-clay-pomade",
    recommendedProductName: "Atelier Matte Clay Pomade",
    stylingTips: [
      "Work product evenly between your palms before applying from back to front.",
      "Style with fingers for casual days or a comb for formal polish.",
    ],
    suitableForFaceShapes: ["All Face Shapes"],
    imageUrl: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80",
  };
}
