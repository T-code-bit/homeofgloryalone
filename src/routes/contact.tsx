import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import Layout, { ORG } from "@/components/site/Layout";
import { SOCIALS } from "@/lib/hoga";
import { Facebook, Youtube } from "lucide-react";
export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [
    { title: "Contact — Home of Glory Orphanage (HOGA)" },
    { name: "description", content: "Contact Home of Glory Orphanage (HOGA), East Reru, West Seme, Kisumu County: +254 718 464 449, homeofgloryalone@gmail.com." },
  ], links: [{ rel: "canonical", href: "https://hoga.tribaltechnexus.co.ke/contact" }] }),
  component: Contact,
});
function Contact(){
  const cards=[
    {icon:Phone,title:"Call us",lines:[ORG.phone,ORG.phone2],href:"tel:+254718464449"},
    {icon:MessageCircle,title:"WhatsApp",lines:[ORG.whatsapp,"Fastest reply"],href:"https://wa.me/254787119399"},
    {icon:Mail,title:"Email",lines:[ORG.email],href:`mailto:${ORG.email}`},
    {icon:MapPin,title:"Visit",lines:["East Reru, West Seme","Kisumu County, Kenya","P.O. Box 13-40139, Akala"],href:undefined},
  ];
  return (<Layout>
    <section className="container-page py-16 md:py-24">
      <p className="eyebrow mb-4">Contact</p>
      <h1 className="font-display text-5xl md:text-7xl text-balance max-w-4xl">Talk to <span className="text-royal">Home of Glory.</span></h1>
      <p className="mt-8 max-w-3xl text-lg md:text-xl text-muted-foreground leading-relaxed">Director: {ORG.director}. For sponsorship, volunteering, partnership or a visit, reach us on any channel below — or send the support enquiry form.</p>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c)=>{const inner=(<><c.icon className="h-7 w-7 text-royal mb-4" /><h2 className="font-serif text-3xl">{c.title}</h2>{c.lines.map((l)=>(<p key={l} className="mt-1 text-muted-foreground break-all">{l}</p>))}</>);
          return c.href ? <a key={c.title} href={c.href} className="rounded-3xl bg-paper-2 p-7 hover:bg-white ring-1 ring-transparent hover:ring-hairline transition">{inner}</a>
                        : <div key={c.title} className="rounded-3xl bg-paper-2 p-7">{inner}</div>;})}
      </div>
      <div className="mt-14 grid gap-6 sm:grid-cols-2">
        <figure><div className="overflow-hidden rounded-[2rem] shadow-2xl"><img src="/images/swimming.svg" alt="Children enjoying time together in the pool at Home of Glory" className="h-80 md:h-96 w-full object-cover object-[50%_25%]" width={675} height={900} loading="lazy" decoding="async" /></div><figcaption className="mt-3 text-sm text-muted-foreground">Joy and play are part of life at the home.</figcaption></figure>
        <figure><div className="overflow-hidden rounded-[2rem] shadow-2xl"><img src="/images/watermelon.svg" alt="Children sharing watermelon together outdoors at Home of Glory" className="h-80 md:h-96 w-full object-cover object-[50%_25%]" width={675} height={900} loading="lazy" decoding="async" /></div><figcaption className="mt-3 text-sm text-muted-foreground">Sharing food and friendship in East Reru.</figcaption></figure>
      </div>
      <div className="mt-14 rounded-[2rem] bg-ink text-paper p-8 md:p-10">
        <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-gold">Follow Home of Glory</p>
        <h2 className="mt-3 font-display text-4xl md:text-5xl">See the children, hear their voices.</h2>
        <div className="mt-7 flex flex-wrap gap-3">
          {SOCIALS.map((s,i)=>{const Icon=[Facebook,Youtube,MessageCircle][i];return <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-white/10 px-6 py-3.5 font-semibold ring-1 ring-white/20 transition hover:bg-gold hover:text-ink"><Icon className="h-5 w-5" />{s.label}<span className="text-paper/60">{s.handle}</span></a>;})}
        </div>
      </div>
      <Link to="/support" className="mt-10 inline-flex items-center gap-2 rounded-full bg-ink text-paper px-7 py-4 text-sm hover:bg-royal transition">Send a Support Enquiry <ArrowUpRight className="h-4 w-4" /></Link>
    </section>
  </Layout>);
}
