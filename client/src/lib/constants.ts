export const TABS = [
  { path: "/", label: "Home / Explore", icon: "ri-home-5-line" },
  { path: "/festivals", label: "Festivals & Events", icon: "ri-calendar-event-line" },
  { path: "/experience", label: "Your Experience", icon: "ri-user-heart-line" },
  { path: "/fashion", label: "Design Your Look", icon: "ri-t-shirt-2-line" },
  { path: "/ar-vr", label: "AR/VR + Live Mode", icon: "ri-virtual-reality-line" },
  { path: "/settings", label: "Settings", icon: "ri-settings-3-line" }
];

export const MUSIC_GENRES = [
  "EDM",
  "House",
  "Techno",
  "Trance",
  "Dubstep",
  "Drum & Bass",
  "Pop",
  "Rock",
  "Hip Hop",
  "R&B",
  "Indie",
  "Alternative",
  "Latin",
  "Jazz",
  "Reggae"
];

export const FESTIVAL_TYPES = [
  { label: "All Festivals", value: "all" },
  { label: "EDM Festivals", value: "edm" },
  { label: "Music & Arts", value: "arts" },
  { label: "Beach Festivals", value: "beach" },
  { label: "Urban Festivals", value: "urban" },
  { label: "Camping Festivals", value: "camping" }
];

export const FESTIVAL_MOODS = [
  { label: "Energetic", value: "energetic", icon: "ri-run-line" },
  { label: "Chill", value: "chill", icon: "ri-sun-foggy-line" },
  { label: "Euphoric", value: "euphoric", icon: "ri-mental-health-line" },
  { label: "Spiritual", value: "spiritual", icon: "ri-floating-line" }
];

export const OUTFIT_STYLES = [
  { label: "Neon Rave", value: "neon" },
  { label: "Boho Chic", value: "boho" },
  { label: "Futuristic", value: "futuristic" },
  { label: "Streetwear", value: "streetwear" },
  { label: "Psychedelic", value: "psychedelic" },
  { label: "Festival Casual", value: "casual" },
  { label: "Cyberpunk", value: "cyberpunk" },
  { label: "Glam", value: "glam" }
];

export const OUTFIT_PRODUCTS = [
  { label: "T-Shirts", value: "tshirt" },
  { label: "Tank Tops", value: "tank" },
  { label: "Hoodies", value: "hoodie" },
  { label: "Hats & Caps", value: "hat" },
  { label: "Bandanas", value: "bandana" },
  { label: "Glasses", value: "glasses" },
  { label: "Accessories", value: "accessories" }
];

export const SUPPORTED_LANGUAGES = [
  { code: "en", name: "English" },
  { code: "es", name: "Spanish" }
];

export const API_ENDPOINTS = {
  FESTIVALS: "/api/festivals",
  USERS: "/api/users",
  TICKETS: "/api/tickets",
  DESIGNS: "/api/designs",
  EXPERIENCES: "/api/experiences",
  FESTIVAL_BY_ID: (id: number) => `/api/festivals/${id}`,
  USER_TICKETS: (userId: number) => `/api/users/${userId}/tickets`,
  USER_DESIGNS: (userId: number) => `/api/users/${userId}/designs`,
  USER_EXPERIENCES: (userId: number) => `/api/users/${userId}/experiences`,
};

export const SAMPLE_FESTIVAL_IMAGES = [
  "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?q=80&w=500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=500&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=700&auto=format&fit=crop"
];

export const SAMPLE_FESTIVAL_LOCATIONS = [
  { name: "North America", lat: 35, lng: -100 },
  { name: "Europe", lat: 48, lng: 10 },
  { name: "Asia", lat: 30, lng: 100 },
  { name: "South America", lat: -20, lng: -60 },
  { name: "Australia", lat: -25, lng: 135 }
];

export const FESTIVAL_PACKING_ESSENTIALS = [
  "Festival tickets",
  "ID and payment cards",
  "Portable phone charger",
  "Reusable water bottle",
  "Small backpack or fanny pack",
  "Sunscreen",
  "Portable hand sanitizer",
  "Cash (small bills)",
  "Earplugs",
  "First aid essentials"
];

export const FESTIVAL_PACKING_CLOTHING = [
  "Festival outfits (day/night options)",
  "Comfortable shoes",
  "Light jacket or sweater",
  "Hat or bandana",
  "Sunglasses",
  "Rain poncho (check weather)",
  "Swimwear (if applicable)",
  "Extra socks",
  "Sleepwear"
];
