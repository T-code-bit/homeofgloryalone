import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Heart, GraduationCap, ShieldCheck, Sparkles, Users, HandHeart } from "lucide-react";
import Layout, { ORG } from "@/components/site/Layout";
import { IMPACT, PROGRAMMES, VISION, MISSION, WHY_PARTNER, HISTORY, DONATION } from "@/lib/hoga";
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
      <section className="relative min-h-[100svh] w-full flex items-end overflow-hidden bg-[#07332e]">
        {/* Background photo shown clearly — no wash over the faces */}
        <img src="/images/director.jpg" alt="Apostle George Owino smiling with the children and caregivers at Home of Glory Orphanage" className="absolute inset-0 h-full w-full object-cover object-[50%_28%] saturate-[1.08] contrast-[1.03]" width={800} height={600} fetchPriority="high" />
        {/* Only a gentle shade at the very bottom so the welcome panel sits well */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" aria-hidden="true" />
        <div className="relative container-page w-full pb-6 pt-[38svh] sm:pt-72 md:pb-12 md:pt-80 [@media(max-height:500px)]:pt-36 [@media(max-height:500px)]:pb-6">
          <div className="max-w-3xl rounded-[2rem] border border-white/25 bg-[#07332e]/78 p-5 text-white shadow-2xl backdrop-blur-md sm:p-8 md:p-10">
            <div className="flex items-center gap-3 text-gold mb-5"><span className="h-px w-10 bg-gold" />
              <span className="font-mono text-[10px] md:text-[11px] tracking-[0.3em] uppercase">Welcome to Home of Glory · East Reru, Kisumu County</span></div>
            <h1 className="font-display text-[clamp(2.3rem,10vw,5.2rem)] [@media(max-height:500px)]:text-4xl leading-[0.95] text-balance">A home of hope,<br /><span className="text-gold">love &amp; a brighter future.</span></h1>
            <p className="mt-4 max-w-xl text-[15px] md:text-base md:text-lg text-white/90 font-serif italic leading-relaxed">Rescuing, protecting and caring for orphaned and vulnerable children — and empowering vulnerable youths through education, mentorship and vocational training. You are welcome here.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/support" className="group inline-flex min-h-[52px] items-center gap-3 rounded-full bg-[#e85d2a] text-white px-7 py-3.5 text-sm font-semibold shadow-xl hover:bg-gold hover:text-ink transition">Support a Child <ArrowUpRight className="h-4 w-4 group-hover:rotate-45 transition" /></Link>
              <Link to="/programmes" className="inline-flex min-h-[52px] items-center gap-3 rounded-full border-2 border-white/40 bg-white/10 backdrop-blur px-7 py-3.5 text-sm font-semibold text-white hover:bg-white hover:text-ink transition">Our Programmes</Link>
            </div>
            <a href="/support#donate" className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-2xl bg-[linear-gradient(135deg,#00c853,#00a651_55%,#007a3d)] px-5 py-4 text-white shadow-xl ring-1 ring-white/40 transition hover:scale-[1.01]" aria-label={`Donate by M-PESA to ${DONATION.mpesaLocal}`}>
              <span className="font-display text-3xl leading-none">M-PESA</span>
              <span className="font-display text-2xl leading-none tracking-wide sm:text-3xl">{DONATION.mpesaLocal}</span>
              <span className="text-sm font-semibold text-white/90">Send Money · {DONATION.mobileName} · Tap to donate →</span>
            </a>
            <div className="mt-7 grid grid-cols-4 gap-3 md:gap-5 border-t border-white/20 pt-6">
              {IMPACT.map((s) => (<div key={s.label}><div className="font-display text-2xl md:text-4xl text-gold">{s.value}</div><div className="mt-1 text-[10px] leading-tight md:text-sm font-medium text-white/80">{s.label}</div></div>))}
            </div>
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
