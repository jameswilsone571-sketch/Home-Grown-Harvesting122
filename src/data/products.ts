export type Product = {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  longDescription: string;
  image: string;
  badge: string;
  availability: string;
  season: string;
  contents: string;
  featured?: boolean;
};

export const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Seasonal Vegetable Box",
    slug: "seasonal-vegetable-box",
    category: "Boxes",
    description: "Our signature box — a rotating selection of the freshest vegetables from the patch, chosen at harvest.",
    longDescription:
      "The Seasonal Vegetable Box is the heart of Home Grown Harvesting. Each box is packed with whatever is at its peak in our East Gippsland garden — leafy greens, root vegetables and seasonal favourites, all hand-picked the same day. No two boxes are ever exactly alike, because no two harvests are either. That is the beauty of eating with the seasons.",
    image: "/img/step-delivered.jpg",
    badge: "Most Loved",
    availability: "Available Now",
    season: "All Seasons",
    contents: "[Box contents placeholder — update each harvest]",
    featured: true,
  },
  {
    id: "2",
    name: "Fresh Harvest Box",
    slug: "fresh-harvest-box",
    category: "Boxes",
    description: "Picked this morning, packed with care. The freshest taste of the garden, straight to your door.",
    longDescription:
      "When the garden is at its most abundant, the Fresh Harvest Box captures that moment. Vegetables are picked in the cool of the morning and packed the same day, so what arrives at your door is as close to the plant as possible. Crisp, vibrant and full of flavour — this is farm-fresh at its best.",
    image: "/img/beans-carrots.jpg",
    badge: "Just Picked",
    availability: "Available Now",
    season: "Spring – Autumn",
    contents: "[Box contents placeholder — update each harvest]",
    featured: true,
  },
  {
    id: "3",
    name: "Garden Favourites",
    slug: "garden-favourites",
    category: "Boxes",
    description: "The vegetables our family grows again and again — the ones we cook with, share and love most.",
    longDescription:
      "Every garden has its favourites, and ours are the vegetables we return to season after season. The Garden Favourites box brings together the crops that never fail to please — the reliable, delicious staples that form the backbone of good home cooking. Grown with the same care as everything we harvest.",
    image: "/img/stilllife.jpg",
    badge: "Family Favourite",
    availability: "Available Now",
    season: "All Seasons",
    contents: "[Box contents placeholder — update each harvest]",
    featured: true,
  },
  {
    id: "4",
    name: "Seasonal Produce Selection",
    slug: "seasonal-produce-selection",
    category: "Boxes",
    description: "A curated selection celebrating what's in season right now — the best of the patch, beautifully packed.",
    longDescription:
      "The Seasonal Produce Selection is our way of sharing the very best of the current season. Our family chooses the standout crops — the ones that look beautiful, taste incredible and truly belong to this moment in the garden. It is a box that tells the story of the season on your plate.",
    image: "/img/flatlay.jpg",
    badge: "Chef's Pick",
    availability: "Seasonal",
    season: "Varies by Season",
    contents: "[Box contents placeholder — update each harvest]",
    featured: true,
  },
  {
    id: "5",
    name: "Leafy Greens Bundle",
    slug: "leafy-greens-bundle",
    category: "Greens",
    description: "Crisp, vibrant leaves picked at their freshest — salads, sautés and everything in between.",
    longDescription:
      "Our leafy greens are picked when they are at their most tender and vibrant. Grown in rich, healthy soil with rainwater support, they bring a freshness to the table that is hard to match. Perfect for salads, stir-fries, soups and smoothies.",
    image: "/img/step-picked.jpg",
    badge: "Fresh Pick",
    availability: "Available Now",
    season: "Spring – Autumn",
    contents: "[Bundle contents placeholder — update each harvest]",
  },
  {
    id: "6",
    name: "Root Vegetable Collection",
    slug: "root-vegetable-collection",
    category: "Roots",
    description: "Earthy, hearty roots grown slowly in nourished soil — roasts, soups and slow cooking favourites.",
    longDescription:
      "Root vegetables reward patience. Grown slowly in our no-dig beds, they develop deep, earthy flavour that makes them the foundation of comforting cooking. From roasts to soups, these are the vegetables that turn simple meals into something special.",
    image: "/img/carrots.jpg",
    badge: "Slow Grown",
    availability: "Available Now",
    season: "Autumn – Winter",
    contents: "[Collection contents placeholder — update each harvest]",
  },
  {
    id: "7",
    name: "Market Day Selection",
    slug: "market-day-selection",
    category: "Boxes",
    description: "The same beautiful produce we bring to local markets — when the harvest is abundant, it's yours.",
    longDescription:
      "When our garden produces a little extra goodness, we share it with our local community at markets across East Gippsland. The Market Day Selection brings that same abundance to your door — a generous mix of whatever the garden is offering in plenty.",
    image: "/img/markets.jpg",
    badge: "Market Favourite",
    availability: "When Available",
    season: "Harvest Dependent",
    contents: "[Selection contents placeholder — update each harvest]",
  },
  {
    id: "8",
    name: "Weekend Harvest Box",
    slug: "weekend-harvest-box",
    category: "Boxes",
    description: "A generous weekend box of seasonal vegetables — everything you need for a week of fresh cooking.",
    longDescription:
      "The Weekend Harvest Box is made for people who love to cook with fresh ingredients through the week. Packed with a generous selection of seasonal vegetables, it gives you the flexibility to plan meals around what is freshest. Fill the fridge, fill the table, fill the week with good food.",
    image: "/img/cta-box.jpg",
    badge: "Great Value",
    availability: "Available Now",
    season: "All Seasons",
    contents: "[Box contents placeholder — update each harvest]",
  },
];

