import { createServerFn } from "@tanstack/react-start";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { listingFromCloud } from "./reusa-listings";

export const getActiveListings = createServerFn({ method: "GET" }).handler(async () => {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) throw new Error("Não foi possível carregar os anúncios guardados.");
  const client = createClient<Database>(url, key, {
    auth: { persistSession: false, autoRefreshToken: false, storage: undefined },
    global: {
      fetch: (input, init) => {
        const headers = new Headers(input instanceof Request ? input.headers : undefined);
        new Headers(init?.headers).forEach((value, name) => headers.set(name, value));
        if (key.startsWith("sb_") && headers.get("Authorization") === `Bearer ${key}`) headers.delete("Authorization");
        headers.set("apikey", key);
        return fetch(input, { ...init, headers });
      },
    },
  });
  const listings = [];
  for (let offset = 0; ; offset += 100) {
    const { data, error } = await client.from("listings")
      .select("id,seller_id,title,category,description,price_kz,province,municipality,item_condition,image_urls,video_url,status,passport_code,risk_level,views,created_at")
      .eq("status", "active").order("created_at", { ascending: false }).order("id")
      .range(offset, offset + 99);
    if (error) throw new Error("Não foi possível carregar os anúncios guardados. Tenta novamente.");
    listings.push(...data.map(listingFromCloud));
    if (data.length < 100) return listings;
  }
});