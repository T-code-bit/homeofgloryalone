import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import Layout from "@/components/site/Layout";
import { OurWorkSections } from "@/components/site/OurWork";
import { OUR_WORK } from "@/lib/hoga";

export const Route = createFileRoute("/our-work")({
  head: () => ({
    meta: [
      { title: "Our Work — Home of Glory Orphanage (HOGA)" },
      { name: "description", content: "Our Work at Home of Glory (HOGA), East Reru, Kisumu County: Economic Empowerment, Food And Health Programs, Gender Based Violence, HIV/AIDS Awareness, Education Support, Women Empowerment, Mental Health, Sexual & Reproductive Health and the DREAM Child Program." },
      { property: "og:title", content: "Our Work — Home of Glory Orphanage (HOGA)" },
      { property: "og:url", content: "https://hoga.tribaltechnexus.co.ke/our-work" },
    ],
    links: [{ rel: "canonical", href: "https://hoga.tribaltechnexus.co.ke/our-work" }],
  }),
  component: OurWorkPage,
});

function OurWorkPage() {
  return (
    <Layout>
      <section className="container-page py-16 md:py-24">
        <p className="eyebrow mb-4">Our Work</p>
        <h1 className="font-display text-5xl md:text-7xl text-balance max-w-4xl">Rescue children. Restore hope. <span className="text-royal">Empower youths.</span></h1>
        <p className="mt-8 max-w-3xl text-lg md:text-xl text-muted-foreground leading-relaxed">
          Nine connected areas of work care for the whole child, the whole young person and the wider
          community in East Reru, West Seme, Kisumu County. Choose an area below to go straight to it.
        </p>
        <nav aria-label="Our Work areas" className="mt-10 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {OUR_WORK.map((area, i) => (
            <a key={area.id} href={`#${area.id}`} className="flex min-h-[52px] items-center gap-3 rounded-2xl bg-white px-5 py-3 font-semibold shadow-sm ring-1 ring-hairline transition hover:bg-paper-2">
              <span className="font-mono text-[10px] tracking-widest text-royal">0{i + 1}</span>
              <span className="flex-1">{area.title}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-royal" />
            </a>
          ))}
        </nav>
      </section>
      <section className="bg-paper-2">
        <div className="container-page py-16 md:py-24">
          <OurWorkSections />
          <div className="mt-20 rounded-[2rem] bg-ink text-paper p-8 md:p-12 flex flex-col md:flex-row md:items-center gap-8 justify-between">
            <div>
              <h2 className="font-display text-3xl md:text-4xl">Partner with this work</h2>
              <p className="mt-2 text-paper/75 max-w-xl">Sponsor a child, volunteer your skills, or partner with us to transform communities.</p>
            </div>
            <Link to="/support" className="shrink-0 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-paper text-ink px-7 py-4 text-sm font-semibold hover:bg-gold transition">Partner With Us <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </Layout>
  );
}
