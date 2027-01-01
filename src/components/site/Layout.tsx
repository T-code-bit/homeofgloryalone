import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, Menu, X, Mail, Phone, MapPin } from "lucide-react";
import { DONATION, WHATSAPP } from "@/lib/hoga";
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
  { to: "/about", label: "About" },
  { to: "/programmes", label: "Programmes" },
  { to: "/team", label: "Our Team" },
  { to: "/gallery", label: "Gallery" },
  { to: "/support", label: "Support" },
  { to: "/contact", label: "Contact" },
] as const;

function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { location } = useRouterState();
  const isHome = location.pathname === "/";
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setOpen(false); }, [location.pathname]);
  const solid = true;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? "bg-paper/95 backdrop-blur-xl border-b border-hairline text-ink" : "bg-gradient-to-b from-black/60 via-black/30 to-transparent text-paper"}`}>
      <div className="container-page grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 md:gap-4 h-28 md:h-36">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="Home of Glory Orphanage home">
          <img src="/images/logo.png" alt="Home of Glory Alone (HOGA) logo" className={`h-24 sm:h-28 md:h-28 max-w-[76vw] sm:max-w-[70vw] lg:max-w-[34rem] w-auto shrink-0 object-contain transition-[filter] duration-500 ${solid ? "" : "brightness-0 invert drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"}`} width={820} height={204} />
          <span className="min-w-0 leading-tight hidden 2xl:block">
            <span className={`block font-mono text-[9px] md:text-[10px] tracking-[0.28em] uppercase ${solid ? "text-muted-foreground" : "text-paper/70"}`}>Registered CBO · Kisumu County</span>
            <span className="block font-serif text-lg md:text-2xl tracking-tight truncate">Home of Glory <span className="italic">Orphanage</span></span>
          </span>
        </Link>
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
          {nav.map((l) => (
            <Link key={l.to} to={l.to} className="text-sm hover:opacity-70 transition" activeProps={{ className: "text-sm underline underline-offset-8 decoration-1" }} activeOptions={{ exact: l.to === "/" }}>{l.label}</Link>
          ))}
          <Link to="/support" className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm transition group ${solid ? "bg-ink text-paper hover:bg-royal" : "bg-paper text-ink hover:bg-gold"}`}>
            Donate <ArrowUpRight className="h-4 w-4 group-hover:rotate-45 transition" />
          </Link>
        </nav>
        <button className="lg:hidden p-3 -mr-3 shrink-0" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="lg:hidden border-t border-hairline bg-paper text-ink">
          <div className="container-page py-6 flex flex-col divide-y divide-hairline">
            {nav.map((l) => (
              <Link key={l.to} to={l.to} className="flex items-center justify-between py-4">
                <span className="font-serif text-3xl">{l.label}</span>
                <ArrowUpRight className="h-4 w-4 text-royal" />
              </Link>
            ))}
            <div className="py-6">
              <a href="/support#donate" className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-1 rounded-2xl bg-[linear-gradient(135deg,#00c853,#00a651_55%,#007a3d)] px-5 py-4 text-white shadow-lg" aria-label={`Donate by M-PESA to ${DONATION.mpesaLocal}`}>
                <span className="font-display text-3xl leading-none">M-PESA</span>
                <span className="font-display text-2xl leading-none tracking-wide">{DONATION.mpesaLocal}</span>
                <span className="w-full text-sm font-semibold text-white/90">Send Money · {DONATION.mobileName}</span>
              </a>
              <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-muted-foreground mb-4">Follow Home of Glory</p>
              <SocialLinks />
            </div>
          </div>
        </div>
      )}
    </header>
  );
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
            <li><a href="/support#donate" className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl bg-[linear-gradient(135deg,#00c853,#00a651_55%,#007a3d)] px-4 py-3 text-white shadow-lg"><span className="font-display text-2xl leading-none">M-PESA</span><span className="font-display text-xl leading-none tracking-wide">{DONATION.mpesaLocal}</span><span className="w-full text-xs font-semibold text-white/90">Donate · Send Money · {DONATION.mobileName}</span></a></li>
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
      className="fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-40 inline-flex items-center gap-2 rounded-full bg-[linear-gradient(135deg,#3be07c,#25d366_45%,#128c7e)] text-white px-4 py-3 shadow-[0_16px_34px_-12px_rgba(37,211,102,0.85)] ring-1 ring-white/30 ring-inset hover:scale-[1.03] transition">
      <BrandIcon label="WhatsApp" className="h-5 w-5" /><span className="hidden sm:inline text-sm font-medium">WhatsApp</span>
    </a>
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  const { location } = useRouterState();
  const isHome = location.pathname === "/";
  useEffect(() => { window.scrollTo(0, 0); }, [location.pathname]);
  return (<><Header /><main className={isHome ? "" : "pt-32 md:pt-40"}>{children}</main><Footer /><WhatsAppFab /></>);
}
