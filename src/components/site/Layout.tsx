import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, Mail, Phone, MapPin, Heart, ChevronDown, X } from "lucide-react";
import { WHATSAPP, OUR_WORK } from "@/lib/hoga";
import SocialLinks, { BrandIcon } from "@/components/site/SocialLinks";

export const ORG = {
  name: "Home of Glory Orphanage (HOGA)",
  org: "Home of Glory Alone Community Based Organization",
  email: "homeofgloryalone@gmail.com",
  phone: "+254 718 464 449",
  phone2: "+254 787 119 399",
  whatsapp: "+254 787 119 399",
  director: "Apostle George Owino",
  address: "East Reru, West Seme, Kisumu County, Kenya · P.O. Box 13-40139, Akala, Kenya",
  registered: "28 July 2021",
  motto: "Rescue Children · Restore Hope · Empower Youths · Transform Communities",
};

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/our-work", label: "Our Work" },
  { to: "/support", label: "Partner With Us" },
  { to: "/team", label: "Our Team" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
] as const;

function Header() {
  const [open, setOpen] = useState(false);
  const [workOpen, setWorkOpen] = useState(false);
  const { location } = useRouterState();
  useEffect(() => { setOpen(false); setWorkOpen(false); }, [location.pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);
  return (<>
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 bg-paper/95 backdrop-blur-xl border-b border-hairline text-ink`}>
      <div className="container-page grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 md:gap-4 h-28 md:h-36">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="Home of Glory Orphanage home">
          <img src="/images/logo.png" alt="Home of Glory Alone (HOGA) logo" className={`h-24 sm:h-28 md:h-28 max-w-[76vw] sm:max-w-[70vw] lg:max-w-[34rem] w-auto shrink-0 object-contain transition-[filter] duration-500`} width={820} height={204} />
          <span className="min-w-0 leading-tight hidden 2xl:block">
            <span className={`block font-mono text-[9px] md:text-[10px] tracking-[0.28em] uppercase text-muted-foreground`}>Registered CBO · Kisumu County</span>
            <span className="block font-serif text-lg md:text-2xl tracking-tight truncate">Home of Glory <span className="italic">Orphanage</span></span>
          </span>
        </Link>
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6" aria-label="Main">
          {nav.map((l) => l.to === "/our-work" ? (
            <div key={l.to} className="group relative">
              <Link to="/our-work" className="inline-flex items-center gap-1 whitespace-nowrap py-3 text-sm hover:opacity-70 transition" activeProps={{ className: "inline-flex items-center gap-1 whitespace-nowrap py-3 text-sm underline underline-offset-8 decoration-1" }}>
                Our Work <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" />
              </Link>
              <div className="invisible absolute left-1/2 top-full z-50 w-[34rem] -translate-x-1/2 translate-y-2 pt-2 opacity-0 transition duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <div className="overflow-hidden rounded-2xl bg-white text-ink shadow-2xl ring-1 ring-hairline">
                  <Link to="/our-work" className="block bg-[#0b84d6] px-6 py-3.5 font-semibold text-white">Our Work — all nine areas</Link>
                  <div className="grid grid-cols-2 gap-x-2 p-3">
                    {OUR_WORK.map((area) => (
                      <Link key={area.id} to="/our-work" hash={area.id} className="rounded-xl px-3 py-2.5 text-sm font-semibold leading-snug transition hover:bg-paper-2 hover:text-royal">{area.title}</Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <Link key={l.to} to={l.to} className="whitespace-nowrap text-sm hover:opacity-70 transition" activeProps={{ className: "whitespace-nowrap text-sm underline underline-offset-8 decoration-1" }} activeOptions={{ exact: l.to === "/" }}>{l.label}</Link>
          ))}
          <Link to="/support" className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm transition group bg-ink text-paper hover:bg-royal`}>
            Donate <ArrowUpRight className="h-4 w-4 group-hover:rotate-45 transition" />
          </Link>
        </nav>
        <button className={`lg:hidden relative z-[70] flex h-12 w-12 shrink-0 flex-col items-center justify-center gap-[5px] rounded-full shadow-lg ring-1 transition-all duration-500 ${open ? "bg-gold text-ink ring-gold/60 rotate-90" : "bg-ink text-paper ring-ink/20 hover:bg-royal"}`} onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          <span className={`block h-[2.5px] rounded-full bg-current transition-all duration-500 ${open ? "w-6 translate-y-[7.5px] rotate-45" : "w-6"}`} />
          <span className={`block h-[2.5px] rounded-full bg-current transition-all duration-300 ${open ? "w-0 opacity-0" : "w-4 self-center translate-x-[4px]"}`} />
          <span className={`block h-[2.5px] rounded-full bg-current transition-all duration-500 ${open ? "w-6 -translate-y-[7.5px] -rotate-45" : "w-6"}`} />
        </button>
      </div>
    </header>
      <div aria-hidden={!open} className={`lg:hidden fixed inset-0 z-[45] transition-[visibility] duration-500 ${open ? "visible" : "invisible"}`}>
        <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-ink/50 backdrop-blur-sm transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`} />
        <nav aria-label="Site menu" className={`absolute inset-y-0 right-0 flex w-[88vw] max-w-sm flex-col overflow-y-auto bg-[linear-gradient(165deg,#06231f_0%,#0a3d34_45%,#0e6b57_100%)] text-paper shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${open ? "translate-x-0" : "translate-x-full"}`}>
          <div aria-hidden className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold/20 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-emerald-300/20 blur-3xl" />
          <div className="relative px-7 pt-[7.75rem] pb-2">
            <p className="font-mono text-[9px] tracking-[0.26em] uppercase text-gold">A home of hope, love &amp; a brighter future</p>
          </div>
          <div className="relative flex flex-col px-4">
            {nav.map((l, i) => l.to === "/our-work" ? (
              <div key={l.to} style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
                className={`transition-all duration-500 ${open ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}>
                <button type="button" onClick={() => setWorkOpen(!workOpen)} tabIndex={open ? 0 : -1}
                  aria-expanded={workOpen} aria-controls="our-work-submenu"
                  className={`flex w-full items-center gap-4 px-4 py-3 text-left transition ${workOpen ? "rounded-t-2xl bg-[#0b84d6] text-white" : "rounded-2xl hover:bg-white/10"}`}>
                  <span className={`font-mono text-[10px] tracking-widest ${workOpen ? "text-white/80" : "text-gold"}`}>0{i + 1}</span>
                  <span className="flex-1 font-serif text-2xl leading-none">Our Work</span>
                  {workOpen ? <X className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                </button>
                <div id="our-work-submenu" className={`grid overflow-hidden transition-[grid-template-rows] duration-500 ${workOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="min-h-0">
                    <div className="grid grid-cols-2 gap-x-3 gap-y-1 rounded-b-2xl bg-white p-4 text-ink">
                      {OUR_WORK.map((area) => (
                        <Link key={area.id} to="/our-work" hash={area.id} onClick={() => setOpen(false)} tabIndex={open && workOpen ? 0 : -1}
                          className="flex min-h-[44px] items-center rounded-lg px-2 py-2 text-[13px] font-bold leading-snug transition hover:bg-paper-2 hover:text-royal">
                          {area.title}
                        </Link>
                      ))}
                      <Link to="/our-work" onClick={() => setOpen(false)} tabIndex={open && workOpen ? 0 : -1}
                        className="col-span-2 mt-1 flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper">
                        View all Our Work <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}
                style={{ transitionDelay: open ? `${120 + i * 60}ms` : "0ms" }}
                className={`group flex items-center gap-4 rounded-2xl px-4 py-2.5 transition-all duration-500 hover:bg-white/10 ${open ? "translate-x-0 opacity-100" : "translate-x-8 opacity-0"}`}
                activeProps={{ className: "group flex items-center gap-4 rounded-2xl px-4 py-3.5 bg-white/10 ring-1 ring-gold/50" }} activeOptions={{ exact: l.to === "/" }}>
                <span className="font-mono text-[10px] tracking-widest text-gold">0{i + 1}</span>
                <span className="flex-1 font-serif text-2xl leading-none">{l.label}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition group-hover:bg-gold group-hover:text-ink"><ArrowUpRight className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>
          <div className={`relative px-7 pt-4 pb-8 transition-all delay-500 duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
            <a href="/support#donate" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="mb-5 flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-gold px-5 py-3.5 font-semibold text-ink shadow-lg">
              <Heart className="h-5 w-5 fill-current" /> Donate to HOGA
            </a>
            <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-paper/60 mb-4">Follow Home of Glory</p>
            <SocialLinks />
            <p className="mt-6 text-xs leading-relaxed text-paper/60">{ORG.motto}</p>
          </div>
        </nav>
      </div>
  </>);
}

function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="container-page py-20 md:py-28 grid gap-14 md:grid-cols-12">
        <div className="md:col-span-5 flex flex-col gap-6">
          <img src="/images/logo.png" alt="Home of Glory Alone (HOGA)" className="h-24 md:h-28 w-auto max-w-full object-contain object-left brightness-0 invert" width={820} height={204} loading="lazy" />
          <p className="text-paper/70 leading-relaxed max-w-md">
            A home of hope, love and a brighter future — rescuing, protecting and caring for orphaned and
            vulnerable children, and empowering vulnerable youths in Kisumu County, Kenya.
          </p>
          <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-gold">{ORG.motto}</p>
          <div><p className="font-mono text-[10px] tracking-[0.28em] uppercase text-paper/50 mb-4">Follow us</p><SocialLinks /></div>
        </div>
        <div className="md:col-span-3">
          <div className="font-mono text-[10px] tracking-[0.28em] uppercase text-paper/50 mb-5">Navigate</div>
          <ul className="space-y-3">
            {nav.map((l) => (<li key={l.to}><Link to={l.to} className="inline-block py-1.5 hover:text-gold transition">{l.label}</Link></li>))}
          </ul>
        </div>
        <div className="md:col-span-4">
          <div className="font-mono text-[10px] tracking-[0.28em] uppercase text-paper/50 mb-5">Contact</div>
          <ul className="space-y-3 text-paper/85">
            <li className="flex items-start gap-3"><MapPin className="h-4 w-4 mt-1 text-gold shrink-0" /><span>{ORG.address}</span></li>
            <li className="flex items-start gap-3"><Phone className="h-4 w-4 mt-1 text-gold shrink-0" /><span><a href="tel:+254718464449">{ORG.phone}</a><br /><a href="tel:+254787119399">{ORG.phone2}</a></span></li>
            <li className="flex items-start gap-3"><Heart className="h-4 w-4 mt-1 text-gold shrink-0" /><a href="/support#donate" className="underline decoration-gold/60 underline-offset-4 hover:text-gold">Donate to HOGA</a></li>
            <li className="flex items-start gap-3"><BrandIcon label="WhatsApp" className="h-4 w-4 mt-1 text-gold shrink-0" /><a href={WHATSAPP.href} target="_blank" rel="noopener noreferrer">WhatsApp {ORG.whatsapp}</a></li>
            <li className="flex items-start gap-3"><Mail className="h-4 w-4 mt-1 text-gold shrink-0" /><a href={`mailto:${ORG.email}`} className="break-all">{ORG.email}</a></li>
          </ul>
          <p className="mt-6 text-sm text-paper/60">Registered CBO · Serial CBO 0025731 · Reg. DSD/42/241/02/210510 · {ORG.registered}</p>
        </div>
      </div>
      <div className="border-t border-gold/30 bg-black/25">
        <div className="container-page py-6 md:py-7 flex flex-col sm:flex-row items-center justify-between gap-5 text-center sm:text-left">
          <div className="flex flex-col items-center sm:items-start gap-1.5">
            <p className="font-mono text-[9px] md:text-[10px] font-semibold tracking-[0.28em] uppercase text-gold">
              Website designed &amp; built by
            </p>
            <a href="https://www.tribaltechnexus.co.ke" target="_blank" rel="noopener noreferrer" aria-label="Tribal Tech Nexus — visit tribaltechnexus.co.ke" className="block">
              <img src="/images/tribal-nexus-logo.svg" alt="Tribal Nexus — Home of Technology" className="h-10 md:h-12 w-auto max-w-[70vw] object-contain" width={920} height={415} loading="lazy" />
            </a>
            <p className="text-sm md:text-base font-semibold text-paper">
              Tribal Tech Nexus <span className="font-normal text-paper/70">— the home of Technology</span>
            </p>
          </div>
          <a href="https://www.tribaltechnexus.co.ke" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[48px] shrink-0 items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm md:text-base font-bold text-ink shadow-lg transition hover:bg-paper">
            tribaltechnexus.co.ke <ArrowUpRight className="h-4 w-4 md:h-5 md:w-5" />
          </a>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page pt-6 pb-24 md:py-8 md:pr-40 flex flex-col md:flex-row items-center justify-between gap-2 text-sm text-paper/70">
          <span>© {new Date().getFullYear()} {ORG.org}. All rights reserved.</span>
          <Link to="/privacy" className="inline-flex min-h-[44px] items-center font-medium text-paper hover:text-gold transition md:mr-36">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppFab() {
  const text = encodeURIComponent("Hello Home of Glory, I visited your website and would like to support a child.");
  return (
    <a href={`https://wa.me/254787119399?text=${text}`} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"
      className="fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-40 inline-flex items-center gap-2 rounded-full bg-[#128c7e] text-white px-4 py-3 shadow-lg hover:scale-[1.03] transition">
      <BrandIcon label="WhatsApp" className="h-5 w-5" /><span className="hidden sm:inline text-sm font-medium">WhatsApp</span>
    </a>
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  const { location } = useRouterState();
  const isHome = location.pathname === "/";
  useEffect(() => {
    const hash = window.location.hash;
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) { const t = setTimeout(() => el.scrollIntoView({ behavior: "auto", block: "start" }), 60); return () => clearTimeout(t); }
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);
  return (<><Header /><main className={isHome ? "" : "pt-32 md:pt-40"}>{children}</main><Footer /><WhatsAppFab /></>);
}
