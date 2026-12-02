import { describe, expect, it } from "vitest";
import { belongsToSeller, listingFromCloud, mergeCloudListings, type StoredListing } from "@/lib/reusa-listings";

const stored: StoredListing = {
  id: "saved-product", seller_id: "seller-one", title: "Moto publicada", description: "Descrição escrita pelo vendedor",
  price_kz: 35000000, category: "Mota", province: "Luanda", municipality: "Viana", item_condition: "Usado",
  image_urls: ["data:image/jpeg;base64,photograph"], video_url: "data:video/mp4;base64,video",
  status: "active", passport_code: null, risk_level: "low", views: 7, created_at: "2026-12-02T00:00:00Z",
};

describe("Saved listings reopening", () => {
  it("restores a saved product and its media with no browser copy", () => {
    const result = mergeCloudListings([listingFromCloud(stored)], []);
    expect(result).toHaveLength(1);
    expect(result[0]).toMatchObject({ id: "saved-product", description: "Descrição escrita pelo vendedor", price: 35000000,
      image: "data:image/jpeg;base64,photograph", video: "data:video/mp4;base64,video" });
  });
  it("does not duplicate a saved product or replace its media with stale local data", () => {
    const saved = listingFromCloud(stored);
    expect(mergeCloudListings([saved], [{ ...saved, image: "blob:expired" }])).toEqual([saved]);
  });
  it("retains demonstration products separately", () => {
    const saved = listingFromCloud(stored);
    const demo = { ...saved, id: "demo-product" };
    expect(mergeCloudListings([saved], [demo]).map((item) => item.id)).toEqual(["saved-product", "demo-product"]);
  });
  it("assigns a cloud product to its seller UUID, even without local state", () => {
    const saved = listingFromCloud(stored);
    expect(belongsToSeller(saved, { id: "seller-one", full_name: "Paulo António" }, [])).toBe(true);
    expect(belongsToSeller(saved, { id: "another-seller", full_name: "Vendedor" }, [saved.id])).toBe(false);
  });
  it("never presents an expired blob address as a recovered cloud video", () => {
    expect(listingFromCloud({ ...stored, video_url: "blob:expired" }).video).toBeUndefined();
  });
});