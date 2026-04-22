export interface JournalPost {
  slug: string;
  title: string;
  excerpt: string;
  category: "Nutrition" | "Stories" | "Behind the Brand" | "Recipes";
  author: string;
  readingTime: string;
  date: string;
  image: string;
  featured?: boolean;
  content: string;
}

export const journalPosts: JournalPost[] = [
  {
    slug: "why-slow-baking-matters",
    title: "Why Slow-Baking at 90°C Changes Everything",
    excerpt:
      "Most kibble is extruded at 150°C+ in seconds. We take 18 hours at 90°C. Here's why that difference matters for your dog's health.",
    category: "Behind the Brand",
    author: "Dr. Sarah Chen",
    readingTime: "6 min read",
    date: "2026-04-10",
    image:
      "https://images.unsplash.com/photo-1568572933382-74d440642117?w=800&q=80",
    featured: true,
    content:
      "The pet food industry has a temperature problem. Most commercial kibble is produced through extrusion — a process that pushes ingredients through a machine at temperatures exceeding 150°C for mere seconds. It's fast, it's efficient, and it destroys a significant portion of the nutritional value that was in those ingredients to begin with...",
  },
  {
    slug: "understanding-your-dogs-gut",
    title: "Your Dog's Gut: The Second Brain You're Probably Ignoring",
    excerpt:
      "80% of your dog's immune system lives in their gut. A veterinary nutritionist explains what that means for their food bowl.",
    category: "Nutrition",
    author: "Dr. James Wong",
    readingTime: "8 min read",
    date: "2026-04-03",
    image:
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=800&q=80",
    featured: false,
    content:
      "When we think about our dogs' health, we tend to focus on what we can see: a shiny coat, bright eyes, healthy weight. But the real engine of canine health is hidden from view — deep in the gastrointestinal tract, where trillions of bacteria form a complex ecosystem that influences everything from digestion to mood...",
  },
  {
    slug: "from-farm-to-bowl",
    title: "From Farm to Bowl: Tracing Our Duck Supply Chain",
    excerpt:
      "We visited the free-range duck farms in Canterbury, New Zealand, that supply our best-selling recipe. Here's what we found.",
    category: "Stories",
    author: "Kindred Team",
    readingTime: "5 min read",
    date: "2026-03-28",
    image:
      "https://images.unsplash.com/photo-1560807707-8cc77767d783?w=800&q=80",
    featured: false,
    content:
      "Last month, our founders flew to Canterbury, New Zealand, to visit the farms where our ducks are raised. We believe in radical transparency — not just telling you our ingredients are ethically sourced, but showing you exactly where they come from and how the animals are treated...",
  },
  {
    slug: "homemade-bone-broth-recipe",
    title: "Homemade Bone Broth for Dogs: A Simple Weekend Recipe",
    excerpt:
      "A nutrient-dense bone broth you can make at home to supplement your dog's meals. Vet-approved and dog-tested.",
    category: "Recipes",
    author: "Chef Mei Lin",
    readingTime: "4 min read",
    date: "2026-03-20",
    image:
      "https://images.unsplash.com/photo-1544568100-847a948585b9?w=800&q=80",
    featured: false,
    content:
      "Bone broth has been a staple of traditional diets around the world for centuries, and for good reason. Rich in collagen, glucosamine, and essential minerals, it's a simple way to add a nutritional boost to your dog's regular meals...",
  },
  {
    slug: "decoding-pet-food-labels",
    title: "How to Actually Read a Pet Food Label (Without a PhD)",
    excerpt:
      "Ingredients lists, guaranteed analysis, AAFCO statements — we break down what every pet parent should know.",
    category: "Nutrition",
    author: "Dr. Sarah Chen",
    readingTime: "7 min read",
    date: "2026-03-15",
    image:
      "https://images.unsplash.com/photo-1581888227599-779811939961?w=800&q=80",
    featured: false,
    content:
      "Walking down the pet food aisle can feel overwhelming. Every bag promises 'natural', 'premium', or 'veterinarian-recommended'. But what do those terms actually mean? And more importantly, how do you cut through the marketing to understand what you're really feeding your dog?...",
  },
];
