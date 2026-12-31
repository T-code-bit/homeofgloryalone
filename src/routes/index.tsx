import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Heart, GraduationCap, ShieldCheck, Sparkles, Users, HandHeart } from "lucide-react";
import Layout, { ORG } from "@/components/site/Layout";
import { IMPACT, PROGRAMMES, VISION, MISSION } from "@/lib/hoga";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Home of Glory Orphanage (HOGA) — A Home of Hope, Love and a Brighter Future" },
      { name: "description", content: "Home of Glory Orphanage (HOGA), a registered CBO in East Reru, West Seme, Kisumu County, rescuing and caring for 150 orphaned and vulnerable children and empowering 100 youths." },
      { property: "og:title", content: "Home of Glory Orphanage (HOGA)" },
      { property: "og:url", content: "https://homeofgloryalone.vercel.app/" },
    ],
    links: [{ rel: "canonical", href: "https://homeofgloryalone.vercel.app/" }],
  }),
  component: Home,
});
const icons = [Heart, GraduationCap, ShieldCheck, Sparkles, Users, HandHeart];
function Home() {
  return (
    <Layout>
      <section className="relative min-h-[100svh] w-full flex items-end overflow-hidden">
        <img src="/images/director.jpg" alt="Apostle George Owino with children at Home of Glory Orphanage" className="absolute inset-0 h-full w-full object-cover" width={800} height={600} fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/40 to-ink/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-transparent to-transparent" />
        <div className="relative container-page pb-16 md:pb-24 pt-40 text-paper w-full">
          <div className="flex items-center gap-3 text-paper/80 mb-8"><span className="h-px w-10 bg-gold" />
            <span className="font-mono text-[10px] md:text-[11px] tracking-[0.3em] uppercase">Registered CBO · East Reru, Kisumu County</span></div>
          <h1 className="font-display text-[clamp(3.2rem,10vw,7rem)] leading-[0.92] text-balance max-w-5xl">A home of hope,<br /><span className="text-gold">love &amp; a brighter future.</span></h1>
          <p className="mt-8 max-w-xl text-lg md:text-xl text-paper/85 font-serif italic leading-relaxed">Rescuing, protecting and caring for orphaned and vulnerable children — and empowering vulnerable youths through education, mentorship and vocational training.</p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/support" className="group inline-flex items-center gap-3 rounded-full bg-paper text-ink px-7 py-4 text-sm hover:bg-gold transition">Support a Child <ArrowUpRight className="h-4 w-4 group-hover:rotate-45 transition" /></Link>
            <Link to="/programmes" className="inline-flex items-center gap-3 rounded-full border border-paper/40 px-7 py-4 text-sm hover:bg-paper hover:text-ink transition">Our Programmes</Link>
          </div>
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-paper/20 pt-8">
            {IMPACT.map((s) => (<div key={s.label}><div className="font-display text-4xl md:text-5xl text-gold">{s.value}</div><div className="mt-1 text-sm text-paper/75">{s.label}</div></div>))}
          </div>
        </div>
      </section>
      <section className="bg-ink text-paper"><div className="container-page py-6"><p className="font-mono text-[11px] md:text-xs tracking-[0.3em] uppercase text-center text-paper/85">{ORG.motto}</p></div></section>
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
        <div className="overflow-hidden rounded-[2rem] shadow-2xl"><img src="/images/children.jpg" alt="Children at Home of Glory Orphanage" className="h-full w-full object-cover" width={683} height={900} loading="lazy" decoding="async" /></div>
      </section>
      <section className="bg-paper-2"><div className="container-page py-20 md:py-28">
        <p className="eyebrow mb-4">What we do</p>
        <h2 className="font-display text-4xl md:text-5xl max-w-3xl text-balance">Programmes that rescue, restore and empower.</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROGRAMMES.map((p, i) => { const Icon = icons[i]; return (
            <article key={p.title} className="group overflow-hidden rounded-3xl bg-white shadow-sm">
              <div className="overflow-hidden"><img src={p.img} alt={p.alt} className="h-48 w-full object-cover" loading="lazy" decoding="async" /></div>
              <div className="p-6"><Icon className="h-6 w-6 text-royal mb-3" /><h3 className="font-serif text-2xl">{p.title}</h3><p className="mt-2 text-muted-foreground leading-relaxed">{p.text}</p></div>
            </article>); })}
        </div>
      </div></section>
      <section className="container-page py-20 md:py-28 grid gap-12 md:grid-cols-2 items-center">
        <div className="overflow-hidden rounded-[2rem] shadow-2xl order-2 md:order-1"><img src="/images/hero.jpg" alt="Life at Home of Glory Orphanage" className="h-full w-full object-cover" width={720} height={405} loading="lazy" decoding="async" /></div>
        <div className="order-1 md:order-2">
          <p className="eyebrow mb-4">From our Director</p>
          <blockquote className="font-serif text-3xl md:text-4xl leading-snug text-balance">“Together, we can change lives and build a generation filled with hope.”</blockquote>
          <p className="mt-6 text-muted-foreground">— {ORG.director}, Director, Home of Glory Alone CBO</p>
          <Link to="/support" className="mt-8 inline-flex items-center gap-2 rounded-full bg-royal text-paper px-6 py-3.5 text-sm hover:bg-ink transition">Partner With Us <ArrowUpRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </Layout>
  );
}
