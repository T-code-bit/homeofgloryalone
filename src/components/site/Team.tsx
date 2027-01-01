import { ArrowUpRight, ShieldCheck, Star } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { TEAM } from "@/lib/hoga";

export default function Team({ compact = false }: { compact?: boolean }) {
  const people = compact ? TEAM : TEAM;
  return (
    <section className="bg-gradient-to-br from-[#073b3a] via-[#0b6b5e] to-[#159a72] text-paper">
      <div className="container-page py-20 md:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow mb-4 !text-gold">Meet the team</p>
            <h2 className="font-display text-4xl md:text-6xl text-balance max-w-3xl">The people behind the home.</h2>
            <p className="mt-5 max-w-2xl text-lg text-paper/75 leading-relaxed">A clearly named leadership team serving the children every day — with faith, order, transparency and love.</p>
          </div>
          <div className="rounded-full border border-gold/40 bg-white/5 px-5 py-3">
            <div className="flex items-center gap-1 text-gold" aria-label="Five-star standard of care">
              {[0,1,2,3,4].map((i)=>(<Star key={i} className="h-4 w-4 fill-current" />))}
            </div>
            <p className="mt-1 font-mono text-[10px] tracking-[0.22em] uppercase text-paper/75">Five-star standard of care</p>
          </div>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {people.map((person, index) => (
            <article key={person.name} className={`premium-card rounded-[1.75rem] border border-white/10 bg-white/[0.06] p-6 backdrop-blur ${index === 0 ? "sm:col-span-2 lg:col-span-2 bg-gradient-to-br from-royal to-ink-2" : ""}`}>
              <div className="flex items-start justify-between gap-4">
                {person.img ? <img src={person.img} alt={`${person.name}, ${person.role} at Home of Glory`} className="h-20 w-20 shrink-0 rounded-2xl object-cover object-[52%_15%] shadow-lg ring-2 ring-gold/60" width={160} height={160} loading="lazy" decoding="async" /> : <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gold font-display text-xl font-bold text-ink shadow-lg">{person.initials}</div>}
                <ShieldCheck className="h-5 w-5 text-gold" />
              </div>
              <p className="mt-6 font-mono text-[10px] tracking-[0.24em] uppercase text-gold">{person.role}</p>
              <h3 className="mt-2 font-serif text-3xl leading-tight">{person.name}</h3>
              <p className="mt-3 leading-relaxed text-paper/72">{person.note}</p>
            </article>
          ))}
          <article className="premium-card rounded-[1.75rem] border border-gold/30 bg-gold p-6 text-ink">
            <p className="font-mono text-[10px] tracking-[0.24em] uppercase">Plus</p>
            <h3 className="mt-2 font-serif text-3xl leading-tight">15 staff &amp; 50 caregivers</h3>
            <p className="mt-3 leading-relaxed text-ink/75">The wider family caring for children and youths across West Seme.</p>
          </article>
        </div>
        <div className="mt-12 text-center"><Link to="/team" className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-gold px-7 py-3.5 font-semibold text-ink shadow-lg transition hover:bg-paper">Meet the Full Team <ArrowUpRight className="h-4 w-4" /></Link></div>
      </div>
    </section>
  );
}
