import { useEffect, useState } from "react";
import { Building2, Check, Copy, Heart, Landmark, ShieldCheck, Smartphone } from "lucide-react";
import { DONATION, WHATSAPP } from "@/lib/hoga";
import { BrandIcon } from "@/components/site/SocialLinks";

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button type="button" aria-label={`Copy ${label}`} onClick={async () => { try { await navigator.clipboard.writeText(value); } catch { const ta=document.createElement("textarea"); ta.value=value; ta.style.position="fixed"; ta.style.opacity="0"; document.body.appendChild(ta); ta.select(); try{document.execCommand("copy");}catch{} ta.remove(); } setCopied(true); setTimeout(() => setCopied(false), 1800); }} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-hairline bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-royal hover:text-royal">
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} {copied ? "Copied" : "Copy"}
    </button>
  );
}

const AMOUNTS = [500, 1000, 2500, 5000, 10000];
const PURPOSES = ["Where most needed", "Food & shelter", "Education", "Healthcare", "Sponsor a child", "Youth empowerment"];

export default function Donation() {
  const [amount, setAmount] = useState<number>(1000);
  const [custom, setCustom] = useState("");
  const [purpose, setPurpose] = useState(PURPOSES[0]);
  const [name, setName] = useState("");
  const [method, setMethod] = useState<"mobile" | "bank">("mobile");
  const finalAmount = custom ? Number(custom.replace(/[^0-9]/g, "")) || 0 : amount;
  // Generated after mount only: a random value during SSR breaks hydration.
  const [reference, setReference] = useState("HOGA-2027-XXXXXX");
  useEffect(() => { setReference(`HOGA-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`); }, []);
  const waText = encodeURIComponent(`Hello Home of Glory, I have donated on your website.\n\nName: ${name || "(please add your name)"}\nAmount: KES ${finalAmount ? finalAmount.toLocaleString() : "—"}\nPurpose: ${purpose}\nMethod: ${method === "mobile" ? "M-PESA" : "Bank Transfer"}\nReference: ${reference}\n\nPlease confirm receipt. Thank you.`);
  const inputCls = "min-h-[52px] w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-base text-paper placeholder:text-paper/45 outline-none focus:border-gold";

  return (
    <section id="donate" className="overflow-hidden rounded-[2rem] bg-ink text-paper shadow-2xl">
      <div className="grid lg:grid-cols-5">
        <div className="relative min-h-80 lg:col-span-2">
          <img src="/images/director.jpg" alt="Apostle George Owino, Director of Home of Glory, with the children and donated supplies" className="absolute inset-0 h-full w-full object-cover object-[52%_15%]" loading="lazy" decoding="async" width={800} height={600} />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
          <div className="absolute bottom-0 p-7 md:p-9">
            <h2 className="font-display text-4xl md:text-5xl text-balance">Your gift becomes food, school &amp; shelter.</h2>
            <p className="mt-3 text-paper/80">Apostle George Owino, Director &amp; Founder, with the children of HOGA. Everything happens on this page — choose your gift, pay using the official details, then confirm with us on WhatsApp.</p>
          </div>
        </div>
        <div className="p-7 md:p-10 lg:col-span-3">
          <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-gold">Step 1 · Choose your gift</p>
          <div className="mt-4 flex flex-wrap gap-2.5" role="group" aria-label="Donation amount in Kenyan shillings">
            {AMOUNTS.map((a) => (
              <button key={a} type="button" onClick={() => { setAmount(a); setCustom(""); }} aria-pressed={!custom && amount === a} className={`min-h-[52px] rounded-full px-5 py-3 font-semibold transition ${!custom && amount === a ? "bg-gold text-ink shadow-lg" : "bg-white/10 text-paper ring-1 ring-white/20 hover:bg-white/20"}`}>KES {a.toLocaleString()}</button>
            ))}
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <label className="grid gap-2 text-sm font-medium">Other amount (KES)<input value={custom} onChange={(e) => setCustom(e.target.value)} inputMode="numeric" placeholder="e.g. 3000" className={inputCls} /></label>
            <label className="grid gap-2 text-sm font-medium">Purpose<select value={purpose} onChange={(e) => setPurpose(e.target.value)} className={`${inputCls} [&>option]:text-ink`}>{PURPOSES.map((p) => <option key={p}>{p}</option>)}</select></label>
            <label className="grid gap-2 text-sm font-medium">Your name<input value={name} onChange={(e) => setName(e.target.value)} placeholder="For our thank-you" autoComplete="name" className={inputCls} /></label>
          </div>

          <p className="mt-9 font-mono text-[10px] tracking-[0.28em] uppercase text-gold">Step 2 · Pay {finalAmount ? `KES ${finalAmount.toLocaleString()}` : ""} using official details</p>
          <div className="mt-4 grid gap-5 md:grid-cols-2">
            <article className={`overflow-hidden rounded-3xl border-2 transition ${method === "mobile" ? "border-[#00c853] bg-[#00a651]/15 shadow-[0_20px_50px_-20px_rgba(0,200,83,0.8)]" : "border-white/10 bg-white/[0.07]"}`}>
              <div className="bg-[linear-gradient(135deg,#00c853,#00a651_55%,#007a3d)] px-6 py-5 text-white">
                <button type="button" onClick={() => setMethod("mobile")} aria-pressed={method === "mobile"} className="flex w-full items-center justify-between text-left" aria-label="Donate by M-PESA">
                  <span className="flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-[#00a651] shadow"><Smartphone className="h-7 w-7" /></span><span><span className="block font-display text-4xl leading-none tracking-tight">M-PESA</span><span className="mt-1 block text-sm font-semibold text-white/90">Send Money · Donate in seconds</span></span></span>{method === "mobile" && <Check className="h-7 w-7" />}
                </button>
              </div>
              <div className="p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#5eead4]">M-PESA number</p>
                <p className="mt-1 font-display text-[clamp(2.2rem,8vw,3.4rem)] leading-none tracking-wide text-white">{DONATION.mpesaLocal}</p>
                <p className="mt-2 text-paper/80">Name: <strong className="text-paper">{DONATION.mobileName}</strong><br />International: {DONATION.mobile} · also Airtel Money / WorldRemit</p>
                <ol className="mt-5 space-y-2 rounded-2xl bg-black/25 p-4 text-sm text-paper/85">
                  <li><strong className="text-white">1.</strong> Open M-PESA → <strong className="text-white">Send Money</strong></li>
                  <li><strong className="text-white">2.</strong> Enter <strong className="text-white">{DONATION.mpesaLocal}</strong> and your amount{finalAmount ? <> — <strong className="text-white">KES {finalAmount.toLocaleString()}</strong></> : null}</li>
                  <li><strong className="text-white">3.</strong> Confirm the name <strong className="text-white">{DONATION.mobileName}</strong>, then enter your PIN</li>
                </ol>
                <div className="mt-5 flex flex-wrap gap-3"><CopyButton value={DONATION.mpesaRaw} label="M-PESA number" /><a href={`tel:${DONATION.mpesaRaw}`} className="inline-flex min-h-11 items-center rounded-full bg-[#00a651] px-5 py-2 text-sm font-bold text-white shadow hover:bg-[#00c853]">Call to confirm</a></div>
              </div>
            </article>
            <article className={`rounded-3xl border p-6 transition ${method === "bank" ? "border-gold bg-gold/10" : "border-white/10 bg-white/[0.07]"}`}>
              <button type="button" onClick={() => setMethod("bank")} aria-pressed={method === "bank"} className="flex w-full items-center justify-between text-left">
                <span className="flex items-center gap-3"><Landmark className="h-7 w-7 text-gold" /><span className="font-serif text-3xl">Bank Transfer</span></span>{method === "bank" && <Check className="h-6 w-6 text-gold" />}
              </button>
              <p className="mt-2 text-paper/70">{DONATION.bank}</p>
              <dl className="mt-5 space-y-3 text-sm">
                <div><dt className="text-paper/55">Account name</dt><dd className="font-semibold">{DONATION.bankName}</dd></div>
                <div><dt className="text-paper/55">Account number</dt><dd className="font-display text-2xl text-gold tracking-wide">{DONATION.account}</dd></div>
                <div className="grid grid-cols-2 gap-3"><div><dt className="text-paper/55">SWIFT</dt><dd className="font-semibold">{DONATION.swift}</dd></div><div><dt className="text-paper/55">Bank code</dt><dd className="font-semibold">{DONATION.bankCode}</dd></div></div>
                <div><dt className="text-paper/55">District</dt><dd className="font-semibold">{DONATION.district}</dd></div>
              </dl>
              <div className="mt-5"><CopyButton value={DONATION.account} label="bank account number" /></div>
            </article>
          </div>

          <div className="mt-6 rounded-3xl border border-gold/30 bg-gold/10 p-6">
            <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-gold">Step 3 · Confirm your gift</p>
            <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="flex gap-3 text-paper/85"><ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-gold" /><span>Your reference is <strong className="text-paper">{reference}</strong>. After paying, tap below — WhatsApp opens to <strong className="text-paper">{WHATSAPP.local}</strong> with your gift details ready to send, so we can thank you and account for every shilling. You can also email <a className="font-semibold text-paper underline" href="mailto:homeofgloryalone@gmail.com">homeofgloryalone@gmail.com</a>.</span></p>
              <a href={`${WHATSAPP.href}?text=${waText}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[56px] shrink-0 items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#3be07c,#25d366_45%,#128c7e)] px-7 py-4 font-bold text-white shadow-[0_16px_34px_-12px_rgba(37,211,102,0.85)] ring-1 ring-white/30 ring-inset transition hover:scale-[1.02]"><BrandIcon label="WhatsApp" className="h-5 w-5" /> Confirm on WhatsApp</a>
            </div>
            <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-paper/60"><Heart className="h-4 w-4 text-gold" /> Registered CBO · Serial CBO 0025731 · Reg. DSD/42/241/02/210510 · <Building2 className="h-4 w-4" /> East Reru, West Seme, Kisumu County</p>
          </div>
        </div>
      </div>
    </section>
  );
}