export const CATEGORIES = ["All Produce", "Boxes", "Greens", "Roots"];

export const GROWING = [
  {
    name: "Leafy Greens",
    image: "/img/step-grown.jpg",
    season: "Spring – Autumn",
    status: "Harvesting Now",
    description: "Tender, vibrant leaves grown in rich soil — picked at their freshest for salads and everyday cooking.",
  },
  {
    name: "Root Vegetables",
    image: "/img/carrots.jpg",
    season: "Autumn – Winter",
    status: "Growing Well",
    description: "Slow-grown roots developing deep, earthy flavour in our no-dig beds, pulled to order.",
  },
  {
    name: "Seasonal Vegetables",
    image: "/img/cta-box.jpg",
    season: "All Seasons",
    status: "Harvesting Now",
    description: "The best of each season — whatever is at its peak in the garden right now.",
  },
  {
    name: "Garden Favourites",
    image: "/img/stilllife.jpg",
    season: "All Seasons",
    status: "Coming Soon",
    description: "The crops our family grows again and again — reliable, delicious and loved by everyone at the table.",
  },
  {
    name: "Herbs & Aromatics",
    image: "/img/garden-beds.jpg",
    season: "Spring – Summer",
    status: "Growing Well",
    description: "Fragrant herbs that lift every dish — fresh from the bed to your kitchen bench.",
  },
  {
    name: "Tomatoes & Fruiting Veg",
    image: "/img/tomato.jpg",
    season: "Summer",
    status: "Coming Soon",
    description: "Sun-ripened fruiting vegetables, grown with patience for maximum flavour.",
  },
];

export const BLOG_POSTS = [
  {
    id: "why-seasonal-vegetables-taste-better",
    title: "Why Seasonal Vegetables Taste Better",
    excerpt:
      "There's a reason food in season just tastes more alive. We explore why eating with the seasons matters — for flavour, for the land and for your table.",
    image: "/img/flatlay.jpg",
    category: "Seasonal Living",
    readTime: "4 min read",
  },
  {
    id: "inside-our-east-gippsland-garden",
    title: "A Look Inside Our East Gippsland Garden",
    excerpt:
      "From dry paddock to thriving garden — a behind-the-scenes look at the beds, the soil and the daily work that brings our produce to life.",
    image: "/img/about-hero.jpg",
    category: "From The Garden",
    readTime: "5 min read",
  },
  {
    id: "why-healthy-soil-matters",
    title: "Why Healthy Soil Matters",
    excerpt:
      "Great vegetables start below the surface. Here's why we care so deeply about soil health — and how no-dig growing protects it.",
    image: "/img/garden-detail.jpg",
    category: "Sustainable Growing",
    readTime: "6 min read",
  },
  {
    id: "our-approach-to-sustainable-growing",
    title: "Our Approach To Sustainable Growing",
    excerpt:
      "No-dig beds, rainwater support and a no-chemical approach — how we grow with nature, not against it.",
    image: "/img/garden-beds.jpg",
    category: "Sustainable Growing",
    readTime: "5 min read",
  },
  {
    id: "whats-happening-in-the-garden-this-season",
    title: "What's Happening In The Garden This Season",
    excerpt:
      "A seasonal update from the patch — what's growing, what's coming and what we're most excited about right now.",
    image: "/img/seedlings.jpg",
    category: "Seasonal Updates",
    readTime: "3 min read",
  },
  {
    id: "from-paddock-to-plate",
    title: "From Paddock To Plate: Our Journey",
    excerpt:
      "How a dry paddock in East Gippsland became a garden that feeds our community — the story behind Home Grown Harvesting.",
    image: "/img/family-story.jpg",
    category: "Our Story",
    readTime: "7 min read",
  },
];

