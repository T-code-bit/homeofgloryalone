import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Quote, ShieldCheck, Star } from "lucide-react";
import Layout from "@/components/site/Layout";
import { TEAM } from "@/lib/hoga";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Our Team — Home of Glory Orphanage (HOGA)" },
      { name: "description", content: "Meet the leadership team of Home of Glory Orphanage (HOGA) in East Reru, West Seme, Kisumu County — the people caring for orphaned and vulnerable children every day." },
    ],
    links: [{ rel: "canonical", href: "https://hoga.tribaltechnexus.co.ke/team" }],
  }),
  component: TeamPage,
});

const GRADIENTS = [
  "from-[#073b3a] via-[#0b6b5e] to-[#159a72]",
  "from-[#7c2d12] via-[#c2410c] to-[#f59e0b]",
  "from-[#831843] via-[#be185d] to-[#f472b6]",
  "from-[#1e3a8a] via-[#2563eb] to-[#38bdf8]",
  "from-[#365314] via-[#65a30d] to-[#a3e635]",
  "from-[#581c87] via-[#9333ea] to-[#c084fc]",
  "from-[#7f1d1d] via-[#dc2626] to-[#fb923c]",
  "from-[#134e4a] via-[#0f766e] to-[#2dd4bf]",
  "from-[#713f12] via-[#ca8a04] to-[#facc15]",
];

function TeamPage() {
  return (
    <Layout>
      <section className="bg-gradient-to-br from-[#fff7e0] via-white to-[#e6fff2]">
        <div className="container-page py-16 md:py-24 text-center">
          <p className="eyebrow mb-4">Meet the team</p>
          <h1 className="font-display text-5xl md:text-7xl text-balance max-w-4xl mx-auto">
            The people behind <span className="text-royal">the home.</span>
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-lg md:text-xl text-muted-foreground leading-relaxed">
            A clearly named leadership team serving the children every day — with faith, order,
            transparency and love. Hear it from each of them.
          </p>
          <div className="mt-8 inline-flex flex-col items-center rounded-full border border-gold/50 bg-white/80 px-6 py-3 shadow-sm">
            <div className="flex items-center gap-1 text-gold" aria-label="Five-star standard of care">
              {[0, 1, 2, 3, 4].map((i) => (<Star key={i} className="h-4 w-4 fill-current" />))}
            </div>
            <p className="mt-1 font-mono text-[10px] tracking-[0.22em] uppercase text-muted-foreground">Five-star standard of care</p>
          </div>
        </div>
      </section>

      <section className="container-page py-14 md:py-20">
        <div className="flex flex-col gap-10 md:gap-16">
          {TEAM.map((person, index) => {
            const reversed = index % 2 === 1;
            return (
              <article
                key={person.name}
                className={`grid items-stretch gap-0 overflow-hidden rounded-[2rem] bg-white shadow-xl ring-1 ring-hairline md:grid-cols-2 ${reversed ? "" : ""}`}
              >
                {/* Portrait side */}
                <div className={`relative min-h-72 md:min-h-[26rem] ${reversed ? "md:order-2" : "md:order-1"}`}>
                  {person.img ? (
                    <img
                      src={person.img}
                      alt={`${person.name}, ${person.role} at Home of Glory Orphanage`}
                      className="absolute inset-0 h-full w-full object-cover object-[52%_15%]"
                      width={800}
                      height={600}
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className={`absolute inset-0 grid place-items-center bg-gradient-to-br ${GRADIENTS[index % GRADIENTS.length]}`}>
                      <div className="text-center px-6">
                        <div className="mx-auto grid h-28 w-28 md:h-36 md:w-36 place-items-center rounded-full bg-white/15 font-display text-4xl md:text-5xl font-bold text-white ring-4 ring-white/30 backdrop-blur">
                          {person.initials}
                        </div>
                        <p className="mt-5 font-serif text-2xl md:text-3xl text-white">{person.name}</p>
                        <p className="mt-1 font-mono text-[10px] tracking-[0.26em] uppercase text-white/80">{person.role}</p>
                      </div>
                    </div>
                  )}
                  {person.img && (
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent p-6 pt-16">
                      <p className="font-serif text-2xl md:text-3xl text-white">{person.name}</p>
                      <p className="mt-1 font-mono text-[10px] tracking-[0.26em] uppercase text-gold">{person.role}</p>
                    </div>
                  )}
                </div>

                {/* Statement side */}
                <div className={`flex flex-col justify-center p-8 md:p-12 ${reversed ? "md:order-1 md:text-right md:items-end" : "md:order-2"}`}>
                  <Quote className="h-9 w-9 text-gold fill-current" aria-hidden="true" />
                  <blockquote className="mt-5 font-serif text-2xl md:text-[1.9rem] leading-snug text-ink text-balance">
                    “{person.statement}”
                  </blockquote>
                  <div className={`mt-7 flex items-center gap-3 ${reversed ? "md:flex-row-reverse" : ""}`}>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-royal font-display text-sm font-bold text-white">
                      {person.initials}
                    </span>
                    <span className={reversed ? "md:text-right" : ""}>
                      <span className="block font-semibold text-ink">{person.name}</span>
                      <span className="block text-sm text-muted-foreground">{person.role} · Home of Glory Orphanage</span>
                    </span>
                    <ShieldCheck className="h-5 w-5 shrink-0 text-royal" aria-hidden="true" />
                  </div>
                  <p className="mt-5 text-muted-foreground leading-relaxed">{person.note}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-14 md:mt-20 overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#073b3a] via-[#0b6b5e] to-[#f59e0b] text-white shadow-2xl">
          <div className="p-8 md:p-14 text-center">
            <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-gold">Plus the wider family</p>
            <h2 className="mt-4 font-display text-4xl md:text-6xl text-balance">15 staff &amp; 50 caregivers</h2>
            <p className="mt-5 max-w-2xl mx-auto text-lg text-white/85 leading-relaxed">
              Behind every named leader stands a wider family caring for children and youths
              across West Seme — cooking, teaching, nursing, mentoring and praying, every single day.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <Link to="/support" className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-white px-7 py-3.5 font-semibold text-ink shadow-lg transition hover:bg-gold">
                Support a Child <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link to="/contact" className="inline-flex min-h-[52px] items-center gap-2 rounded-full border border-white/50 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10">
                Talk to the Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
