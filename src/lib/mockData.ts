export interface Product {
  id: number;
  name: string;
  image: string;
  score: number;
  category: string;
  orders: number;
  revenue: string;
  adCount: number;
  trend: number[];
  platform: string;
  price: string;
  aliexpressPrice: string;
  profit: string;
}

export interface Ad {
  id: number;
  headline: string;
  brand: string;
  platform: string;
  country: string;
  likes: number;
  comments: number;
  shares: number;
  image: string;
  daysRunning: number;
  cta: string;
  createdAt: string;
}

export interface Competitor {
  id: number;
  name: string;
  logo: string;
  revenue: string;
  products: number;
  adSpend: string;
  topProduct: string;
  growth: number;
  platform: string;
}

export const products: Product[] = [
  { id: 1, name: "LED Galaxy Projector", image: "🌌", score: 94, category: "Home & Living", orders: 12840, revenue: "$384K", adCount: 267, trend: [20, 35, 28, 45, 52, 48, 68, 72, 85, 94], platform: "Facebook", price: "$39.99", aliexpressPrice: "$8.50", profit: "$31.49" },
  { id: 2, name: "Posture Corrector Pro", image: "🧘", score: 91, category: "Health", orders: 9620, revenue: "$288K", adCount: 198, trend: [15, 22, 30, 38, 42, 55, 60, 68, 78, 91], platform: "TikTok", price: "$29.99", aliexpressPrice: "$4.20", profit: "$25.79" },
  { id: 3, name: "Smart Water Bottle", image: "💧", score: 88, category: "Fitness", orders: 8450, revenue: "$253K", adCount: 156, trend: [25, 30, 28, 35, 42, 50, 58, 62, 75, 88], platform: "Instagram", price: "$34.99", aliexpressPrice: "$7.80", profit: "$27.19" },
  { id: 4, name: "Mini Portable Blender", image: "🥤", score: 86, category: "Kitchen", orders: 15200, revenue: "$456K", adCount: 312, trend: [40, 45, 50, 48, 55, 60, 65, 72, 78, 86], platform: "Facebook", price: "$24.99", aliexpressPrice: "$6.30", profit: "$18.69" },
  { id: 5, name: "Pet Hair Remover Roller", image: "🐾", score: 83, category: "Pets", orders: 7890, revenue: "$158K", adCount: 134, trend: [18, 25, 30, 35, 38, 45, 55, 62, 70, 83], platform: "TikTok", price: "$19.99", aliexpressPrice: "$3.50", profit: "$16.49" },
  { id: 6, name: "Magnetic Phone Mount", image: "📱", score: 81, category: "Tech", orders: 11200, revenue: "$224K", adCount: 178, trend: [30, 35, 32, 40, 45, 50, 55, 62, 70, 81], platform: "Facebook", price: "$17.99", aliexpressPrice: "$2.80", profit: "$15.19" },
  { id: 7, name: "Cloud Slides Sandals", image: "☁️", score: 79, category: "Fashion", orders: 22400, revenue: "$672K", adCount: 445, trend: [50, 55, 52, 58, 60, 65, 68, 72, 75, 79], platform: "TikTok", price: "$27.99", aliexpressPrice: "$5.50", profit: "$22.49" },
  { id: 8, name: "UV Sanitizer Box", image: "🔬", score: 76, category: "Health", orders: 5600, revenue: "$168K", adCount: 98, trend: [10, 18, 25, 30, 38, 45, 52, 60, 68, 76], platform: "Instagram", price: "$32.99", aliexpressPrice: "$9.20", profit: "$23.79" },
  { id: 9, name: "Mini Drone Camera", image: "🚁", score: 92, category: "Tech", orders: 6700, revenue: "$469K", adCount: 201, trend: [22, 28, 35, 45, 55, 60, 72, 80, 88, 92], platform: "Facebook", price: "$69.99", aliexpressPrice: "$18.50", profit: "$51.49" },
  { id: 10, name: "Silk Pillowcase Set", image: "🛏️", score: 85, category: "Home & Living", orders: 18300, revenue: "$366K", adCount: 223, trend: [35, 40, 38, 45, 50, 58, 65, 72, 78, 85], platform: "Instagram", price: "$22.99", aliexpressPrice: "$4.80", profit: "$18.19" },
  { id: 11, name: "Resistance Bands Set", image: "💪", score: 77, category: "Fitness", orders: 14500, revenue: "$217K", adCount: 189, trend: [28, 32, 30, 38, 42, 48, 55, 60, 68, 77], platform: "TikTok", price: "$14.99", aliexpressPrice: "$3.20", profit: "$11.79" },
  { id: 12, name: "Aromatherapy Diffuser", image: "🕯️", score: 82, category: "Home & Living", orders: 9800, revenue: "$294K", adCount: 167, trend: [20, 28, 35, 40, 48, 55, 60, 68, 75, 82], platform: "Facebook", price: "$28.99", aliexpressPrice: "$7.50", profit: "$21.49" },
];

