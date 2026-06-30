/* Mock data layer — swap with Supabase queries in production. */

import { ASSETS } from "@/constants/assets";

export const BRAND = {
  name: "Maison Royale",
  tagline: "A Sanctuary of Timeless Luxury",
  phone: "+91 98765 43210",
  altPhone: "+91 98765 43211",
  email: "reservations@maisonroyale.com",
  whatsapp: "919876543210",
  address: "1 Heritage Boulevard, Banjara Hills, Hyderabad 500034",
  mapEmbed:
    "https://www.google.com/maps?q=Banjara+Hills+Hyderabad&output=embed",
  socials: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
    linkedin: "https://linkedin.com",
  },
};

export type Room = {
  slug: string;
  name: string;
  category: string;
  price: number;
  size: string;
  occupancy: string;
  bed: string;
  rating: number;
  reviews: number;
  images: readonly string[];
  amenities: string[];
  description: string;
};

export const rooms: Room[] = [
  {
    slug: "standard-room",
    name: "Heritage Standard",
    category: "Standard Room",
    price: 8500,
    size: "32 m²",
    occupancy: "2 Adults",
    bed: "Queen Bed",
    rating: 4.6,
    reviews: 214,
    images: ASSETS.rooms["standard-room"],
    amenities: ["Free Wi-Fi", "Smart TV", "Air Conditioning", "Mini Bar", "Tea/Coffee"],
    description:
      "An elegant retreat blending heritage charm with modern comfort, featuring hand-finished interiors and plush bedding.",
  },
  {
    slug: "deluxe-room",
    name: "Deluxe Garden View",
    category: "Deluxe Room",
    price: 12500,
    size: "42 m²",
    occupancy: "2 Adults, 1 Child",
    bed: "King Bed",
    rating: 4.7,
    reviews: 312,
    images: ASSETS.rooms["deluxe-room"],
    amenities: ["Free Wi-Fi", "Garden View", "Smart TV", "Rain Shower", "Mini Bar", "Bathrobe"],
    description:
      "Sunlit interiors overlooking manicured gardens, with a marble bath and a private reading nook.",
  },
  {
    slug: "premium-room",
    name: "Premium City Suite",
    category: "Premium Room",
    price: 17500,
    size: "55 m²",
    occupancy: "2 Adults, 2 Children",
    bed: "King Bed",
    rating: 4.8,
    reviews: 188,
    images: ASSETS.rooms["premium-room"],
    amenities: ["Free Wi-Fi", "City View", "Espresso Machine", "Lounge Access", "Smart TV", "Mini Bar"],
    description:
      "A sophisticated suite with panoramic city vistas, curated artwork and access to the executive lounge.",
  },
  {
    slug: "executive-room",
    name: "Executive Club",
    category: "Executive Room",
    price: 22500,
    size: "62 m²",
    occupancy: "2 Adults, 2 Children",
    bed: "King Bed",
    rating: 4.9,
    reviews: 142,
    images: ASSETS.rooms["executive-room"],
    amenities: ["Club Lounge", "Butler Service", "Free Wi-Fi", "Work Desk", "Nespresso", "Evening Cocktails"],
    description:
      "Designed for the discerning traveller, with dedicated butler service and exclusive club privileges.",
  },
  {
    slug: "family-suite",
    name: "Royal Family Suite",
    category: "Family Suite",
    price: 28500,
    size: "85 m²",
    occupancy: "4 Adults, 2 Children",
    bed: "1 King + 2 Twin",
    rating: 4.8,
    reviews: 97,
    images: ASSETS.rooms["family-suite"],
    amenities: ["Two Bedrooms", "Living Area", "Kids Amenities", "Kitchenette", "Free Wi-Fi", "Smart TV"],
    description:
      "Spacious two-bedroom haven crafted for families, complete with a living lounge and bespoke kids' amenities.",
  },
  {
    slug: "presidential-suite",
    name: "Presidential Suite",
    category: "Presidential Suite",
    price: 65000,
    size: "180 m²",
    occupancy: "4 Adults",
    bed: "Master King + Guest King",
    rating: 5.0,
    reviews: 64,
    images: ASSETS.rooms["presidential-suite"],
    amenities: ["Private Terrace", "Personal Butler", "Dining Room", "Jacuzzi", "Chauffeur", "Private Bar"],
    description:
      "The pinnacle of indulgence — a palatial suite with private terrace, dining room and round-the-clock butler.",
  },
];

