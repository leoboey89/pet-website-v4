export interface Product {
  handle: string;
  name: string;
  tagline: string;
  category: "dry" | "freeze-dried" | "treats" | "supplements";
  protein: string;
  lifeStage: string;
  texture: string;
  badges: string[];
  images: string[];
  shortDescription: string;
  story: string;
  ingredients: string;
  guaranteedAnalysis: string;
  feedingGuide: { weight: string; dailyGrams: string }[];
  benefits: { icon: string; label: string; description: string }[];
  packSizes: string[];
  keyFacts: { label: string; value: string }[];
}

export const products: Product[] = [
  {
    handle: "slow-baked-duck",
    name: "Slow-Baked Duck",
    tagline: "Free-range duck, slow-baked for 18 hours",
    category: "dry",
    protein: "Duck",
    lifeStage: "All Life Stages",
    texture: "Slow-Baked Kibble",
    badges: ["Best Seller"],
    images: [
      "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=800&q=80",
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80",
    ],
    shortDescription:
      "Our signature recipe — ethically raised duck slow-baked at low temperatures to lock in nutrients and flavour.",
    story:
      "Every batch of our Slow-Baked Duck begins with free-range ducks raised on open farms in New Zealand. We slow-bake each piece at just 90°C for 18 hours — a process that preserves the natural enzymes and amino acids that conventional high-heat kibble destroys. The result is a deeply nutritious, incredibly aromatic food that even the fussiest dogs can't resist.",
    ingredients:
      "Fresh duck (35%), dehydrated duck (20%), sweet potato, peas, duck fat, flaxseed, dried beet pulp, brewer's yeast, minerals, vitamins, rosemary extract",
    guaranteedAnalysis:
      "Crude Protein: min 28% | Crude Fat: min 16% | Crude Fibre: max 4% | Moisture: max 10%",
    feedingGuide: [
      { weight: "1-5 kg", dailyGrams: "30-80g" },
      { weight: "5-10 kg", dailyGrams: "80-140g" },
      { weight: "10-25 kg", dailyGrams: "140-280g" },
      { weight: "25-40 kg", dailyGrams: "280-400g" },
    ],
    benefits: [
      {
        icon: "heart",
        label: "Heart Health",
        description: "Rich in taurine for cardiovascular function",
      },
      {
        icon: "sparkles",
        label: "Skin & Coat",
        description: "Omega-3 & 6 for a glossy, healthy coat",
      },
      {
        icon: "shield",
        label: "Immune Support",
        description: "Antioxidant-rich ingredients for strong immunity",
      },
      {
        icon: "zap",
        label: "Sustained Energy",
        description: "Complex carbs for all-day vitality",
      },
    ],
    packSizes: ["1.5kg", "4.8kg", "14.4kg"],
    keyFacts: [
      { label: "Life Stage", value: "All Life Stages" },
      { label: "Primary Protein", value: "Free-Range Duck" },
      { label: "Texture", value: "Slow-Baked Kibble" },
      { label: "Made In", value: "New Zealand" },
    ],
  },
  {
    handle: "grass-fed-lamb",
    name: "Grass-Fed Lamb",
    tagline: "New Zealand lamb, gently air-dried",
    category: "freeze-dried",
    protein: "Lamb",
    lifeStage: "Adult",
    texture: "Air-Dried",
    badges: ["New"],
    images: [
      "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800&q=80",
      "https://images.unsplash.com/photo-1560807707-8cc77767d783?w=800&q=80",
    ],
    shortDescription:
      "100% grass-fed New Zealand lamb, air-dried to preserve raw nutrition in a convenient format.",
    story:
      "Our Grass-Fed Lamb is sourced from pasture-raised sheep in the rolling hills of Canterbury, New Zealand. Using a gentle air-drying process that takes 24 hours, we remove moisture while preserving the raw nutritional profile that dogs thrive on. No artificial preservatives needed — the process itself is the preservation.",
    ingredients:
      "Lamb (96%), New Zealand green-lipped mussel, kelp, parsley, rosemary extract",
    guaranteedAnalysis:
      "Crude Protein: min 36% | Crude Fat: min 28% | Crude Fibre: max 2% | Moisture: max 14%",
    feedingGuide: [
      { weight: "1-5 kg", dailyGrams: "20-50g" },
      { weight: "5-10 kg", dailyGrams: "50-90g" },
      { weight: "10-25 kg", dailyGrams: "90-180g" },
      { weight: "25-40 kg", dailyGrams: "180-260g" },
    ],
    benefits: [
      {
        icon: "beef",
        label: "High Protein",
        description: "96% lamb content for muscle maintenance",
      },
      {
        icon: "bone",
        label: "Joint Health",
        description: "Green-lipped mussel for mobility",
      },
      {
        icon: "leaf",
        label: "Natural",
        description: "No artificial preservatives or colours",
      },
      {
        icon: "flame",
        label: "Raw Nutrition",
        description: "Air-dried to preserve raw benefits",
      },
    ],
    packSizes: ["400g", "1kg", "4kg"],
    keyFacts: [
      { label: "Life Stage", value: "Adult" },
      { label: "Primary Protein", value: "Grass-Fed Lamb" },
      { label: "Texture", value: "Air-Dried" },
      { label: "Made In", value: "New Zealand" },
    ],
  },
  {
    handle: "wild-caught-salmon",
    name: "Wild-Caught Salmon",
    tagline: "Pacific salmon for sensitive stomachs",
    category: "dry",
    protein: "Salmon",
    lifeStage: "All Life Stages",
    texture: "Slow-Baked Kibble",
    badges: [],
    images: [
      "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?w=800&q=80",
      "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=800&q=80",
    ],
    shortDescription:
      "Wild-caught Pacific salmon — ideal for dogs with sensitivities, packed with omega-3 for radiant skin and coat.",
    story:
      "Some dogs need a gentler protein source, and wild Pacific salmon is one of nature's best. Our Salmon recipe is designed for dogs with food sensitivities — a single animal protein combined with easily digestible sweet potato and pumpkin. Rich in EPA and DHA omega-3 fatty acids, this recipe supports healthy skin, a lustrous coat, and cognitive function.",
    ingredients:
      "Fresh salmon (30%), dehydrated salmon (18%), sweet potato, pumpkin, peas, salmon oil, coconut oil, turmeric, ginger, rosemary extract",
    guaranteedAnalysis:
      "Crude Protein: min 26% | Crude Fat: min 14% | Crude Fibre: max 4.5% | Moisture: max 10%",
    feedingGuide: [
      { weight: "1-5 kg", dailyGrams: "35-85g" },
      { weight: "5-10 kg", dailyGrams: "85-150g" },
      { weight: "10-25 kg", dailyGrams: "150-290g" },
      { weight: "25-40 kg", dailyGrams: "290-420g" },
    ],
    benefits: [
      {
        icon: "sparkles",
        label: "Skin & Coat",
        description: "Omega-3 rich for a glossy, itch-free coat",
      },
      {
        icon: "brain",
        label: "Brain Health",
        description: "DHA supports cognitive function",
      },
      {
        icon: "shield",
        label: "Hypoallergenic",
        description: "Single protein for sensitive dogs",
      },
      {
        icon: "heart",
        label: "Anti-Inflammatory",
        description: "Turmeric and ginger reduce inflammation",
      },
    ],
    packSizes: ["1.5kg", "4.8kg", "14.4kg"],
    keyFacts: [
      { label: "Life Stage", value: "All Life Stages" },
      { label: "Primary Protein", value: "Wild-Caught Salmon" },
      { label: "Texture", value: "Slow-Baked Kibble" },
      { label: "Made In", value: "New Zealand" },
    ],
  },
  {
    handle: "venison-freeze-dried",
    name: "Wild Venison Bites",
    tagline: "Single-ingredient freeze-dried venison treats",
    category: "treats",
    protein: "Venison",
    lifeStage: "All Life Stages",
    texture: "Freeze-Dried",
    badges: ["Editor's Pick"],
    images: [
      "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?w=800&q=80",
      "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?w=800&q=80",
    ],
    shortDescription:
      "100% wild venison — freeze-dried into bite-sized training treats. Nothing added, nothing removed.",
    story:
      "Our Wild Venison Bites are as pure as it gets: one ingredient, one purpose. Wild New Zealand venison is freeze-dried at -40°C, locking in raw nutrients and that irresistible game flavour dogs love. Perfect as training rewards, meal toppers, or just because they deserve something special.",
    ingredients: "Wild venison (100%)",
    guaranteedAnalysis:
      "Crude Protein: min 55% | Crude Fat: min 20% | Crude Fibre: max 1% | Moisture: max 5%",
    feedingGuide: [
      { weight: "1-5 kg", dailyGrams: "5-10g" },
      { weight: "5-10 kg", dailyGrams: "10-20g" },
      { weight: "10-25 kg", dailyGrams: "20-40g" },
      { weight: "25-40 kg", dailyGrams: "40-60g" },
    ],
    benefits: [
      {
        icon: "award",
        label: "Training Reward",
        description: "Perfectly sized for positive reinforcement",
      },
      {
        icon: "leaf",
        label: "Single Ingredient",
        description: "100% venison, nothing else",
      },
      {
        icon: "flame",
        label: "Raw Nutrition",
        description: "Freeze-dried to preserve all nutrients",
      },
      {
        icon: "sparkles",
        label: "Novel Protein",
        description: "Great for dogs with common protein allergies",
      },
    ],
    packSizes: ["50g", "120g"],
    keyFacts: [
      { label: "Life Stage", value: "All Life Stages" },
      { label: "Primary Protein", value: "Wild Venison" },
      { label: "Texture", value: "Freeze-Dried Bites" },
      { label: "Made In", value: "New Zealand" },
    ],
  },
  {
    handle: "chicken-puppy-formula",
    name: "Free-Range Chicken Puppy",
    tagline: "Nutrient-dense formula for growing puppies",
    category: "dry",
    protein: "Chicken",
    lifeStage: "Puppy",
    texture: "Slow-Baked Kibble",
    badges: ["Best Seller"],
    images: [
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80",
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80",
    ],
    shortDescription:
      "Small-bite kibble packed with DHA, calcium, and probiotics for healthy puppy development from day one.",
    story:
      "The first year shapes a lifetime. Our Puppy Formula uses free-range chicken as the primary protein, combined with DHA from fish oil for brain development, optimal calcium-phosphorus ratios for strong bones, and live probiotics for a healthy digestive system. The small kibble size is designed for puppy mouths and promotes proper chewing habits.",
    ingredients:
      "Fresh chicken (32%), dehydrated chicken (18%), brown rice, oats, chicken fat, fish oil, pumpkin, blueberries, spinach, probiotics, minerals, vitamins",
    guaranteedAnalysis:
      "Crude Protein: min 30% | Crude Fat: min 18% | Crude Fibre: max 3.5% | Moisture: max 10% | Calcium: 1.2% | DHA: 0.1%",
    feedingGuide: [
      { weight: "1-3 kg", dailyGrams: "40-80g" },
      { weight: "3-5 kg", dailyGrams: "80-120g" },
      { weight: "5-10 kg", dailyGrams: "120-200g" },
      { weight: "10-20 kg", dailyGrams: "200-340g" },
    ],
    benefits: [
      {
        icon: "brain",
        label: "Brain Development",
        description: "DHA from fish oil for cognitive growth",
      },
      {
        icon: "bone",
        label: "Strong Bones",
        description: "Optimal calcium-phosphorus ratio",
      },
      {
        icon: "heart",
        label: "Digestive Health",
        description: "Live probiotics for a healthy gut",
      },
      {
        icon: "zap",
        label: "Growth Support",
        description: "Nutrient-dense for rapid development",
      },
    ],
    packSizes: ["1.5kg", "4.8kg"],
    keyFacts: [
      { label: "Life Stage", value: "Puppy (2-12 months)" },
      { label: "Primary Protein", value: "Free-Range Chicken" },
      { label: "Texture", value: "Small-Bite Slow-Baked" },
      { label: "Made In", value: "New Zealand" },
    ],
  },
  {
    handle: "gut-health-supplement",
    name: "Daily Gut Health",
    tagline: "Probiotic + prebiotic daily supplement",
    category: "supplements",
    protein: "N/A",
    lifeStage: "All Life Stages",
    texture: "Powder",
    badges: ["New"],
    images: [
      "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800&q=80",
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80",
    ],
    shortDescription:
      "A daily scoop of scientifically formulated probiotics and prebiotics for optimal digestive health.",
    story:
      "80% of your dog's immune system lives in their gut. Our Daily Gut Health supplement combines 10 billion CFU of multi-strain probiotics with prebiotic fibre from chicory root, creating the ideal environment for beneficial gut bacteria to thrive. Just one scoop daily — sprinkled on any food — supports digestion, nutrient absorption, and immune function.",
    ingredients:
      "Chicory root (prebiotic fibre), multi-strain probiotic blend (L. acidophilus, B. animalis, L. rhamnosus), pumpkin powder, ginger root, slippery elm bark",
    guaranteedAnalysis:
      "Probiotics: min 10 billion CFU/g | Crude Fibre: min 12% | Moisture: max 8%",
    feedingGuide: [
      { weight: "1-10 kg", dailyGrams: "½ scoop" },
      { weight: "10-25 kg", dailyGrams: "1 scoop" },
      { weight: "25-40 kg", dailyGrams: "1½ scoops" },
      { weight: "40+ kg", dailyGrams: "2 scoops" },
    ],
    benefits: [
      {
        icon: "heart",
        label: "Gut Health",
        description: "10 billion CFU probiotics per serving",
      },
      {
        icon: "shield",
        label: "Immune Support",
        description: "Strengthens the gut-immune connection",
      },
      {
        icon: "leaf",
        label: "Natural",
        description: "Plant-based prebiotics, no fillers",
      },
      {
        icon: "sparkles",
        label: "Easy to Use",
        description: "Just sprinkle on any food",
      },
    ],
    packSizes: ["90g (30-day)", "180g (60-day)"],
    keyFacts: [
      { label: "Life Stage", value: "All Life Stages" },
      { label: "Type", value: "Probiotic Supplement" },
      { label: "Format", value: "Powder" },
      { label: "Made In", value: "New Zealand" },
    ],
  },
];

export const categories = [
  { slug: "dry", name: "Slow-Baked Dry Food", count: 3 },
  { slug: "freeze-dried", name: "Air-Dried & Freeze-Dried", count: 1 },
  { slug: "treats", name: "Treats & Chews", count: 1 },
  { slug: "supplements", name: "Supplements", count: 1 },
];
