import type { Database } from "@/integrations/supabase/types";
import type { Listing } from "./reusa-demo";

export type StoredListing = Database["public"]["Tables"]["listings"]["Row"];

export function listingFromCloud(row: StoredListing): Listing {
  const video = row.video_url && !row.video_url.startsWith("blob:") ? row.video_url : null;
  return {
    id: row.id,
    sellerId: row.seller_id,
    title: row.title,
    enTitle: row.title,
    description: row.description,
    price: row.price_kz,
    category: row.category,
    province: row.province,
    municipality: row.municipality,
    state: row.item_condition,
    image: row.image_urls.find((url) => !url.startsWith("blob:")) ?? "",
    seller: "Vendedor",
    rating: 0,
    passport: row.passport_code ?? "",
    verified: false,
    views: row.views,
    messages: 0,
    risk: row.risk_level === "high" ? "high" : row.risk_level === "medium" ? "medium" : "low",
    ...(video ? { video } : {}),
  };
}

// Cloud rows win over stale browser copies, while demonstration listings remain local.
export function mergeCloudListings(cloud: Listing[], local: Listing[]): Listing[] {
  const ids = new Set(cloud.map((listing) => listing.id));
  return [...cloud, ...local.filter((listing) => !ids.has(listing.id))];
}

export function belongsToSeller(listing: Listing, account: { id: string; full_name: string }, localIds: string[]): boolean {
  return listing.sellerId
    ? listing.sellerId === account.id
    : listing.seller === account.full_name || localIds.includes(listing.id);
}