export type MenuItem = {
  name: string;
  price: number;
  desc: string;
  veg: boolean;
  image: string;
  category: string;
  special?: boolean;
};

export const menu: MenuItem[] = [
  { name: "Truffle Eggs Royale", price: 950, desc: "Poached eggs, black truffle, hollandaise on brioche", veg: true, category: "Breakfast", image: ASSETS.menu.truffleEggsRoyale },
  { name: "Saffron Kheer Brûlée", price: 650, desc: "Slow-cooked saffron rice pudding, caramelised crust", veg: true, category: "Desserts", image: ASSETS.menu.saffronKheerBrulee },
  { name: "Tandoori Lobster", price: 2450, desc: "Charcoal-grilled lobster, smoked butter, lime", veg: false, category: "Dinner", special: true, image: ASSETS.menu.tandooriLobster },
  { name: "Wild Mushroom Risotto", price: 1150, desc: "Carnaroli rice, porcini, aged parmesan", veg: true, category: "Lunch", image: ASSETS.menu.wildMushroomRisotto },
  { name: "Rogan Josh Royale", price: 1350, desc: "Slow-braised lamb, Kashmiri spices, saffron", veg: false, category: "Dinner", image: ASSETS.menu.roganJoshRoyale },
  { name: "Burrata & Heirloom", price: 980, desc: "Creamy burrata, heirloom tomato, basil oil", veg: true, category: "Lunch", image: ASSETS.menu.burrataHeirloom },
  { name: "Chef's Tasting Platter", price: 2950, desc: "Seven-course seasonal degustation", veg: false, category: "Chef's Special", special: true, image: ASSETS.menu.chefsTastingPlatter },
  { name: "Rose & Pistachio Mousse", price: 720, desc: "Persian rose cream, pistachio praline", veg: true, category: "Desserts", image: ASSETS.menu.rosePistachioMousse },
];

export const cocktails = [
  { name: "Maison Old Fashioned", price: 950, desc: "Single malt, bitters, smoked orange", image: ASSETS.cocktails.maisonOldFashioned },
  { name: "Royal Saffron Spritz", price: 850, desc: "Saffron-infused gin, prosecco, citrus", image: ASSETS.cocktails.royalSaffronSpritz },
  { name: "Velvet Negroni", price: 900, desc: "Aged gin, vermouth, Campari, orange peel", image: ASSETS.cocktails.velvetNegroni },
  { name: "Midnight Garden", price: 780, desc: "Botanical mocktail, elderflower, cucumber", image: ASSETS.cocktails.midnightGarden },
  { name: "Rare Reserve Flight", price: 2200, desc: "Curated trio of 18-year single malts", image: ASSETS.cocktails.rareReserveFlight },
  { name: "Champagne Royale", price: 1600, desc: "Grand cru champagne, crème de cassis", image: ASSETS.cocktails.champagneRoyale },
];

export type EventPackage = {
  name: string;
  tier: "Silver" | "Gold" | "Platinum" | "Royal" | "Luxury";
  price: number;
  unit: string;
  highlight?: boolean;
  features: string[];
};

