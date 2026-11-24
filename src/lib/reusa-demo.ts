import iphone from "@/assets/reusa-iphone.jpg";
import consoleImage from "@/assets/reusa-console.jpg";
import headphones from "@/assets/reusa-headphones.jpg";
import laptop from "@/assets/reusa-laptop.jpg";

export type Listing = {
  id: string;
  title: string;
  enTitle: string;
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
};

export const SEED_LISTINGS: Listing[] = [
  { id: "iphone-13", title: "iPhone 13 • 128 GB", enTitle: "iPhone 13 • 128 GB", price: 350000, category: "Telemóveis", province: "Luanda", state: "Pouco usado", image: iphone, seller: "Ana Manuel", rating: 4.9, passport: "AO-IPHONE-8842", verified: true, views: 1284, messages: 28, risk: "low" },
  { id: "ps5", title: "PlayStation 5 • 2 comandos", enTitle: "PlayStation 5 • 2 controllers", price: 450000, category: "PlayStation", province: "Luanda", state: "Como novo", image: consoleImage, seller: "Carlos Paulo", rating: 4.8, passport: "AO-PS5-1937", verified: true, views: 876, messages: 16, risk: "low" },
  { id: "macbook", title: "Portátil • Core i7, 16 GB", enTitle: "Laptop • Core i7, 16 GB", price: 620000, category: "Computadores", province: "Benguela", state: "Pouco usado", image: laptop, seller: "Marta Lemos", rating: 4.7, passport: "", verified: true, views: 552, messages: 9, risk: "low" },
  { id: "headphones", title: "Auscultadores sem fios", enTitle: "Wireless headphones", price: 85000, category: "TV e Áudio", province: "Luanda", state: "Usado", image: headphones, seller: "João Miguel", rating: 4.5, passport: "", verified: false, views: 309, messages: 7, risk: "low" },
  { id: "iphone-viana", title: "iPhone 13 • bom estado", enTitle: "iPhone 13 • good condition", price: 125000, category: "Telemóveis", province: "Luanda", state: "Usado", image: iphone, seller: "Perfil recente", rating: 3.1, passport: "", verified: false, views: 214, messages: 4, risk: "high" },
  { id: "sofa", title: "Sofá de 3 lugares", enTitle: "Three-seat sofa", price: 210000, category: "Casa", province: "Huíla", state: "Pouco usado", image: headphones, seller: "Pedro Joaquim", rating: 4.6, passport: "", verified: true, views: 394, messages: 8, risk: "low" },
  { id: "motorcycle", title: "Moto 150 cc • revisada", enTitle: "150 cc motorcycle • serviced", price: 1450000, category: "Mota", province: "Benguela", state: "Usado", image: laptop, seller: "Oficina Sul", rating: 4.8, passport: "AO-MOTO-2201", verified: true, views: 734, messages: 18, risk: "medium" },
  { id: "camera", title: "Câmara digital compacta", enTitle: "Compact digital camera", price: 185000, category: "Eletrónica", province: "Luanda", state: "Pouco usado", image: consoleImage, seller: "Rosa Tavares", rating: 4.9, passport: "AO-CAMERA-5104", verified: true, views: 401, messages: 13, risk: "low" },
];

export const CATEGORIES = [
  { name: "Telemóveis", icon: "smartphone", color: "rose" },
  { name: "Computadores", icon: "laptop", color: "cyan" },
  { name: "PlayStation", icon: "gamepad", color: "green" },
  { name: "Mota", icon: "bike", color: "orange" },
  { name: "TV e Áudio", icon: "tv", color: "purple" },
  { name: "Roupa", icon: "shirt", color: "yellow" },
  { name: "Casa", icon: "sofa", color: "blue" },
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

export function canViewReleaseCode(role: "guest" | "buyer" | "seller" | "admin") {
  return role === "buyer";
}

export function releaseCodeExpiresAt(now: number) {
  return now + 24 * 60 * 60 * 1000;
}