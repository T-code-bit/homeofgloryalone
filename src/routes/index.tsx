import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Heart, GraduationCap, ShieldCheck, Sparkles, Users, HandHeart, MapPin } from "lucide-react";
import Layout, { ORG } from "@/components/site/Layout";
import { IMPACT, PROGRAMMES, VISION, MISSION, WHY_PARTNER, HISTORY } from "@/lib/hoga";
import Team from "@/components/site/Team";
import WorkDone from "@/components/site/WorkDone";
import Videos from "@/components/site/Videos";
import SocialLinks from "@/components/site/SocialLinks";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Home of Glory Orphanage (HOGA) — A Home of Hope, Love and a Brighter Future" },
      { name: "description", content: "Home of Glory Orphanage (HOGA), a registered CBO in East Reru, West Seme, Kisumu County, rescuing and caring for 150 orphaned and vulnerable children and empowering 100 youths." },
      { property: "og:title", content: "Home of Glory Orphanage (HOGA)" },
      { property: "og:url", content: "https://hoga.tribaltechnexus.co.ke/" },
    ],
    links: [{ rel: "canonical", href: "https://hoga.tribaltechnexus.co.ke/" }],
  }),
  component: Home,
});
const icons = [Heart, GraduationCap, ShieldCheck, Sparkles, Users, HandHeart];
function Home() {
  return (
    <Layout>
      {/* WELCOME HERO v3 — cinematic split: deep-teal welcome panel + full-height kids photo, faces clear */}
      <section className="relative overflow-hidden bg-[linear-gradient(150deg,#041a16_0%,#06231f_42%,#0a3d34_78%,#0e5a47_100%)] text-paper">
        <div aria-hidden="true" className="pointer-events-none absolute -left-40 top-24 h-[28rem] w-[28rem] rounded-full bg-gold/15 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute left-1/3 -bottom-48 h-96 w-96 rounded-full bg-cobalt/20 blur-3xl" />
        <div className="relative grid pt-28 md:pt-36 lg:grid-cols-[1.02fr_0.98fr]">
          {/* Photo — first on phone so the children's welcome is the first thing seen */}
          <figure className="relative order-1 min-h-[46svh] sm:min-h-[54svh] lg:order-2 lg:min-h-[calc(100svh-9rem)]">
            <img
              src="/images/welcome-kids.svg"
              alt="Apostle George Owino kneeling and waving with the children of Home of Glory Orphanage, all smiling in welcome"
              className="absolute inset-0 h-full w-full object-cover object-[50%_36%] saturate-[1.07]"
              width={810}
              height={810}
              fetchPriority="high"
            />
            <div aria-hidden="true" className="absolute inset-y-0 left-0 hidden w-36 bg-gradient-to-r from-[#06231f] to-transparent lg:block" />
            <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 px-5 pb-5 sm:px-8 sm:pb-7 lg:pr-48">
              <span className="font-serif text-2xl italic text-white drop-shadow sm:text-3xl">“Karibu — welcome to our home.”</span>
              <span className="rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-ink shadow-lg">65 children in our care today</span>
            </figcaption>
            <span className="absolute right-5 top-5 rounded-full bg-black/45 px-4 py-2 font-mono text-[10px] tracking-[0.22em] uppercase text-white backdrop-blur sm:right-8">Since {HISTORY.founded} · Registered CBO</span>
          </figure>

          {/* Welcome panel */}
          <div className="relative order-2 flex items-center lg:order-1">
            <div className="w-full px-5 py-10 sm:px-10 sm:py-12 lg:py-16 lg:pl-[max(2.5rem,calc((100vw-1360px)/2+4rem))] lg:pr-14">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 font-mono text-[10px] md:text-[11px] tracking-[0.24em] uppercase text-gold ring-1 ring-white/20">
                <MapPin className="h-3.5 w-3.5" /> East Reru · Kisumu County · Kenya
              </p>
              <h1 className="mt-5 text-[clamp(2.5rem,9vw,4.9rem)] leading-[0.98] text-balance text-white">
                Welcome to a home<br />
                <span className="font-serif italic font-medium text-gold">where every child</span><br />
                is loved.
              </h1>
              <p className="mt-5 max-w-xl text-[15px] md:text-lg leading-relaxed text-paper/80">
                Home of Glory Orphanage is a home of hope, love and a brighter future. We rescue,
                protect and care for orphaned and vulnerable children — and empower vulnerable youths
                through education, mentorship and vocational training. Come in, you are welcome here.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/support" className="group inline-flex min-h-[54px] items-center gap-3 rounded-full bg-[#e85d2a] px-7 py-3.5 text-sm font-bold text-white shadow-[0_18px_36px_-14px_rgba(232,93,42,0.9)] hover:bg-gold hover:text-ink transition">
                  Support a Child <ArrowUpRight className="h-4 w-4 group-hover:rotate-45 transition" />
                </Link>
                <Link to="/gallery" className="inline-flex min-h-[54px] items-center gap-3 rounded-full bg-white/10 px-7 py-3.5 text-sm font-bold text-white ring-1 ring-white/35 backdrop-blur hover:bg-white hover:text-ink transition">
                  Meet the Children
                </Link>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Impact + socials bar */}
      <section className="bg-white">
        <div className="container-page grid items-center gap-8 py-9 md:py-11 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="grid grid-cols-4 gap-3 md:gap-6">
            {IMPACT.map((s) => (
              <div key={s.label} className="border-l-2 border-gold pl-3 md:pl-4">
                <div className="font-display text-2xl text-royal md:text-4xl">{s.value}</div>
                <div className="mt-1 text-[10px] font-medium leading-tight text-ink/65 md:text-sm">{s.label}</div>
              </div>
            ))}
          </div>
          <div>
            <p className="mb-3 font-mono text-[10px] tracking-[0.28em] uppercase text-ink/55">Follow Home of Glory</p>
            <SocialLinks />
          </div>
        </div>
      </section>
      <section className="bg-gradient-to-r from-royal via-cobalt to-gold text-white"><div className="container-page py-6"><p className="font-mono text-[11px] md:text-xs tracking-[0.3em] uppercase text-center text-white">{ORG.motto}</p></div></section>
      <section className="container-page py-20 md:py-28 grid gap-12 md:grid-cols-2 items-center">
        <div>
          <p className="eyebrow mb-4">Who we are</p>
          <h2 className="font-display text-4xl md:text-5xl text-balance">Every child deserves to be loved, protected and educated.</h2>
          <p className="mt-6 text-lg text-muted-foreground leading-relaxed">Home of Glory Orphanage (HOGA) operates under the Home of Glory Alone Community Based Organization, registered with the Government of Kenya in Kisumu County since {ORG.registered}. We provide food, clothing, shelter, education, healthcare and child protection — and walk with young people toward independent, brighter futures.</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            <div className="rounded-2xl bg-paper-2 p-6"><h3 className="font-serif text-2xl mb-2">Our Vision</h3><p className="text-muted-foreground">{VISION}</p></div>
            <div className="rounded-2xl bg-paper-2 p-6"><h3 className="font-serif text-2xl mb-2">Our Mission</h3><p className="text-muted-foreground">{MISSION}</p></div>
          </div>
          <Link to="/about" className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink text-paper px-6 py-3.5 text-sm hover:bg-royal transition">About HOGA <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
        <div className="overflow-hidden rounded-[2rem] shadow-2xl"><img src="/images/children.jpg" alt="Children at Home of Glory Orphanage" className="h-full w-full object-cover object-[50%_25%]" width={683} height={900} loading="lazy" decoding="async" /></div>
      </section>
      <section className="bg-paper-2"><div className="container-page py-20 md:py-28">
        <p className="eyebrow mb-4">What we do</p>
        <h2 className="font-display text-4xl md:text-5xl max-w-3xl text-balance">Programmes that rescue, restore and empower.</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROGRAMMES.map((p, i) => { const Icon = icons[i]; return (
            <article key={p.title} className="premium-card group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-hairline">
              <div className="relative overflow-hidden"><img src={p.img} alt={p.alt} className="aspect-[4/3] w-full object-cover object-[50%_25%]" loading="lazy" decoding="async" /><span className="absolute left-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-paper/95 text-royal shadow-lg"><Icon className="h-5 w-5" /></span></div>
              <div className="p-7"><h3 className="font-serif text-2xl">{p.title}</h3><p className="mt-2 text-muted-foreground leading-relaxed">{p.text}</p></div>
            </article>); })}
        </div>
      </div></section>
      <WorkDone />
      <Videos />
      <Team compact />
      <section className="container-page py-20 md:py-28 grid gap-12 md:grid-cols-2 items-center">
        <div className="overflow-hidden rounded-[2rem] shadow-2xl order-2 md:order-1"><img src="/images/hero.jpg" alt="Life at Home of Glory Orphanage" className="h-full w-full object-cover object-[50%_25%]" width={720} height={405} loading="lazy" decoding="async" /></div>
        <div className="order-1 md:order-2">
          <p className="eyebrow mb-4">From our Director</p>
          <blockquote className="font-serif text-3xl md:text-4xl leading-snug text-balance">“Together, we can change lives and build a generation filled with hope.”</blockquote>
          <p className="mt-6 text-muted-foreground">— {ORG.director}, Director, Home of Glory Alone CBO</p>
          <Link to="/support" className="mt-8 inline-flex items-center gap-2 rounded-full bg-royal text-paper px-6 py-3.5 text-sm hover:bg-ink transition">Partner With Us <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </section>
      <section className="bg-gradient-to-br from-[#fff3d6] via-[#e6fff2] to-[#ffe9dd]"><div className="container-page py-20 md:py-28">
        <p className="eyebrow mb-4">Why partner with HOGA · Since {HISTORY.founded}</p>
        <h2 className="font-display text-4xl md:text-5xl max-w-3xl text-balance">Giving hope, building brighter futures in East Reru.</h2>
        <p className="mt-6 max-w-3xl text-lg text-muted-foreground leading-relaxed">{HISTORY.currently} We welcome partnerships with individuals, churches, organisations, well-wishers and donors who share our passion for transforming children's lives.</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {WHY_PARTNER.map((w)=>(<article key={w.title} className="rounded-3xl bg-white p-7 shadow-lg ring-1 ring-hairline"><h3 className="font-serif text-2xl text-royal">{w.title}</h3><p className="mt-3 text-muted-foreground leading-relaxed">{w.text}</p></article>))}
        </div>
      </div></section>
      {/* Donate CTA only — payment details live on Support, not the homepage */}
      <section className="container-page py-20 md:py-28">
        <div className="relative overflow-hidden rounded-[2rem] shadow-2xl">
          <img src="/images/meals.svg" alt="Children at Home of Glory gathered for a meal with their plates" className="absolute inset-0 h-full w-full object-cover object-[50%_30%]" loading="lazy" decoding="async" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#041a16]/92 via-[#06231f]/78 to-transparent" />
          <div className="relative max-w-2xl px-7 py-14 text-paper sm:px-12 md:py-20">
            <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-gold">Partner with HOGA</p>
            <h2 className="mt-4 font-display text-4xl md:text-5xl text-balance text-white">Your gift becomes food, school &amp; shelter.</h2>
            <p className="mt-4 text-lg leading-relaxed text-paper/85">Join the friends, churches and partners standing with the 65 children in our care today. Every gift is received with gratitude and accounted for.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/support" className="group inline-flex min-h-[54px] items-center gap-3 rounded-full bg-[#e85d2a] px-7 py-3.5 text-sm font-bold text-white shadow-[0_18px_36px_-14px_rgba(232,93,42,0.9)] hover:bg-gold hover:text-ink transition">
                Donate to HOGA <ArrowUpRight className="h-4 w-4 group-hover:rotate-45 transition" />
              </Link>
              <Link to="/contact" className="inline-flex min-h-[54px] items-center gap-3 rounded-full bg-white/10 px-7 py-3.5 text-sm font-bold text-white ring-1 ring-white/35 backdrop-blur hover:bg-white hover:text-ink transition">
                Talk to Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
