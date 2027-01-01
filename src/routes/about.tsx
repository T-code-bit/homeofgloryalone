import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Calendar, MapPin, ShieldCheck, Users } from "lucide-react";
import Layout, { ORG } from "@/components/site/Layout";
import { IMPACT, VISION, MISSION, HISTORY, CORE_VALUES, OBJECTIVES, WHY_PARTNER } from "@/lib/hoga";
import Team from "@/components/site/Team";
import WorkDone from "@/components/site/WorkDone";
import Videos from "@/components/site/Videos";
export const Route = createFileRoute("/about")({
  head: () => ({ meta: [
    { title: "About — Home of Glory Orphanage (HOGA)" },
    { name: "description", content: "About Home of Glory Orphanage (HOGA), a registered CBO in East Reru, West Seme, Kisumu County caring for orphaned and vulnerable children since 2021." },
  ], links: [{ rel: "canonical", href: "https://hoga.tribaltechnexus.co.ke/about" }] }),
  component: About,
});
function About() {
  return (<Layout>
    <section className="container-page py-16 md:py-24">
      <p className="eyebrow mb-4">About HOGA</p>
      <h1 className="font-display text-5xl md:text-7xl text-balance max-w-4xl">A home of hope, <span className="text-royal">love</span> and a brighter future.</h1>
      <p className="mt-8 max-w-3xl text-lg md:text-xl text-muted-foreground leading-relaxed">Home of Glory Orphanage (HOGA) operates under the <strong>Home of Glory Alone Community Based Organization</strong>, a Government of Kenya registered CBO based in East Reru, West Seme, Kisumu County. We are dedicated to rescuing, protecting, caring for and supporting orphaned and vulnerable children, while empowering vulnerable youths through education, mentorship, vocational training and life skills.</p>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="rounded-3xl bg-paper-2 p-8"><h2 className="font-serif text-3xl mb-3">Our Vision</h2><p className="text-lg text-muted-foreground">{VISION}</p></div>
        <div className="rounded-3xl bg-paper-2 p-8"><h2 className="font-serif text-3xl mb-3">Our Mission</h2><p className="text-lg text-muted-foreground">{MISSION}</p></div>
      </div>
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 border-y border-hairline py-10">
        {IMPACT.map((s)=>(<div key={s.label}><div className="font-display text-4xl md:text-5xl text-royal">{s.value}</div><div className="mt-1 text-sm text-muted-foreground">{s.label}</div></div>))}
      </div>
    </section>
    <section className="bg-paper-2"><div className="container-page py-16 md:py-24 grid gap-12 md:grid-cols-2 items-center">
      <div className="overflow-hidden rounded-[2rem] shadow-2xl"><img src="/images/home.svg" alt="Children and caregivers outside the Home of Glory building with donated supplies" className="h-full w-full object-cover object-[50%_25%]" width={800} height={600} loading="lazy" decoding="async" /></div>
      <div>
        <p className="eyebrow mb-4">Leadership &amp; registration</p>
        <h2 className="font-display text-4xl md:text-5xl text-balance">Led with faith, registered with transparency.</h2>
        <ul className="mt-8 space-y-4 text-lg text-muted-foreground">
          <li className="flex gap-3"><Users className="h-5 w-5 mt-1 text-royal shrink-0" /><span>Director: <strong className="text-ink">{ORG.director}</strong>, with 15 dedicated staff and 50 caregivers.</span></li>
          <li className="flex gap-3"><ShieldCheck className="h-5 w-5 mt-1 text-royal shrink-0" /><span>Serial Number <strong className="text-ink">CBO 0025731</strong> · Registration Number <strong className="text-ink">DSD/42/241/02/210510</strong></span></li>
          <li className="flex gap-3"><Calendar className="h-5 w-5 mt-1 text-royal shrink-0" /><span>Registered <strong className="text-ink">{ORG.registered}</strong></span></li>
          <li className="flex gap-3"><MapPin className="h-5 w-5 mt-1 text-royal shrink-0" /><span>{ORG.address}</span></li>
        </ul>
        <blockquote className="mt-8 font-serif text-2xl leading-snug">“Together, we can change lives and build a generation filled with hope.”</blockquote>
        <Link to="/support" className="mt-8 inline-flex items-center gap-2 rounded-full bg-ink text-paper px-6 py-3.5 text-sm hover:bg-royal transition">Support Our Work <ArrowUpRight className="h-4 w-4" /></Link>
      </div>
    </div></section>
    <section className="container-page py-16 md:py-24">
      <p className="eyebrow mb-4">Our story since {HISTORY.founded}</p>
      <h2 className="font-display text-4xl md:text-5xl text-balance max-w-3xl">Giving hope, <span className="text-royal">building brighter futures.</span></h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2 text-lg text-muted-foreground leading-relaxed">
        <p>{HISTORY.text}</p>
        <div><p>{HISTORY.who}</p><p className="mt-4 font-medium text-ink">{HISTORY.currently}</p></div>
      </div>
      <h3 className="font-display text-3xl md:text-4xl mt-16 mb-8">Our core values</h3>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {CORE_VALUES.map((v)=>(<article key={v.title} className="rounded-3xl bg-gradient-to-br from-[#fff3d6] via-white to-[#e6fff2] p-6 ring-1 ring-hairline shadow-sm"><h4 className="font-serif text-xl text-royal">{v.title}</h4><p className="mt-2 text-muted-foreground leading-relaxed">{v.text}</p></article>))}
      </div>
      <h3 className="font-display text-3xl md:text-4xl mt-16 mb-8">Our main objectives</h3>
      <ol className="grid gap-4 md:grid-cols-2">
        {OBJECTIVES.map((o,i)=>(<li key={o} className="flex gap-4 rounded-2xl bg-paper-2 p-5 text-muted-foreground leading-relaxed"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-royal text-white font-semibold">{i+1}</span><span>{o}</span></li>))}
      </ol>
    </section>
    <WorkDone />
    <section className="bg-gradient-to-r from-royal via-cobalt to-gold text-white"><div className="container-page py-16 md:py-20">
      <p className="font-mono text-[11px] tracking-[0.3em] uppercase mb-4">Why partner with HOGA</p>
      <h2 className="font-display text-4xl md:text-5xl text-balance">Partnering with us transforms lives.</h2>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {WHY_PARTNER.map((w)=>(<article key={w.title} className="rounded-3xl bg-white/95 text-ink p-7 shadow-xl"><h3 className="font-serif text-2xl text-royal">{w.title}</h3><p className="mt-3 text-muted-foreground leading-relaxed">{w.text}</p></article>))}
      </div>
    </div></section>
    <Videos />
    <Team />
    <section className="container-page py-16 md:py-24">
      <div className="overflow-hidden rounded-[2rem] shadow-2xl"><img src="/images/learning.svg" alt="Children at Home of Glory concentrating on their schoolwork" className="h-80 md:h-[28rem] w-full object-cover object-[50%_25%]" width={960} height={720} loading="lazy" decoding="async" /></div>
      <p className="mt-4 text-sm text-muted-foreground">Learning together at Home of Glory — education is at the heart of every child's brighter future.</p>
    </section>
  </Layout>);
}
