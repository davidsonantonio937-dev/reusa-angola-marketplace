import iphone from "@/assets/reusa-iphone.jpg";
import consoleImage from "@/assets/reusa-console.jpg";
import headphones from "@/assets/reusa-headphones.jpg";
import laptop from "@/assets/reusa-laptop.jpg";
import iphoneVideo from "@/assets/reusa-video-iphone.mp4.asset.json";
import consoleVideo from "@/assets/reusa-video-console.mp4.asset.json";

export type Listing = {
  id: string;
  title: string;
  enTitle: string;
  description?: string;
  sellerId?: string;
  images?: string[];
  status?: string;
  neighborhood?: string;
  serialNumber?: string;
  price: number;
  category: string;
  province: string;
  municipality?: string;
  state: string;
  image: string;
  seller: string;
  rating: number;
  passport: string;
  verified: boolean;
  views: number;
  messages: number;
  risk: "low" | "medium" | "high";
  video?: string;
};

export const SEED_LISTINGS: Listing[] = [
  { id: "iphone-13", title: "iPhone 13 • 128 GB", enTitle: "iPhone 13 • 128 GB", price: 350000, category: "Telemóveis", province: "Luanda", state: "Pouco usado", image: iphone, seller: "Ana Manuel", rating: 4.9, passport: "AO-IPHONE-8842", verified: true, views: 1284, messages: 28, risk: "low", video: iphoneVideo.url },
  { id: "ps5", title: "PlayStation 5 • 2 comandos", enTitle: "PlayStation 5 • 2 controllers", price: 450000, category: "PlayStation", province: "Luanda", state: "Como novo", image: consoleImage, seller: "Carlos Paulo", rating: 4.8, passport: "AO-PS5-1937", verified: true, views: 876, messages: 16, risk: "low", video: consoleVideo.url },
  { id: "macbook", title: "Portátil • Core i7, 16 GB", enTitle: "Laptop • Core i7, 16 GB", price: 620000, category: "Computadores", province: "Benguela", state: "Pouco usado", image: laptop, seller: "Marta Lemos", rating: 4.7, passport: "", verified: true, views: 552, messages: 9, risk: "low" },
  { id: "headphones", title: "Auscultadores sem fios", enTitle: "Wireless headphones", price: 85000, category: "TV e Áudio", province: "Luanda", state: "Usado", image: headphones, seller: "João Miguel", rating: 4.5, passport: "", verified: false, views: 309, messages: 7, risk: "low" },
  { id: "iphone-viana", title: "iPhone 13 • bom estado", enTitle: "iPhone 13 • good condition", price: 125000, category: "Telemóveis", province: "Luanda", state: "Usado", image: iphone, seller: "Perfil recente", rating: 3.1, passport: "", verified: false, views: 214, messages: 4, risk: "high" },
  { id: "sofa", title: "Sofá de 3 lugares", enTitle: "Three-seat sofa", price: 210000, category: "Casa", province: "Huíla", state: "Pouco usado", image: headphones, seller: "Pedro Joaquim", rating: 4.6, passport: "", verified: true, views: 394, messages: 8, risk: "low" },
  { id: "motorcycle", title: "Moto 150 cc • revisada", enTitle: "150 cc motorcycle • serviced", price: 1450000, category: "Mota", province: "Benguela", state: "Usado", image: laptop, seller: "Oficina Sul", rating: 4.8, passport: "AO-MOTO-2201", verified: true, views: 734, messages: 18, risk: "medium" },
  { id: "camera", title: "Câmara digital compacta", enTitle: "Compact digital camera", price: 185000, category: "Eletrónica", province: "Luanda", state: "Pouco usado", image: consoleImage, seller: "Rosa Tavares", rating: 4.9, passport: "AO-CAMERA-5104", verified: true, views: 401, messages: 13, risk: "low", video: consoleVideo.url },
  { id: "jacket", title: "Casaco de ganga • tamanho M", enTitle: "Denim jacket • size M", price: 18000, category: "Roupa", province: "Luanda", state: "Pouco usado", image: headphones, seller: "Luísa Neto", rating: 4.7, passport: "", verified: true, views: 188, messages: 5, risk: "low" },
  { id: "sneakers", title: "Ténis desportivos • nº 42", enTitle: "Sports sneakers • size 42", price: 25000, category: "Roupa", province: "Huambo", state: "Como novo", image: consoleImage, seller: "Edson Ferreira", rating: 4.6, passport: "", verified: true, views: 142, messages: 3, risk: "low" },
  { id: "tv-43", title: "Smart TV 43 polegadas", enTitle: "43-inch Smart TV", price: 240000, category: "TV e Áudio", province: "Benguela", state: "Pouco usado", image: laptop, seller: "Rita Sebastião", rating: 4.8, passport: "AO-TV-3310", verified: true, views: 511, messages: 11, risk: "low" },
  { id: "ps4-games", title: "Pack de jogos PlayStation", enTitle: "PlayStation games bundle", price: 60000, category: "PlayStation", province: "Huíla", state: "Usado", image: consoleImage, seller: "Nelson Dias", rating: 4.4, passport: "", verified: false, views: 97, messages: 2, risk: "low" },
  { id: "desktop", title: "Computador de secretária • i5", enTitle: "Desktop computer • i5", price: 280000, category: "Computadores", province: "Luanda", state: "Usado", image: laptop, seller: "Tech Kilamba", rating: 4.6, passport: "", verified: true, views: 266, messages: 6, risk: "low" },
  { id: "scooter", title: "Scooter 125 cc", enTitle: "125 cc scooter", price: 980000, category: "Mota", province: "Luanda", state: "Pouco usado", image: laptop, seller: "Moto Talatona", rating: 4.5, passport: "AO-MOTO-4108", verified: true, views: 320, messages: 9, risk: "low" },
  { id: "table", title: "Mesa de jantar com 4 cadeiras", enTitle: "Dining table with 4 chairs", price: 195000, category: "Casa", province: "Luanda", state: "Usado", image: headphones, seller: "Fátima Costa", rating: 4.7, passport: "", verified: true, views: 205, messages: 4, risk: "low" },
  { id: "fridge", title: "Frigorífico combinado 300 L", enTitle: "300 L fridge-freezer", price: 230000, category: "Eletrodomésticos", province: "Luanda", municipality: "Talatona", state: "Usado", image: laptop, seller: "Casa Viva", rating: 4.6, passport: "", verified: true, views: 177, messages: 5, risk: "low" },
  { id: "charger", title: "Carregador rápido + cabo USB-C", enTitle: "Fast charger + USB-C cable", price: 9000, category: "Acessórios", province: "Luanda", state: "Novo", image: headphones, seller: "Ana Manuel", rating: 4.9, passport: "", verified: true, views: 88, messages: 2, risk: "low" },
  { id: "bike-kids", title: "Bicicleta infantil", enTitle: "Kids bicycle", price: 35000, category: "Outros", province: "Huambo", state: "Muito usado", image: consoleImage, seller: "Pedro Joaquim", rating: 4.6, passport: "", verified: true, views: 64, messages: 1, risk: "low" },
];

