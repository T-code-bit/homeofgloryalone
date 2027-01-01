import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Heart, GraduationCap, ShieldCheck, Sparkles, Users, HandHeart } from "lucide-react";
import Layout, { ORG } from "@/components/site/Layout";
import { IMPACT, PROGRAMMES, VISION, MISSION, WHY_PARTNER, HISTORY } from "@/lib/hoga";
import Team from "@/components/site/Team";
import WorkDone from "@/components/site/WorkDone";
import Donation from "@/components/site/Donation";
import Videos from "@/components/site/Videos";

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
      <section className="relative min-h-[100svh] w-full flex items-end overflow-hidden bg-[#fff8e8]">
        <img src="/images/director.jpg" alt="Apostle George Owino with children at Home of Glory Orphanage" className="absolute inset-0 h-full w-full object-cover object-[72%_35%] opacity-95" width={800} height={600} fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#fff8e8] via-[#fff8e8]/92 to-transparent md:via-[#fff8e8]/78" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#e9fff4]/85 via-transparent to-white/25" />
        <div className="relative container-page pb-16 md:pb-24 pt-32 sm:pt-40 [@media(max-height:500px)]:pt-28 [@media(max-height:500px)]:pb-10 text-ink w-full">
          <div className="flex items-center gap-3 text-royal mb-8"><span className="h-px w-10 bg-gold" />
            <span className="font-mono text-[10px] md:text-[11px] tracking-[0.3em] uppercase">Registered CBO · East Reru, Kisumu County</span></div>
          <h1 className="font-display text-[clamp(2.9rem,11vw,7rem)] [@media(max-height:500px)]:text-5xl leading-[0.92] text-balance max-w-5xl">A home of hope,<br /><span className="text-[#e85d2a]">love &amp; a brighter future.</span></h1>
          <p className="mt-8 max-w-xl text-lg md:text-xl text-ink/75 font-serif italic leading-relaxed">Rescuing, protecting and caring for orphaned and vulnerable children — and empowering vulnerable youths through education, mentorship and vocational training.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/support" className="group inline-flex items-center gap-3 rounded-full bg-royal text-white px-7 py-4 text-sm font-semibold shadow-xl shadow-teal-600/25 hover:bg-[#e85d2a] transition">Support a Child <ArrowUpRight className="h-4 w-4 group-hover:rotate-45 transition" /></Link>
            <Link to="/programmes" className="inline-flex items-center gap-3 rounded-full border-2 border-ink/15 bg-white/80 backdrop-blur px-7 py-4 text-sm font-semibold hover:bg-gold hover:text-ink transition">Our Programmes</Link>
          </div>
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-ink/15 pt-8">
            {IMPACT.map((s) => (<div key={s.label}><div className="font-display text-4xl md:text-5xl text-[#e85d2a]">{s.value}</div><div className="mt-1 text-sm font-medium text-ink/70">{s.label}</div></div>))}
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
      <section className="container-page py-20 md:py-28"><Donation /></section>
    </Layout>
  );
}