export const packages: EventPackage[] = [
  {
    name: "Silver Celebration",
    tier: "Silver",
    price: 1200,
    unit: "per plate",
    features: ["Standard Decoration", "Buffet Catering (Veg)", "Basic Lighting", "Parking", "Event Coordinator"],
  },
  {
    name: "Gold Affair",
    tier: "Gold",
    price: 1800,
    unit: "per plate",
    features: ["Premium Decoration", "Multi-Cuisine Buffet", "Stage & Lighting", "Photography (6 hrs)", "Valet Parking", "Event Manager"],
  },
  {
    name: "Platinum Soirée",
    tier: "Platinum",
    price: 2600,
    unit: "per plate",
    highlight: true,
    features: ["Designer Decoration", "Live Counters + Buffet", "DJ & Sound", "Photo + Cinematography", "10 Room Stays", "Security", "Generator Backup", "Dedicated Manager"],
  },
  {
    name: "Royal Grandeur",
    tier: "Royal",
    price: 3800,
    unit: "per plate",
    features: ["Theme Decoration", "Gourmet Live Kitchen", "Live Band + DJ", "Cinematic Film + Drone", "25 Room Stays", "Premium Security", "Power Backup", "Bridal Suite", "Event Director"],
  },
  {
    name: "Luxury Maison",
    tier: "Luxury",
    price: 5500,
    unit: "per plate",
    features: ["Bespoke Designer Decor", "Celebrity Chef Menu", "Entertainment Suite", "Documentary Film Crew", "50 Room Stays", "VIP Security Detail", "Redundant Power", "Spa & Bridal Lounge", "White-Glove Concierge"],
  },
];

export const testimonials = [
  { name: "Aarav & Diya Mehta", role: "Wedding, Dec 2025", quote: "Maison Royale turned our wedding into a fairytale. Every petal, every light, flawless.", rating: 5, image: ASSETS.testimonials.aaravDiya },
  { name: "Rohan Kapoor", role: "Corporate Summit", quote: "World-class conference facilities and impeccable service. Our delegates were spellbound.", rating: 5, image: ASSETS.testimonials.rohanKapoor },
  { name: "Sneha Iyer", role: "Anniversary Stay", quote: "The Presidential Suite was pure indulgence. The butler anticipated our every need.", rating: 5, image: ASSETS.testimonials.snehaIyer },
  { name: "James Whitmore", role: "Restaurant Guest", quote: "The chef's tasting menu rivals any Michelin experience I've had across Europe.", rating: 5, image: ASSETS.testimonials.jamesWhitmore },
];

export const awards = [
  { title: "World Luxury Hotel Award", year: "2025" },
  { title: "Best Wedding Venue — India", year: "2025" },
  { title: "Forbes Five-Star", year: "2024" },
  { title: "Condé Nast Gold List", year: "2024" },
  { title: "Michelin Recommended Dining", year: "2023" },
];

export const amenities = [
  { name: "Infinity Pool", icon: "Waves", desc: "Temperature-controlled rooftop pool with skyline views" },
  { name: "Royal Spa", icon: "Flower2", desc: "Ayurvedic & European therapies by master therapists" },
  { name: "Fitness Studio", icon: "Dumbbell", desc: "24/7 gym with personal trainers & Technogym equipment" },
  { name: "Kids Play Area", icon: "Baby", desc: "Supervised play world with creative workshops" },
  { name: "High-Speed Wi-Fi", icon: "Wifi", desc: "Complimentary fibre internet throughout the property" },
  { name: "Laundry & Valet", icon: "Shirt", desc: "Express same-day laundry and pressing service" },
  { name: "EV Charging", icon: "Zap", desc: "Dedicated electric vehicle charging stations" },
  { name: "Valet Parking", icon: "Car", desc: "Secure underground parking with valet service" },
  { name: "Airport Pickup", icon: "Plane", desc: "Chauffeured luxury fleet on request" },
  { name: "Business Centre", icon: "Briefcase", desc: "Fully-equipped meeting suites and secretarial support" },
  { name: "Conference Rooms", icon: "Presentation", desc: "Modular halls with AV and translation services" },
  { name: "Rooftop Lounge", icon: "Martini", desc: "Sky bar with curated cocktails and live music" },
];

