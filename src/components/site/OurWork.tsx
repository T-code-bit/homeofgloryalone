import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { OUR_WORK } from "@/lib/hoga";

export function OurWorkGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {OUR_WORK.map((area, i) => (
        <article key={area.id} className="premium-card group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-hairline">
          <Link to="/our-work" hash={area.id} className="block" aria-label={`${area.title} — see this area of our work`}>
            <div className="relative overflow-hidden">
              <img src={area.img} alt={area.alt} className="aspect-[4/3] w-full object-cover object-[50%_25%]" loading="lazy" decoding="async" />
              <span className="absolute left-4 top-4 rounded-full bg-paper/95 px-3 py-1 font-mono text-[10px] font-bold tracking-[0.18em] text-royal shadow">0{i + 1}</span>
            </div>
            <div className="p-7">
              <h3 className="font-serif text-2xl">{area.title}</h3>
              <p className="mt-2 line-clamp-3 text-muted-foreground leading-relaxed">{area.text}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-royal">See this work <ArrowUpRight className="h-4 w-4 transition group-hover:rotate-45" /></span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}

export function OurWorkSections() {
  return (
    <div className="flex flex-col gap-16 md:gap-24">
      {OUR_WORK.map((area, i) => (
        <section key={area.id} id={area.id} className="scroll-mt-36 md:scroll-mt-44">
          <div className={`grid items-start gap-8 md:grid-cols-2 md:gap-14 ${i % 2 ? "md:[&>*:first-child]:order-2" : ""}`}>
            <div className="flex flex-col gap-4 sm:gap-5">
              {area.images.map((im) => (
                <figure key={im.img} className="group overflow-hidden rounded-[1.5rem] bg-white shadow-lg ring-1 ring-hairline">
                  <div className="overflow-hidden">
                    <img src={im.img} alt={im.alt} loading="lazy" decoding="async"
                      className="aspect-[16/10] w-full object-cover object-[50%_25%] transition duration-700 group-hover:scale-[1.04]" />
                  </div>
                  <figcaption className="px-4 py-3 text-[13px] font-medium leading-snug text-ink/70">{im.caption}</figcaption>
                </figure>
              ))}
            </div>
            <div>
              <p className="eyebrow mb-3">Our Work · {String(i + 1).padStart(2, "0")} of 09</p>
              <h2 className="font-display text-4xl md:text-5xl text-balance">{area.title}</h2>
              <div className="mt-5 space-y-4">
                {area.prose.map((para, pi) => (
                  <p key={pi} className={`leading-relaxed text-muted-foreground ${pi === 0 ? "text-lg text-ink/80" : ""}`}>{para}</p>
                ))}
              </div>
              <Link to="/support" className="mt-7 inline-flex min-h-[48px] items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper transition hover:bg-royal">
                Partner With Us <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
