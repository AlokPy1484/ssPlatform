export interface Product {
  id: string;
  slug: string;
  name: string;
  displayName: string;
  price: number;
  image: string;
  alt: string;
  badge?: string;
  rating: number; // out of 5
  description: string;
  cardDescription: string;
  sizes: number[];
}

export interface Pillar {
  icon: string;
  title: string;
  description: string;
}

export interface Testimonial {
  stars: number;
  text: string;
  name: string;
  initial: string;
  location: string;
}

export interface ComingSoonItem {
  image: string;
  alt: string;
  title: string;
  description: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export const products: Product[] = [
  {
    id: "champagne-block",
    slug: "champagne-block",
    name: "Champagne Block",
    displayName: "The Champagne Block",
    price: 2499,
    image: "/images/product-1.jpg",
    alt: "Champagne Block Heel",
    badge: "Bestseller",
    rating: 5,
    description: "Nude suede block heel with memory foam insole. Perfect from 9 AM lectures to 9 PM dinners.",
    cardDescription: "Our most loved heel — a classic block silhouette in warm champagne suede with cushioned footbed.",
    sizes: [35, 36, 37, 38, 39, 40, 41, 42],
  },
  {
    id: "strappy-sandal",
    slug: "strappy-sandal",
    name: "Strappy Sandal",
    displayName: "The Strappy Sandal",
    price: 2799,
    image: "/images/product-2.jpg",
    alt: "Strappy Sandal",
    badge: "New Arrival",
    rating: 5,
    description: "Minimal strappy design with padded footbed. Goes with everything — kurtas, western, formal wear.",
    cardDescription: "Delicate strappy sandal in beige with adjustable ankle strap for a perfect fit all day.",
    sizes: [35, 36, 37, 38, 39, 40, 41, 42],
  },
  {
    id: "studio-pump",
    slug: "studio-pump",
    name: "Studio Pump",
    displayName: "The Studio Pump",
    price: 2299,
    image: "/images/product-3.jpg",
    alt: "White Studio Pump",
    rating: 4,
    description: "Clean-line ivory pump with non-slip sole. Professional, polished, and remarkably comfortable.",
    cardDescription: "A refined court-style pump in ivory white — understated, versatile, and endlessly elegant.",
    sizes: [35, 36, 37, 38, 39, 40, 41, 42],
  },
  {
    id: "ankle-strap",
    slug: "ankle-strap",
    name: "Ankle Strap",
    displayName: "The Ankle Strap",
    price: 2599,
    image: "/images/product-4.jpg",
    alt: "Ankle Strap Heels",
    badge: "Fan Favourite",
    rating: 5,
    description: "Secure ankle strap with adjustable buckle. Great for long days — no slipping, no blisters.",
    cardDescription: "The ankle-strap silhouette reimagined in warm beige — secure fit with our signature comfort foam.",
    sizes: [35, 36, 37, 38, 39, 40, 41, 42],
  },
  {
    id: "editorial-slingback",
    slug: "editorial-slingback",
    name: "Editorial Slingback",
    displayName: "The Editorial Slingback",
    price: 2899,
    image: "/images/product-5.jpg",
    alt: "Nude Slingback",
    badge: "Editor's Pick",
    rating: 5,
    description: "Kitten heel slingback in soft nude leather. The most versatile heel in your wardrobe — guaranteed.",
    cardDescription: "Our most editorial silhouette — a slingback in nude leather with a kitten heel. Goes from campus to party.",
    sizes: [35, 36, 37, 38, 39, 40, 41, 42],
  },
  {
    id: "open-toe-mule",
    slug: "open-toe-mule",
    name: "Open Toe Mule",
    displayName: "The Open Toe Mule",
    price: 2199,
    image: "/images/product-6.jpg",
    alt: "Open Toe Mule",
    badge: "Limited Stock",
    rating: 4,
    description: "Elegant open-toe mule with low heel. Slips on in seconds, looks like you spent hours getting ready.",
    cardDescription: "Effortless slip-on mule with low wedge heel. Weekend-to-work, comfort always.",
    sizes: [35, 36, 37, 38, 39, 40, 41, 42],
  },
];

export const pillars: Pillar[] = [
  {
    icon: "FaHeart",
    title: "Comfort First",
    description: "Cushioned insoles, ergonomic footbeds — because pain should never be part of fashion.",
  },
  {
    icon: "FaGem",
    title: "Timeless Style",
    description: "Silhouettes that transcend seasons. Buy once, wear forever — classic with a modern edge.",
  },
  {
    icon: "FaShieldAlt",
    title: "Real Durability",
    description: "Quality materials and solid construction — heels that survive lecture halls, city streets, and everything in between.",
  },
  {
    icon: "FaTag",
    title: "Always Under ₹3,000",
    description: "Premium quality doesn't have to mean premium pricing. Every single pair, every single time.",
  },
];

export const testimonials: Testimonial[] = [
  {
    stars: 5,
    text: '"Finally a brand that understands that we walk miles in these. The block heel is genuinely comfortable — I wore it for a 6-hour orientation and my feet were fine."',
    name: "Priya S.",
    initial: "P",
    location: "Mumbai",
  },
  {
    stars: 5,
    text: '"I\'ve been looking for heels under ₹3,000 that don\'t look cheap. These look SO premium, everyone keeps asking where I got them. The answer is always \'Sole Sisters.\'"',
    name: "Ananya R.",
    initial: "A",
    location: "Pune",
  },
  {
    stars: 5,
    text: '"The strappy sandal is everything. I wore it with my saree for a family function and everyone was complimenting my shoes the whole evening. Timeless is the word."',
    name: "Sneha K.",
    initial: "S",
    location: "Bangalore",
  },
];

export const comingSoonItems: ComingSoonItem[] = [
  {
    image: "/images/coming-soon-1.jpg",
    alt: "Coming soon heel",
    title: "The Festive Collection",
    description: "Statement heels for every Indian celebration. Festive embellishments, comfort core.",
  },
  {
    image: "/images/coming-soon-2.jpg",
    alt: "Coming soon heel 2",
    title: "The Monochrome Edit",
    description: "All-black and all-white capsule — minimalist, powerful, endlessly versatile.",
  },
  {
    image: "/images/coming-soon-3.jpg",
    alt: "Coming soon heel 3",
    title: "The Embellished Evening",
    description: "For when you want to make a statement. Dazzling details, still under ₹3,000.",
  },
];

export const comfortFeatures: Feature[] = [
  {
    icon: "FaLayerGroup",
    title: "Memory Foam Insole",
    description: "Molds to your foot for all-day cushioning. No break-in period needed.",
  },
  {
    icon: "FaShoePrints",
    title: "Ergonomic Arch Support",
    description: "Distributes your weight evenly — no sore arches after a long day.",
  },
  {
    icon: "FaGripLines",
    title: "Anti-Slip Sole",
    description: "Grip that works on marble floors, cobblestones, and wet surfaces.",
  },
  {
    icon: "FaExpandArrowsAlt",
    title: "Wider Toe Box",
    description: "No pinching, no squishing. Your toes breathe the way they should.",
  },
];

export const marqueeItems: string[] = [
  "Comfort First",
  "Under ₹3,000",
  "Timeless Styles",
  "Durable Craftsmanship",
  "Made for Real Women",
  "Confidence in Every Step",
];

export const footerLinks = {
  shop: [
    "New Arrivals",
    "Bestsellers",
    "Block Heels",
    "Strappy Sandals",
    "Pumps & Mules",
  ],
  about: [
    "Our Story",
    "Founders",
    "Comfort Promise",
    "Sustainability",
    "Press",
  ],
  help: [
    "Size Guide",
    "Shipping & Returns",
    "Care Instructions",
    "Contact Us",
    "FAQs",
  ],
};
