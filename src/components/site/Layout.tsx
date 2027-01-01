import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, Mail, Phone, MapPin, Heart, ChevronDown } from "lucide-react";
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
          <img src="/images/logo.png" alt="Home of Glory Alone (HOGA) logo" className={`h-20 sm:h-28 md:h-28 max-w-[46vw] sm:max-w-[62vw] lg:max-w-[26rem] xl:max-w-[34rem] w-auto shrink-0 object-contain object-left transition-[filter] duration-500`} width={820} height={204} />
          <span className="min-w-0 leading-tight hidden 2xl:block">
            <span className={`block font-mono text-[9px] md:text-[10px] tracking-[0.28em] uppercase text-muted-foreground`}>Registered CBO · Kisumu County</span>
            <span className="block font-serif text-lg md:text-2xl tracking-tight truncate">Home of Glory <span className="italic">Orphanage</span></span>
          </span>
        </Link>
        <nav className="hidden xl:flex items-center gap-4 xl:gap-6" aria-label="Main">
          {nav.map((l) => l.to === "/our-work" ? (
            <div key={l.to} className="group relative">
              <Link to="/our-work" className="inline-flex items-center gap-1 whitespace-nowrap py-3 text-sm hover:opacity-70 transition" activeProps={{ className: "inline-flex items-center gap-1 whitespace-nowrap py-3 text-sm underline underline-offset-8 decoration-1" }}>
                Our Work <ChevronDown className="h-4 w-4 transition group-hover:rotate-180" />
              </Link>
              <div className="invisible absolute left-1/2 top-full z-50 w-[36rem] -translate-x-1/2 translate-y-3 scale-[0.98] pt-3 opacity-0 transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] group-hover:visible group-hover:translate-y-0 group-hover:scale-100 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:scale-100 group-focus-within:opacity-100">
                <div className="overflow-hidden rounded-[1.75rem] bg-white/95 text-ink shadow-[0_35px_80px_-20px_rgba(4,26,22,0.45)] ring-1 ring-black/5 backdrop-blur-xl">
                  <Link to="/our-work" className="flex items-center justify-between bg-[linear-gradient(120deg,#06231f,#0e5a47)] px-7 py-5 text-white">
                    <span><span className="block font-mono text-[9px] tracking-[0.3em] uppercase text-gold">Nine areas of care</span><span className="mt-1 block font-serif text-2xl leading-none">Our Work</span></span>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 ring-1 ring-white/25"><ArrowUpRight className="h-4 w-4" /></span>
                  </Link>
                  <div className="grid grid-cols-2 gap-1 p-3">
                    {OUR_WORK.map((area, ai) => (
                      <Link key={area.id} to="/our-work" hash={area.id} className="group/item flex items-center gap-3 rounded-2xl px-3.5 py-3 text-sm font-semibold leading-snug transition hover:bg-paper-2 hover:text-royal">
                        <span className="font-mono text-[10px] tracking-widest text-gold">{String(ai + 1).padStart(2, "0")}</span>
                        <span className="flex-1">{area.title}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover/item:opacity-100" />
                      </Link>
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
        <button className={`xl:hidden relative z-[70] flex h-12 shrink-0 items-center gap-2.5 rounded-full pl-5 pr-4 shadow-[0_14px_30px_-12px_rgba(4,26,22,0.55)] ring-1 transition-all duration-500 ${open ? "bg-gold text-ink ring-gold/60" : "bg-ink text-paper ring-ink/20 hover:bg-royal"}`} onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="site-menu">
          <span className="text-[11px] font-bold tracking-[0.22em] uppercase">{open ? "Close" : "Menu"}</span>
          <span className="flex flex-col items-end justify-center gap-[5px]">
            <span className={`block h-[2px] rounded-full bg-current transition-all duration-500 ${open ? "w-5 translate-y-[7px] rotate-45" : "w-5"}`} />
            <span className={`block h-[2px] rounded-full bg-current transition-all duration-300 ${open ? "w-0 opacity-0" : "w-3.5"}`} />
            <span className={`block h-[2px] rounded-full bg-current transition-all duration-500 ${open ? "w-5 -translate-y-[7px] -rotate-45" : "w-5"}`} />
          </span>
        </button>
      </div>
    </header>
      {/* Premium dropdown menu — floating panel dropping from under the header */}
      <div aria-hidden={!open} className={`xl:hidden fixed inset-0 z-[45] transition-[visibility] duration-500 ${open ? "visible" : "invisible"}`}>
        <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-[#041a16]/45 backdrop-blur-[3px] transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`} />
        <nav id="site-menu" aria-label="Site menu"
          className={`absolute inset-x-3 top-[7.5rem] sm:inset-x-auto sm:right-5 sm:w-[26rem] max-h-[calc(100svh-8.5rem)] overflow-y-auto origin-top rounded-[1.75rem] bg-white/[0.97] text-ink shadow-[0_40px_90px_-25px_rgba(4,26,22,0.65)] ring-1 ring-black/5 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${open ? "translate-y-0 scale-100 opacity-100" : "-translate-y-4 scale-[0.97] opacity-0 pointer-events-none"}`}>
          <div className="bg-[linear-gradient(120deg,#06231f,#0e5a47)] px-6 py-5 text-paper">
            <p className="font-mono text-[9px] tracking-[0.3em] uppercase text-gold">Home of Glory Orphanage</p>
            <p className="mt-1.5 font-serif text-[1.35rem] italic leading-snug">A home of hope, love &amp; a brighter future</p>
          </div>
          <div className="px-3 py-3">
            {nav.map((l, i) => l.to === "/our-work" ? (
              <div key={l.to} style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
                className={`transition-all duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>
                <button type="button" onClick={() => setWorkOpen(!workOpen)} tabIndex={open ? 0 : -1}
                  aria-expanded={workOpen} aria-controls="our-work-submenu"
                  className={`flex w-full items-center gap-4 rounded-2xl px-4 py-3.5 text-left transition ${workOpen ? "bg-paper-2" : "hover:bg-paper-2"}`}>
                  <span className="font-mono text-[10px] tracking-widest text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 font-serif text-[1.45rem] leading-none">Our Work</span>
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full ring-1 transition-all duration-500 ${workOpen ? "rotate-180 bg-ink text-paper ring-ink" : "bg-white ring-hairline"}`}>
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>
                <div id="our-work-submenu" className={`grid overflow-hidden transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${workOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="min-h-0">
                    <div className="ml-9 mr-2 border-l border-hairline py-1 pl-2">
                      {OUR_WORK.map((area, ai) => (
                        <Link key={area.id} to="/our-work" hash={area.id} onClick={() => setOpen(false)} tabIndex={open && workOpen ? 0 : -1}
                          style={{ transitionDelay: workOpen ? `${ai * 35}ms` : "0ms" }}
                          className={`group flex min-h-[42px] items-center gap-3 rounded-xl px-3 py-2 text-[13.5px] font-semibold leading-snug transition-all duration-300 hover:bg-paper-2 hover:text-royal ${workOpen ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"}`}>
                          <span className="font-mono text-[9px] tracking-widest text-gold">{String(ai + 1).padStart(2, "0")}</span>
                          <span className="flex-1">{area.title}</span>
                          <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                        </Link>
                      ))}
                      <Link to="/our-work" onClick={() => setOpen(false)} tabIndex={open && workOpen ? 0 : -1}
                        className="mt-2 flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-paper transition hover:bg-royal">
                        View all Our Work <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <Link key={l.to} to={l.to} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1}
                style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
                className={`group flex items-center gap-4 rounded-2xl px-4 py-3 transition-all duration-500 hover:bg-paper-2 ${open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}
                activeProps={{ className: "group flex items-center gap-4 rounded-2xl px-4 py-3 bg-paper-2 ring-1 ring-gold/40" }} activeOptions={{ exact: l.to === "/" }}>
                <span className="font-mono text-[10px] tracking-widest text-gold">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1 font-serif text-[1.45rem] leading-none">{l.label}</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white ring-1 ring-hairline transition group-hover:bg-gold group-hover:ring-gold"><ArrowUpRight className="h-4 w-4" /></span>
              </Link>
            ))}
          </div>
          <div className={`border-t border-hairline px-6 py-5 transition-all delay-300 duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"}`}>
            <a href="/support#donate" onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} className="mb-5 flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#e85d2a] px-5 py-3.5 font-semibold text-white shadow-[0_16px_32px_-14px_rgba(232,93,42,0.9)] transition hover:bg-ink">
              <Heart className="h-5 w-5 fill-current" /> Donate to HOGA
            </a>
            <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-ink/50 mb-3">Follow Home of Glory</p>
            <SocialLinks />
            <p className="mt-5 text-xs leading-relaxed text-ink/55">{ORG.motto}</p>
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
