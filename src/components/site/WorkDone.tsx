import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { HISTORY } from "@/lib/hoga";

export default function WorkDone() {
  return (
    <section className="bg-gradient-to-br from-[#fff7e0] via-white to-[#e6fff2]">
      <div className="container-page py-20 md:py-28">
        <p className="eyebrow mb-4">Work done · Since {HISTORY.founded}</p>
        <h2 className="font-display text-4xl md:text-6xl text-balance max-w-4xl">
          The work done, <span className="text-royal">in our own words.</span>
        </h2>

        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8 space-y-6 text-lg md:text-xl leading-relaxed text-muted-foreground">
            <p>
              <span className="float-left mr-3 font-display text-7xl leading-[0.85] font-bold text-royal">S</span>
              ince {HISTORY.founded}, Home of Glory Alone has stood in East Reru, West Seme, as a home
              of hope, love and a brighter future. What began as a response to the needs of orphaned
              and vulnerable children in Seme has grown into a registered Community Based Organization —
              registered on {HISTORY.registered} under Kenya's Ministry of Labour and Social Protection,
              Department of Social Development — rescuing, protecting and caring for children who have
              lost their families, and empowering the vulnerable youths around them.
            </p>
            <p>
              The work is daily and practical. Children who come to this home receive nutritious meals,
              clothing and a safe place to sleep. They are kept in school and supported in their
              learning, with books, uniforms and school fees. Their health is watched over, their
              safety is guarded, and their hearts are cared for through counselling, mentorship and
              spiritual guidance — because a child needs more than shelter to heal; a child needs to
              know they are loved, protected and believed in.
            </p>
            <p>
              Beyond the home, our work reaches into the community. Vulnerable youths are empowered
              through vocational training and life skills — including practical livelihoods such as
              poultry keeping and farming — so they can move toward work and independence. We serve
              orphaned and vulnerable children, vulnerable youths, persons with disabilities, and
              people affected by HIV/AIDS, working hand in hand with families, churches, donors and
              partners across West Seme and Kisumu County.
            </p>
            <p>
              Today, the home currently cares for <strong className="text-ink">65 orphaned children</strong>,
              within a wider reach of <strong className="text-ink">150 children rescued and supported</strong> and{" "}
              <strong className="text-ink">100 vulnerable youths empowered</strong> — carried by{" "}
              <strong className="text-ink">15 dedicated staff and 50 caregivers</strong>, under the leadership of
              Apostle George Owino and a clearly named team. Every meal served, every child kept in
              school, every young person mentored into independence is proof of one simple conviction:
              together, we can change lives and build a generation filled with hope.
            </p>
            <Link
              to="/support"
              className="inline-flex min-h-[52px] items-center gap-2 rounded-full bg-ink px-7 py-3.5 text-base font-semibold text-paper shadow-lg transition hover:bg-royal"
            >
              Be Part of This Work <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <aside className="lg:col-span-4">
            <div className="overflow-hidden rounded-[2rem] shadow-2xl">
              <img
                src="/images/home.svg"
                alt="Children and caregivers outside the Home of Glory building with donated supplies"
                className="h-72 w-full object-cover object-[50%_25%] lg:h-80"
                width={800}
                height={600}
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4">
              {[
                ["150", "Children rescued & supported"],
                ["100", "Youths empowered"],
                ["65", "Children in care today"],
                ["2012", "Serving since"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-3xl bg-white p-5 ring-1 ring-hairline shadow-sm">
                  <div className="font-display text-3xl md:text-4xl font-bold text-royal">{value}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{label}</div>
                </div>
              ))}
            </div>
            <blockquote className="mt-6 rounded-3xl bg-ink p-6 font-serif text-xl leading-snug text-paper">
              “Rescue Children · Restore Hope · Empower Youths · Transform Communities.”
            </blockquote>
          </aside>
        </div>
      </div>
    </section>
  );
}