export const FAQS = [
  {
    q: "Where is Home Grown Harvesting located?",
    a: "We are a family-owned business based in Bairnsdale, East Gippsland, Victoria, Australia. Our garden sits in the heart of East Gippsland and we are proud to grow fresh produce for our local community. [Placeholder — exact location details to be confirmed by the business.]",
  },
  {
    q: "How is your produce grown?",
    a: "We grow using sustainable no-dig methods, supported by rainwater, with a no-chemical approach. We focus on building healthy soil, working with nature and growing vegetables the way they were meant to be grown — naturally and with care. [Placeholder — growing details to be confirmed.]",
  },
  {
    q: "What does seasonal produce mean?",
    a: "Seasonal produce means vegetables grown and harvested at the time of year when they naturally thrive. It means the freshest flavour, the best nutrition and food that hasn't travelled far. Our boxes change with the seasons because our garden does. [Placeholder — seasonal calendar to be confirmed.]",
  },
  {
    q: "How do I order a seasonal box?",
    a: "Browse our Shop page, choose the box that suits you, add it to your cart and continue to checkout. This demonstration website simulates ordering — no payment is collected and no real order is placed. [Placeholder — ordering process to be confirmed by the business.]",
  },
  {
    q: "Do you deliver to homes and businesses?",
    a: "Yes — we deliver fresh produce directly to homes and businesses. [Placeholder — delivery areas, days and fees to be confirmed by the business. Please do not rely on this demo for delivery details.]",
  },
  {
    q: "How does delivery work?",
    a: "Once your order is placed, delivery details are confirmed with you directly. [Placeholder — delivery schedule, cut-off times and packaging details to be confirmed by the business.]",
  },
  {
    q: "How often does the available produce change?",
    a: "Our produce changes with the seasons and with each harvest. What we offer in spring will be different from winter — that is the joy of eating seasonally. Check our What's Growing page for the latest updates. [Placeholder — update schedule to be confirmed.]",
  },
  {
    q: "Can I contact you about a specific order?",
    a: "Absolutely — we would love to hear from you. Email homegrown.harvest@outlook.com.au or call 0431 708 129. You can also send a message through our Contact page. [Note: the existing website lists homegrown.harvest@outlook.com — please verify the correct address.]",
  },
];

export const IMAGES = {
  hero: "/img/hero.jpg",
  brandIntro: "/img/brand-intro.jpg",
  stepGrown: "/img/step-grown.jpg",
  stepPicked: "/img/step-picked.jpg",
  stepDelivered: "/img/step-delivered.jpg",
  family: "/img/family-story.jpg",
  markets: "/img/markets.jpg",
  ctaBox: "/img/cta-box.jpg",
  aboutHero: "/img/about-hero.jpg",
  gardenDetail: "/img/garden-detail.jpg",
  soilHands: "/img/soil-hands.jpg",
  gardenBeds: "/img/garden-beds.jpg",
  seedlings: "/img/seedlings.jpg",
  corn: "/img/corn.jpg",
  tomato: "/img/tomato.jpg",
  carrots: "/img/carrots.jpg",
  potatoes: "/img/potatoes.jpg",
  flatlay: "/img/flatlay.jpg",
  marketSpread: "/img/market-spread.jpg",
  stilllife: "/img/stilllife.jpg",
};

export const GALLERY = [
  { src: "/img/step-picked.jpg", alt: "Hands harvesting fresh greens into a woven basket" },
  { src: "/img/garden-beds.jpg", alt: "Garden beds being tended in the East Gippsland garden" },
  { src: "/img/tomato.jpg", alt: "A sun-ripened tomato freshly picked" },
  { src: "/img/step-grown.jpg", alt: "Leafy vegetables growing in no-dig beds" },
  { src: "/img/corn.jpg", alt: "Corn growing tall in the summer garden" },
  { src: "/img/beans-carrots.jpg", alt: "Freshly picked beans and carrots on a dark harvest table" },
];

export const CONTACT = {
  email: "homegrown.harvest@outlook.com.au",
  emailNote: "The existing website lists homegrown.harvest@outlook.com — please verify.",
  phone: "0431 708 129",
  phoneHref: "tel:+61431708129",
  location: "Bairnsdale, East Gippsland, Victoria, Australia",
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/",
};
