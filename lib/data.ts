import { DEMO_DESSERTS } from "./demo-data";
import { Dessert } from "./types";
import { hasSupabase, supabase } from "./supabase";

type DessertRow = {
  id: string;
  title: string;
  media_type: "image" | "video";
  media_url: string;
  price: string | null;
  tags: string[] | null;
  bakery_id: string;
  bakeries: {
    id: string;
    name: string;
    city: string;
    instagram: string | null;
    phone: string | null;
    address: string | null;
    website: string | null;
  } | null;
};

export async function getDesserts(): Promise<Dessert[]> {
  if (!hasSupabase || !supabase) return DEMO_DESSERTS;

  // Requires a FK relationship desserts.bakery_id -> bakeries.id
  const { data, error } = await supabase
    .from("desserts")
    .select("id,title,media_type,media_url,price,tags,bakery_id,bakeries(id,name,city,instagram,phone,address,website)")
    .order("created_at", { ascending: false });

  if (error || !data) return DEMO_DESSERTS;

  return (data as DessertRow[])
    .filter((r) => r.bakeries)
    .map((r) => ({
      id: r.id,
      title: r.title,
      mediaType: r.media_type,
      mediaUrl: r.media_url,
      price: r.price ?? undefined,
      tags: r.tags ?? [],
      bakery: {
        id: r.bakeries!.id,
        name: r.bakeries!.name,
        city: r.bakeries!.city,
        instagram: r.bakeries!.instagram ?? undefined,
        phone: r.bakeries!.phone ?? undefined,
        address: r.bakeries!.address ?? undefined,
        website: r.bakeries!.website ?? undefined,
      },
    }));
}
