import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Heart, GraduationCap, ShieldCheck, Sparkles, Users, HandHeart } from "lucide-react";
import Layout from "@/components/site/Layout";
import { PROGRAMMES } from "@/lib/hoga";
export const Route = createFileRoute("/programmes")({
  head: () => ({ meta: [
    { title: "Programmes — Home of Glory Orphanage (HOGA)" },
    { name: "description", content: "HOGA programmes: food, clothing and shelter, education, healthcare and child protection, emotional and spiritual support, youth empowerment and mentorship in Kisumu County." },
  ], links: [{ rel: "canonical", href: "https://hoga.tribaltechnexus.co.ke/programmes" }] }),
  component: Programmes,
});
const icons=[Heart,GraduationCap,ShieldCheck,Sparkles,Users,HandHeart];
function Programmes(){
  return (<Layout>
    <section className="container-page py-16 md:py-24">
      <p className="eyebrow mb-4">Our programmes</p>
      <h1 className="font-display text-5xl md:text-7xl text-balance max-w-4xl">Rescue children. Restore hope. <span className="text-royal">Empower youths.</span></h1>
      <p className="mt-8 max-w-3xl text-lg md:text-xl text-muted-foreground leading-relaxed">Six connected programmes care for the whole child and the whole young person — body, mind, heart and future — in East Reru, West Seme, Kisumu County.</p>
      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PROGRAMMES.map((p,i)=>{const Icon=icons[i];return(
          <article key={p.title} className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-hairline">
            <div className="overflow-hidden"><img src={p.img} alt={p.alt} className="aspect-[4/3] w-full object-cover object-[50%_25%]" loading="lazy" decoding="async" /></div>
            <div className="p-7"><Icon className="h-7 w-7 text-royal mb-4" /><h2 className="font-serif text-3xl">{p.title}</h2><p className="mt-3 text-muted-foreground leading-relaxed">{p.text}</p></div>
          </article>);})}
      </div>
      <div className="mt-16 rounded-[2rem] bg-ink text-paper p-8 md:p-12 flex flex-col md:flex-row md:items-center gap-8 justify-between">
        <div><h2 className="font-display text-3xl md:text-4xl">Partner with a programme</h2><p className="mt-2 text-paper/75 max-w-xl">Sponsor a child, volunteer your skills, or partner with us to transform communities.</p></div>
        <Link to="/support" className="shrink-0 inline-flex items-center gap-2 rounded-full bg-paper text-ink px-7 py-4 text-sm hover:bg-gold transition">Support a Child <ArrowUpRight className="h-4 w-4" /></Link>
      </div>
    </section>
  </Layout>);
}
