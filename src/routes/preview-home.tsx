import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Heart, GraduationCap, ShieldCheck, Sparkles, Users, HandHeart, MapPin } from "lucide-react";
import Layout, { ORG } from "@/components/site/Layout";
import { IMPACT, PROGRAMMES, VISION, MISSION, WHY_PARTNER, HISTORY } from "@/lib/hoga";
import Team from "@/components/site/Team";
import WorkDone from "@/components/site/WorkDone";
import Donation from "@/components/site/Donation";
import Videos from "@/components/site/Videos";
import SocialLinks from "@/components/site/SocialLinks";

/*
 * PREVIEW ONLY — alternative homepage style ("Sunrise Welcome").
 * The live homepage at / is untouched. If Tribal/George approve this
 * style, this hero replaces the one in routes/index.tsx.
 */
export const Route = createFileRoute("/preview-home")({
  head: () => ({
    meta: [
      { title: "Preview — Home of Glory Orphanage (HOGA) Sunrise Welcome style" },
      { name: "robots", content: "noindex, nofollow" },
      { name: "description", content: "Alternative homepage style preview for Home of Glory Orphanage (HOGA), East Reru, Kisumu County." },
    ],
    links: [{ rel: "canonical", href: "https://hoga.tribaltechnexus.co.ke/" }],
  }),
  component: PreviewHome,
});

const icons = [Heart, GraduationCap, ShieldCheck, Sparkles, Users, HandHeart];

