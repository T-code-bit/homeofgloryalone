import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import Layout from "@/components/site/Layout";
import { GALLERY } from "@/lib/hoga";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Home of Glory Orphanage (HOGA)" },
      { name: "description", content: "Photos from Home of Glory Orphanage (HOGA) in East Reru, West Seme — meals, education, health, play, farming and daily life caring for orphaned and vulnerable children." },
    ],
    links: [{ rel: "canonical", href: "https://hoga.tribaltechnexus.co.ke/gallery" }],
  }),
  component: GalleryPage,
});

const CATEGORIES = ["All", ...Array.from(new Set(GALLERY.map((g) => g.category)))];

function GalleryPage() {
  const [active, setActive] = useState("All");
  const items = active === "All" ? GALLERY : GALLERY.filter((g) => g.category === active);
  return (
    <Layout>
      <section className="bg-gradient-to-br from-[#fff7e0] via-white to-[#e6fff2]">
        <div className="container-page py-16 md:py-24 text-center">
          <p className="eyebrow mb-4">Gallery · Life at HOGA</p>
          <h1 className="font-display text-5xl md:text-7xl text-balance max-w-4xl mx-auto">
            See the work, <span className="text-royal">meet the children.</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground leading-relaxed">
            Real photos from the home in East Reru — every picture matched to the work it shows:
            food and shelter, education, health, play, farming and family.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-2.5">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                aria-pressed={active === c}
                className={`min-h-[44px] rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                  active === c
                    ? "bg-ink text-paper shadow-lg"
                    : "bg-white text-ink ring-1 ring-hairline hover:ring-royal"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <figure
              key={item.img + item.title}
              className="premium-card group overflow-hidden rounded-[1.75rem] bg-white shadow-lg ring-1 ring-hairline"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={item.img}
                  alt={item.alt}
                  className="h-full w-full object-cover object-[50%_25%] transition duration-700 group-hover:scale-105"
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                />
                <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.18em] uppercase text-gold backdrop-blur">
                  {item.category}
                </span>
              </div>
              <figcaption className="p-6">
                <h2 className="font-serif text-2xl leading-tight text-ink">{item.title}</h2>
                <p className="mt-2.5 leading-relaxed text-muted-foreground">{item.description}</p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-14 overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#073b3a] via-[#0b6b5e] to-[#f59e0b] text-white shadow-2xl">
          <div className="p-8 md:p-14 text-center">
            <h2 className="font-display text-4xl md:text-5xl text-balance">Be part of the next photo.</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-white/85 leading-relaxed">
              Your support puts food on plates, books in hands and smiles on faces at Home of Glory.
            </p>
            <Link
              to="/support"
              className="mt-8 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-ink shadow-lg transition hover:bg-gold"
            >
              Support a Child <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