export const ads: Ad[] = [
  { id: 1, headline: "Transform Your Room Into A Galaxy ✨", brand: "StarLights Co.", platform: "Facebook", country: "US", likes: 45200, comments: 3210, shares: 8940, image: "🌌", daysRunning: 34, cta: "Shop Now", createdAt: "2026-01-23" },
  { id: 2, headline: "Fix Your Posture In 30 Days 💪", brand: "PosturePro", platform: "TikTok", country: "US", likes: 128000, comments: 8450, shares: 22100, image: "🧘", daysRunning: 21, cta: "Get Yours", createdAt: "2026-02-05" },
  { id: 3, headline: "Never Forget To Hydrate Again 💧", brand: "HydroSmart", platform: "Instagram", country: "UK", likes: 23400, comments: 1890, shares: 5670, image: "💧", daysRunning: 18, cta: "Learn More", createdAt: "2026-02-08" },
  { id: 4, headline: "Fresh Smoothies Anywhere You Go 🥤", brand: "BlendJet", platform: "Facebook", country: "US", likes: 67800, comments: 4560, shares: 12300, image: "🥤", daysRunning: 45, cta: "Order Now", createdAt: "2026-01-12" },
  { id: 5, headline: "Pet Owners NEED This! 🐾", brand: "FurFree", platform: "TikTok", country: "CA", likes: 89500, comments: 6780, shares: 15600, image: "🐾", daysRunning: 12, cta: "Shop Now", createdAt: "2026-02-14" },
  { id: 6, headline: "The Last Phone Mount You'll Ever Buy 📱", brand: "MagMount", platform: "Facebook", country: "US", likes: 34500, comments: 2340, shares: 6780, image: "📱", daysRunning: 28, cta: "Buy Now", createdAt: "2026-01-29" },
  { id: 7, headline: "Walking On Clouds ☁️ Literally", brand: "CloudWalk", platform: "TikTok", country: "US", likes: 234000, comments: 18900, shares: 45600, image: "☁️", daysRunning: 60, cta: "Get 50% Off", createdAt: "2025-12-28" },
  { id: 8, headline: "Kill 99.9% of Germs In Minutes 🔬", brand: "PureBox", platform: "Instagram", country: "AU", likes: 12300, comments: 890, shares: 3450, image: "🔬", daysRunning: 15, cta: "Shop Now", createdAt: "2026-02-11" },
  { id: 9, headline: "4K Drone Under $70?! 🚁", brand: "SkyView", platform: "Facebook", country: "US", likes: 56700, comments: 4230, shares: 11200, image: "🚁", daysRunning: 22, cta: "Order Now", createdAt: "2026-02-04" },
  { id: 10, headline: "Silk Pillowcase = Better Skin ✨", brand: "SilkDreams", platform: "Instagram", country: "US", likes: 78900, comments: 5670, shares: 16700, image: "🛏️", daysRunning: 38, cta: "Shop Now", createdAt: "2026-01-19" },
];

export const competitors: Competitor[] = [
  { id: 1, name: "TrendyFinds Store", logo: "🏪", revenue: "$2.4M/mo", products: 342, adSpend: "$180K/mo", topProduct: "LED Galaxy Projector", growth: 24, platform: "Shopify" },
  { id: 2, name: "GadgetHub Pro", logo: "⚡", revenue: "$1.8M/mo", products: 215, adSpend: "$140K/mo", topProduct: "Mini Drone Camera", growth: 18, platform: "WooCommerce" },
  { id: 3, name: "LifeStyle Essentials", logo: "🌿", revenue: "$3.1M/mo", products: 567, adSpend: "$250K/mo", topProduct: "Cloud Slides Sandals", growth: 31, platform: "Shopify" },
  { id: 4, name: "PetParadise Shop", logo: "🐶", revenue: "$890K/mo", products: 128, adSpend: "$65K/mo", topProduct: "Pet Hair Remover", growth: 15, platform: "Shopify" },
  { id: 5, name: "TechDrop Elite", logo: "🔋", revenue: "$1.5M/mo", products: 189, adSpend: "$120K/mo", topProduct: "Magnetic Phone Mount", growth: 22, platform: "Shopify" },
  { id: 6, name: "HomeVibes Co.", logo: "🏠", revenue: "$2.1M/mo", products: 298, adSpend: "$160K/mo", topProduct: "Aromatherapy Diffuser", growth: 27, platform: "WooCommerce" },
];

export const dashboardMetrics = {
  productsTracked: 24580,
  winningProducts: 1243,
  adsAnalyzed: 892400,
  avgROI: 340,
};

export const categories = [
  "All",
  "Home & Living",
  "Health",
  "Fitness",
  "Kitchen",
  "Pets",
  "Tech",
  "Fashion",
  "Beauty",
  "Toys",
];

export const platforms = ["All", "Facebook", "Instagram", "TikTok", "Google"];
export const countries = ["All", "US", "UK", "CA", "AU", "DE", "FR"];

export function getScoreClass(score: number): string {
  if (score >= 80) return 'text-emerald-500';
  if (score >= 60) return 'text-amber-500';
  return 'text-red-500';
}

export function getScoreBg(score: number): string {
  if (score >= 80) return 'bg-emerald-500/10 border-emerald-500/30';
  if (score >= 60) return 'bg-amber-500/10 border-amber-500/30';
  return 'bg-red-500/10 border-red-500/30';
}

export function formatNumber(num: number): string {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
}