function PreviewHome() {
  return (
    <Layout>
      {/* Preview ribbon */}
      <div className="bg-ink text-paper">
        <div className="container-page flex flex-wrap items-center justify-between gap-2 py-2.5 text-xs md:text-sm">
          <p className="font-mono tracking-[0.18em] uppercase">Preview style · Sunrise Welcome</p>
          <Link to="/" className="inline-flex min-h-[36px] items-center gap-1.5 font-semibold text-gold hover:text-paper transition">
            See current homepage <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* HERO — bright editorial split, kids photo clear and welcoming */}
      <section className="relative overflow-hidden bg-[linear-gradient(160deg,#fff8ea_0%,#fff3d6_38%,#e6fff2_78%,#ffe9dd_100%)]">
        <div aria-hidden="true" className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-gold/25 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-40 h-96 w-96 rounded-full bg-cobalt/20 blur-3xl" />
        <div className="container-page relative grid items-center gap-10 pb-10 pt-36 md:pb-16 md:pt-48 lg:grid-cols-[1.05fr_0.95fr] lg:grid-rows-[auto_auto] lg:gap-x-14 lg:gap-y-8">
          <div className="lg:col-start-1 lg:row-start-1">
            <p className="inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 font-mono text-[10px] md:text-[11px] tracking-[0.24em] uppercase text-royal shadow-sm ring-1 ring-hairline">
              <MapPin className="h-3.5 w-3.5 text-[#e85d2a]" /> Welcome · East Reru, Kisumu County
            </p>
            <h1 className="mt-5 font-display text-[clamp(2.6rem,8vw,4.7rem)] leading-[0.95] text-balance text-ink">
              Welcome home,<br />
              <span className="font-serif italic font-medium text-royal">where every child</span><br />
              is loved.
            </h1>
            <p className="mt-5 max-w-xl text-base md:text-lg leading-relaxed text-ink/75">
              Home of Glory Orphanage rescues, protects and cares for orphaned and vulnerable
              children — and empowers vulnerable youths through education, mentorship and
              vocational training. Come in, you are welcome here.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/support" className="group inline-flex min-h-[54px] items-center gap-3 rounded-full bg-[#e85d2a] px-7 py-3.5 text-sm font-bold text-white shadow-[0_18px_36px_-14px_rgba(232,93,42,0.85)] hover:bg-royal transition">
                Support a Child <ArrowUpRight className="h-4 w-4 group-hover:rotate-45 transition" />
              </Link>
              <Link to="/gallery" className="inline-flex min-h-[54px] items-center gap-3 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-ink shadow-lg ring-1 ring-hairline hover:bg-ink hover:text-paper transition">
                Meet the Children
              </Link>
            </div>
          </div>

          {/* Kids hero image — faces clear, no wash, no text over them */}
          <div className="relative mx-auto w-full max-w-[520px] lg:col-start-2 lg:row-start-1 lg:row-span-2">
            <div aria-hidden="true" className="absolute -inset-3 rotate-2 rounded-t-[11rem] rounded-b-[2.5rem] bg-[linear-gradient(160deg,#e85d2a,#f2a93b)] opacity-90" />
            <div aria-hidden="true" className="absolute -inset-3 -rotate-1 rounded-t-[11rem] rounded-b-[2.5rem] bg-royal/90" />
            <figure className="relative overflow-hidden rounded-t-[11rem] rounded-b-[2.5rem] shadow-2xl ring-4 ring-white">
              <img
                src="/images/welcome-kids.svg"
                alt="Apostle George Owino kneeling and waving with the children of Home of Glory Orphanage, all smiling in welcome"
                className="aspect-square w-full object-cover object-[50%_42%] saturate-[1.06]"
                width={810}
                height={810}
                fetchPriority="high"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-6 pb-5 pt-14 text-white">
                <span className="font-serif text-2xl italic">“Karibu — welcome to our home.”</span>
              </figcaption>
            </figure>
            <div className="absolute -left-2 top-6 sm:-left-8 rounded-2xl bg-white/95 px-4 py-3 shadow-xl ring-1 ring-hairline backdrop-blur sm:-left-6">
              <div className="font-display text-xl leading-none text-royal">65 children</div>
              <div className="mt-1 text-[11px] font-medium text-ink/65">currently in our care</div>
            </div>
            <div className="absolute -right-2 bottom-28 sm:bottom-20 rounded-2xl bg-ink/92 px-4 py-3 text-paper shadow-xl backdrop-blur sm:-right-5">
              <div className="font-display text-xl leading-none text-gold">Since {HISTORY.founded}</div>
              <div className="mt-1 text-[11px] font-medium text-paper/75">Registered CBO · {HISTORY.registered}</div>
            </div>
          </div>
          <div className="lg:col-start-1 lg:row-start-2">
            <div className="grid grid-cols-4 gap-3 md:gap-5 border-t border-ink/10 pt-6">
              {IMPACT.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-2xl md:text-4xl text-royal">{s.value}</div>
                  <div className="mt-1 text-[10px] leading-tight md:text-sm font-medium text-ink/65">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <p className="mb-3 font-mono text-[10px] tracking-[0.28em] uppercase text-ink/55">Follow Home of Glory</p>
              <SocialLinks />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-r from-royal via-cobalt to-gold text-white">
        <div className="container-page py-6">
          <p className="font-mono text-[11px] md:text-xs tracking-[0.3em] uppercase text-center">{ORG.motto}</p>
        </div>
      </section>

      <section className="container-page py-20 md:py-28 grid gap-12 md:grid-cols-2 items-center">
        <div className="overflow-hidden rounded-[2rem] shadow-2xl">
          <img src="/images/hero.jpg" alt="Children at Home of Glory sharing a meal together" className="h-full w-full object-cover object-[50%_30%]" width={720} height={405} loading="lazy" decoding="async" />
        </div>
        <div>
          <p className="eyebrow mb-4">Who we are</p>
          <h2 className="font-display text-4xl md:text-5xl text-balance">Every child deserves to be loved, protected and educated.</h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
            Home of Glory Orphanage (HOGA) operates under the Home of Glory Alone Community Based
            Organization, registered with the Government of Kenya in Kisumu County since {ORG.registered}.
            We provide food, clothing, shelter, education, healthcare and child protection — and walk
            with young people toward independent, brighter futures.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl bg-paper-2 p-6"><h3 className="font-serif text-2xl mb-2">Our Vision</h3><p className="text-muted-foreground">{VISION}</p></div>
            <div className="rounded-2xl bg-paper-2 p-6"><h3 className="font-serif text-2xl mb-2">Our Mission</h3><p className="text-muted-foreground">{MISSION}</p></div>
          </div>
          <Link to="/about" className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink text-paper px-6 py-3.5 text-sm hover:bg-royal transition">
            About HOGA <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="bg-[linear-gradient(160deg,#fff8ea,#e6fff2)]">
        <div className="container-page py-20 md:py-28">
          <p className="eyebrow mb-4">What we do</p>
          <h2 className="font-display text-4xl md:text-5xl max-w-3xl text-balance">Programmes that rescue, restore and empower.</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROGRAMMES.map((p, i) => {
              const Icon = icons[i];
              return (
                <article key={p.title} className="premium-card group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-hairline">
                  <div className="relative overflow-hidden">
                    <img src={p.img} alt={p.alt} className="aspect-[4/3] w-full object-cover object-[50%_25%]" loading="lazy" decoding="async" />
                    <span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-paper/95 text-royal shadow-lg"><Icon className="h-5 w-5" /></span>
                  </div>
                  <div className="p-7"><h3 className="font-serif text-2xl">{p.title}</h3><p className="mt-2 text-muted-foreground leading-relaxed">{p.text}</p></div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <WorkDone />
      <Videos />
      <Team compact />

      <section className="container-page py-20 md:py-28 grid gap-12 md:grid-cols-2 items-center">
        <div>
          <p className="eyebrow mb-4">From our Director</p>
          <blockquote className="font-serif text-3xl md:text-4xl leading-snug text-balance">“Together, we can change lives and build a generation filled with hope.”</blockquote>
          <p className="mt-6 text-muted-foreground">— {ORG.director}, Director, Home of Glory Alone CBO</p>
          <Link to="/support" className="mt-8 inline-flex items-center gap-2 rounded-full bg-royal text-paper px-6 py-3.5 text-sm hover:bg-ink transition">
            Partner With Us <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="overflow-hidden rounded-[2rem] shadow-2xl">
          <img src="/images/director.jpg" alt="Apostle George Owino with the children at Home of Glory" className="h-full w-full object-cover object-[52%_15%]" width={800} height={600} loading="lazy" decoding="async" />
        </div>
      </section>

      <section className="bg-gradient-to-br from-[#fff3d6] via-[#e6fff2] to-[#ffe9dd]">
        <div className="container-page py-20 md:py-28">
          <p className="eyebrow mb-4">Why partner with HOGA · Since {HISTORY.founded}</p>
          <h2 className="font-display text-4xl md:text-5xl max-w-3xl text-balance">Giving hope, building brighter futures in East Reru.</h2>
          <p className="mt-6 max-w-3xl text-lg text-muted-foreground leading-relaxed">
            {HISTORY.currently} We welcome partnerships with individuals, churches, organisations,
            well-wishers and donors who share our passion for transforming children's lives.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {WHY_PARTNER.map((w) => (
              <article key={w.title} className="rounded-3xl bg-white p-7 shadow-lg ring-1 ring-hairline">
                <h3 className="font-serif text-2xl text-royal">{w.title}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{w.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-20 md:py-28"><Donation /></section>
    </Layout>
  );
}