export const CATEGORIES = [
  { name: "Telemóveis", icon: "smartphone", color: "rose" },
  { name: "Computadores", icon: "laptop", color: "cyan" },
  { name: "PlayStation", icon: "gamepad", color: "green" },
  { name: "Mota", icon: "bike", color: "orange" },
  { name: "TV e Áudio", icon: "tv", color: "purple" },
  { name: "Roupa", icon: "shirt", color: "yellow" },
  { name: "Casa", icon: "sofa", color: "blue" },
  { name: "Eletrónica", icon: "camera", color: "cyan" },
  { name: "Eletrodomésticos", icon: "sofa", color: "green" },
  { name: "Acessórios", icon: "smartphone", color: "orange" },
  { name: "Outros", icon: "shirt", color: "purple" },
];

export const ANGOLA_PROVINCES = ["Luanda", "Benguela", "Huíla", "Huambo", "Cabinda", "Namibe", "Bié", "Uíge", "Cuanza Sul", "Cuanza Norte", "Malanje", "Moxico", "Lunda Norte", "Lunda Sul", "Cunene", "Zaire", "Bengo", "Cuando Cubango"];

export function evaluateListingPrice(price: number) {
  if (price > 0 && price < 180000) return "high" as const;
  return "low" as const;
}

export function releaseVaultFunds(code: string, expectedCode: string, attempts: number) {
  if (attempts >= 3) return { status: "locked" as const, attempts: 3 };
  if (!/^\d{4}$/.test(code) || code !== expectedCode) {
    const next = attempts + 1;
    return { status: next >= 3 ? ("locked" as const) : ("incorrect" as const), attempts: next };
  }
  return { status: "released" as const, attempts };
}

export function canViewReleaseCode(role: "guest" | "buyer" | "seller" | "admin" | "agent") {
  return role === "buyer";
}

export function releaseCodeExpiresAt(now: number) {
  return now + 24 * 60 * 60 * 1000;
}
export const DEFAULT_FEE_PERCENT = 5;

export function vaultBreakdown(price: number, feePercent: number) {
  const fee = Math.round((price * feePercent) / 100);
  return { fee, total: price + fee, sellerNet: price - fee };
}

export function receiptMatchesTotal(amount: number, price: number, fee: number) {
  return amount === price + fee;
}

export type AppRole = "guest" | "buyer" | "seller" | "admin" | "agent";
const SELLER_PANELS = ["publish", "dashboard"];
const MEMBER_PANELS = ["identity", "chat", "wallet", "notifications", "report", "review", "vault", "receipt", "delivery"];

export function canOpenPanel(role: AppRole, panel: string) {
  if (panel === "account" || panel === "support") return role !== "guest";
  if (panel === "agent") return role === "agent";
  if (panel === "admin") return role === "admin";
  if (SELLER_PANELS.includes(panel)) return role === "seller";
  if (MEMBER_PANELS.includes(panel)) return role === "buyer" || role === "seller";
  return true;
}
