import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { ArrowUpRight, Menu, X, Mail, Phone, MapPin, MessageCircle } from "lucide-react";

export const ORG = {
  name: "Home of Glory Orphanage (HOGA)",
  org: "Home of Glory Alone Community Based Organization",
  email: "homeofgloryalone@gmail.com",
  phone: "+254 718 464 449",
  phone2: "+254 707 119 399",
  director: "Apostle George Owino",
  address: "East Reru, West Seme, Kisumu County, Kenya · P.O. Box 13-40139, Akala, Kenya",
  registered: "28 July 2021",
  motto: "Rescue Children · Restore Hope · Empower Youths · Transform Communities",
};

const nav = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/programmes", label: "Programmes" },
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
  const solid = scrolled || !isHome || open;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? "bg-paper/95 backdrop-blur-xl border-b border-hairline text-ink" : "bg-transparent text-paper"}`}>
      <div className="container-page grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 h-20 md:h-24">
        <Link to="/" className="flex min-w-0 items-center gap-3" aria-label="Home of Glory Orphanage home">
          <span className="grid h-12 md:h-14 shrink-0 place-items-center rounded-full bg-[#fff8ea] px-3 shadow-lg ring-1 ring-white/40">
            <img src="/images/logo.png" alt="Home of Glory Alone (HOGA) logo" className="h-9 md:h-11 w-auto object-contain" width={820} height={204} />
          </span>
          <span className="min-w-0 leading-tight hidden sm:block">
            <span className={`block font-mono text-[9px] md:text-[10px] tracking-[0.28em] uppercase ${solid ? "text-muted-foreground" : "text-paper/70"}`}>Registered CBO · Kisumu County</span>
            <span className="block font-serif text-lg md:text-2xl tracking-tight truncate">Home of Glory <span className="italic">Orphanage</span></span>
          </span>
        </Link>
        <nav className="hidden lg:flex items-center gap-8">
          {nav.map((l) => (
            <Link key={l.to} to={l.to} className="text-sm hover:opacity-70 transition" activeProps={{ className: "text-sm underline underline-offset-8 decoration-1" }} activeOptions={{ exact: l.to === "/" }}>{l.label}</Link>
          ))}
          <Link to="/support" className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm transition group ${solid ? "bg-ink text-paper hover:bg-royal" : "bg-paper text-ink hover:bg-gold"}`}>
            Support a Child <ArrowUpRight className="h-4 w-4 group-hover:rotate-45 transition" />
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
          <span className="inline-grid w-fit place-items-center rounded-full bg-[#fff8ea] px-5 py-2 shadow-xl">
            <img src="/images/logo.png" alt="Home of Glory Alone (HOGA)" className="h-12 w-auto object-contain" width={820} height={204} loading="lazy" />
          </span>
          <p className="text-paper/70 leading-relaxed max-w-md">
            A home of hope, love and a brighter future — rescuing, protecting and caring for orphaned and
            vulnerable children, and empowering vulnerable youths in Kisumu County, Kenya.
          </p>
          <p className="font-mono text-[10px] tracking-[0.24em] uppercase text-gold">{ORG.motto}</p>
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
            <li className="flex items-start gap-3"><Phone className="h-4 w-4 mt-1 text-gold shrink-0" /><span><a href="tel:+254718464449">{ORG.phone}</a><br /><a href="tel:+254707119399">{ORG.phone2}</a></span></li>
            <li className="flex items-start gap-3"><Mail className="h-4 w-4 mt-1 text-gold shrink-0" /><a href={`mailto:${ORG.email}`} className="break-all">{ORG.email}</a></li>
          </ul>
          <p className="mt-6 text-sm text-paper/60">Registered CBO · Serial CBO 0025731 · Reg. DSD/42/241/02/210510 · {ORG.registered}</p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page py-8 md:py-10 flex flex-col md:flex-row items-center justify-between gap-3 text-sm text-paper/70">
          <span>© {new Date().getFullYear()} {ORG.org}. All rights reserved.{" "}<Link to="/privacy" className="inline-flex min-h-[44px] items-center font-medium text-paper hover:text-gold transition">Privacy Policy</Link></span>
          <span className="flex items-center gap-2">
            <span className="hidden sm:inline">This website is built by</span>
            <a href="https://www.tribaltechnexus.co.ke" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-paper hover:text-gold transition">
              Tribal Tech Nexus <ArrowUpRight className="h-3.5 w-3.5 text-gold" />
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppFab() {
  const text = encodeURIComponent("Hello Home of Glory, I visited your website and would like to support a child.");
  return (
    <a href={`https://wa.me/254718464449?text=${text}`} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp"
      className="fixed bottom-6 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] text-white px-4 py-3 shadow-2xl hover:scale-[1.03] transition">
      <MessageCircle className="h-5 w-5" /><span className="hidden sm:inline text-sm font-medium">WhatsApp</span>
    </a>
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  const { location } = useRouterState();
  const isHome = location.pathname === "/";
  useEffect(() => { window.scrollTo(0, 0); }, [location.pathname]);
  return (<><Header /><main className={isHome ? "" : "pt-24 md:pt-28"}>{children}</main><Footer /><WhatsAppFab /></>);
}