export const galleryCategories = ["All", "Hotel", "Rooms", "Restaurant", "Weddings", "Banquet", "Events", "Food", "Bar", "Drone"] as const;

export const gallery = [
  { src: ASSETS.gallery.hotelExterior, cat: "Hotel" },
  { src: ASSETS.gallery.luxuryRoom, cat: "Rooms" },
  { src: ASSETS.gallery.weddingMandap, cat: "Weddings" },
  { src: ASSETS.gallery.diningHall, cat: "Restaurant" },
  { src: ASSETS.gallery.ballroomSetup, cat: "Banquet" },
  { src: ASSETS.gallery.eventStage, cat: "Events" },
  { src: ASSETS.gallery.platedDish, cat: "Food" },
  { src: ASSETS.gallery.cocktailBar, cat: "Bar" },
  { src: ASSETS.gallery.aerialView, cat: "Drone" },
  { src: ASSETS.gallery.suiteInterior, cat: "Rooms" },
  { src: ASSETS.gallery.weddingTable, cat: "Weddings" },
  { src: ASSETS.gallery.gourmetPlate, cat: "Food" },
  { src: ASSETS.gallery.grandFacade, cat: "Hotel" },
  { src: ASSETS.gallery.restaurantHall, cat: "Restaurant" },
  { src: ASSETS.gallery.receptionDecor, cat: "Banquet" },
  { src: ASSETS.gallery.loungeNight, cat: "Bar" },
];

export const offers = [
  { title: "Winter Wedding Edit", tag: "Weddings", discount: "Up to 25% Off", desc: "Book your 2026 wedding before March and save on premium packages.", image: ASSETS.offers.winterWedding, code: "ROYALWED25" },
  { title: "Weekend Escape", tag: "Stay", discount: "2 Nights from ₹14,999", desc: "Suite stay with breakfast, spa credit and late checkout.", image: ASSETS.offers.weekendEscape, code: "WEEKEND" },
  { title: "Honeymoon Bliss", tag: "Romance", discount: "Complimentary Upgrade", desc: "Candlelit dinner, couples spa and champagne on arrival.", image: ASSETS.offers.honeymoonBliss, code: "HONEY26" },
  { title: "Corporate Advantage", tag: "Business", discount: "Flat 20% Off", desc: "Conference packages with stay, catering and AV included.", image: ASSETS.offers.corporateAdvantage, code: "CORP20" },
  { title: "Festive Family Feast", tag: "Family", discount: "Kids Stay Free", desc: "Family suites with curated activities and dining.", image: ASSETS.offers.festiveFamily, code: "FAMILY" },
  { title: "Monsoon Indulgence", tag: "Seasonal", discount: "Free Spa Day", desc: "Rainy season retreat with wellness and gourmet dining.", image: ASSETS.offers.monsoonIndulgence, code: "MONSOON" },
];

export const banquetSpaces = [
  { name: "The Grand Maison Ballroom", capacity: "1200 Guests", area: "18,000 sq ft", image: ASSETS.banquet.grandBallroom, desc: "A pillarless ballroom with crystal chandeliers and a soaring 24-ft ceiling." },
  { name: "Emerald Conference Hall", capacity: "400 Guests", area: "6,500 sq ft", image: ASSETS.banquet.conferenceHall, desc: "State-of-the-art conference hall with modular staging and 4K projection." },
  { name: "Garden Pavilion", capacity: "600 Guests", area: "Outdoor · 12,000 sq ft", image: ASSETS.banquet.gardenPavilion, desc: "Open-air landscaped venue framed by fountains and ambient lighting." },
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "Rooms", href: "/rooms" },
  { label: "Restaurant", href: "/restaurant" },
  { label: "Bar & Lounge", href: "/bar" },
  { label: "Banquet Hall", href: "/banquet" },
  { label: "Weddings", href: "/weddings" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Offers", href: "/offers" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];
