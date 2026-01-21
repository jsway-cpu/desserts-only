"use client";

import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal, MapPin, Phone, Instagram, ExternalLink } from "lucide-react";
import Badge from "@/components/ui/badge";
import Button from "@/components/ui/button";
import Modal from "@/components/ui/modal";
import { Dessert } from "@/lib/types";
import { DEMO_DESSERTS } from "@/lib/demo-data";

function uniqueTags(items: Dessert[]) {
  const set = new Set<string>();
  items.forEach((d) => d.tags.forEach((t) => set.add(t)));
  return Array.from(set).sort((a, b) => a.localeCompare(b));
}

export default function Feed() {
  const [desserts, setDesserts] = useState<Dessert[]>(DEMO_DESSERTS);
  const [q, setQ] = useState("");
  const [tag, setTag] = useState<string | null>(null);
  const [active, setActive] = useState<Dessert | null>(null);
  const [filtersOpen, setFiltersOpen] = useState(false);

  // Optional: if you wire Supabase later, swap this for a fetch to /api/desserts
  useEffect(() => {
    // keep demo for now
  }, []);

  const tags = useMemo(() => uniqueTags(desserts), [desserts]);

  const filtered = useMemo(() => {
    const query = q.trim().toLowerCase();
    return desserts.filter((d) => {
      const matchesQuery =
        !query ||
        d.title.toLowerCase().includes(query) ||
        d.bakery.name.toLowerCase().includes(query) ||
        d.tags.some((t) => t.toLowerCase().includes(query));
      const matchesTag = !tag || d.tags.includes(tag);
      return matchesQuery && matchesTag;
    });
  }, [desserts, q, tag]);

  return (
    <div className="min-h-dvh bg-black">
      {/* Top bar */}
      <header className="fixed top-0 left-0 right-0 z-40 mx-auto max-w-md px-4 pt-4">
        <div className="rounded-3xl border border-white/10 bg-black/60 backdrop-blur-md p-3">
          <div className="flex items-center gap-2">
            <div className="text-sm font-semibold tracking-tight">Desserts Only</div>
            <span className="ml-2 rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-white/80">OKC</span>
          </div>

          <div className="mt-2 flex items-center gap-2">
            <div className="flex w-full items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
              <Search size={16} className="text-white/70" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search cookies, cake, vegan…"
                className="w-full bg-transparent text-sm outline-none placeholder:text-white/40"
              />
            </div>
            <button
              type="button"
              onClick={() => setFiltersOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5"
              aria-label="Filters"
            >
              <SlidersHorizontal size={16} />
            </button>
          </div>

          {tag && (
            <div className="mt-2 flex items-center gap-2">
              <Badge active>{tag}</Badge>
              <button
                onClick={() => setTag(null)}
                className="text-xs text-white/70 underline underline-offset-4"
                type="button"
              >
                Clear
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Feed */}
      <div className="mx-auto max-w-md">
        <div className="feed-snap h-dvh overflow-y-scroll">
          <div className="h-24" />
          {filtered.map((d) => (
            <article key={d.id} className="feed-item relative h-dvh">
              {/* media */}
              {d.mediaType === "video" ? (
                <video
                  className="absolute inset-0 h-full w-full object-cover"
                  src={d.mediaUrl}
                  muted
                  playsInline
                  loop
                  autoPlay
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img className="absolute inset-0 h-full w-full object-cover" src={d.mediaUrl} alt={d.title} />
              )}

              {/* gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/40" />

              {/* right rail */}
              <div className="absolute right-4 bottom-28 flex flex-col items-center gap-3">
                <button
                  type="button"
                  onClick={() => setActive(d)}
                  className="rounded-2xl bg-white/10 border border-white/10 px-3 py-2 text-xs font-semibold"
                >
                  Details
                </button>
              </div>

              {/* bottom info */}
              <div className="absolute left-0 right-0 bottom-0 px-4 pb-6">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <div className="text-lg font-semibold leading-tight">{d.title}</div>
                    <div className="mt-1 flex items-center gap-2 text-sm text-white/80">
                      <MapPin size={14} />
                      <span>{d.bakery.name}</span>
                      <span className="text-white/50">•</span>
                      <span className="text-white/60">{d.bakery.city}</span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {d.tags.slice(0, 4).map((t) => (
                        <button key={t} type="button" onClick={() => setTag(t)}>
                          <Badge active={tag === t}>{t}</Badge>
                        </button>
                      ))}
                    </div>
                  </div>

                  {d.price && (
                    <div className="rounded-2xl bg-white/10 border border-white/10 px-3 py-2 text-sm font-semibold">
                      {d.price}
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
          <div className="h-10" />
        </div>
      </div>

      {/* Filters modal */}
      <Modal open={filtersOpen} onClose={() => setFiltersOpen(false)} title="Filters">
        <div className="space-y-3">
          <div className="text-sm text-white/70">Tap a tag to filter the feed.</div>
          <div className="flex flex-wrap gap-2">
            {tags.map((t) => (
              <button key={t} type="button" onClick={() => { setTag(t); setFiltersOpen(false); }}>
                <Badge active={tag === t}>{t}</Badge>
              </button>
            ))}
          </div>
        </div>
      </Modal>

      {/* Details modal */}
      <Modal open={Boolean(active)} onClose={() => setActive(null)} title={active?.bakery.name ?? "Dessert"}>
        {active && (
          <div className="space-y-4">
            <div>
              <div className="text-sm text-white/80">{active.title}</div>
              {active.bakery.address && <div className="mt-1 text-xs text-white/60">{active.bakery.address}</div>}
            </div>

            <div className="grid grid-cols-1 gap-2">
              {active.bakery.phone && (
                <Button href={`tel:${active.bakery.phone.replace(/[^0-9+]/g, "")}`}>
                  <span className="inline-flex items-center justify-center gap-2">
                    <Phone size={16} /> Call
                  </span>
                </Button>
              )}

              {active.bakery.instagram && (
                <Button
                  variant="ghost"
                  href={`https://instagram.com/${active.bakery.instagram.replace(/^@/, "")}`}
                >
                  <span className="inline-flex items-center justify-center gap-2">
                    <Instagram size={16} /> Instagram
                  </span>
                </Button>
              )}

              {active.bakery.website && (
                <Button variant="ghost" href={active.bakery.website}>
                  <span className="inline-flex items-center justify-center gap-2">
                    <ExternalLink size={16} /> Website / Order
                  </span>
                </Button>
              )}
            </div>

            <div className="text-xs text-white/50">
              Next: add “Featured” slots + a bakery submission form.
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
