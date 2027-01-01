import { useEffect, useState } from "react";
import { Building2, Check, Copy, Globe2, Heart, Landmark, Mail, Phone, ShieldCheck, Smartphone } from "lucide-react";
import { DONATION, WHATSAPP } from "@/lib/hoga";
import { BrandIcon } from "@/components/site/SocialLinks";

function CopyButton({ value, label, text }: { value: string; label: string; text?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button type="button" aria-label={`Copy ${label}`} onClick={async () => { try { await navigator.clipboard.writeText(value); } catch { const ta=document.createElement("textarea"); ta.value=value; ta.style.position="fixed"; ta.style.opacity="0"; document.body.appendChild(ta); ta.select(); try{document.execCommand("copy");}catch{} ta.remove(); } setCopied(true); setTimeout(() => setCopied(false), 1800); }} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-hairline bg-white px-4 py-2 text-sm font-semibold text-ink hover:border-royal hover:text-royal">
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} {copied ? "Copied" : (text ?? "Copy")}
    </button>
  );
}

const AMOUNTS = [500, 1000, 2500, 5000, 10000];
const PURPOSES = ["Where most needed", "Food & shelter", "Education", "Healthcare", "Sponsor a child", "Youth empowerment"];
type Method = "mpesa" | "mpesa-number" | "bank" | "worldremit" | "paypal";
const METHOD_LABEL: Record<Method, string> = {
  mpesa: `Lipa na M-PESA Paybill ${DONATION.paybill}`,
  "mpesa-number": `M-PESA Send Money ${DONATION.mobile}`,
  bank: "Wire Transfer / Bank",
  worldremit: "WorldRemit",
  paypal: "PayPal",
};

export default function Donation() {
  const [amount, setAmount] = useState<number>(1000);
  const [custom, setCustom] = useState("");
  const [purpose, setPurpose] = useState(PURPOSES[0]);
  const [name, setName] = useState("");
  const [method, setMethod] = useState<Method>("mpesa");
  const finalAmount = custom ? Number(custom.replace(/[^0-9]/g, "")) || 0 : amount;
  // Generated after mount only: a random value during SSR breaks hydration.
  const [reference, setReference] = useState("HOGA-2027-XXXXXX");
  useEffect(() => { setReference(`HOGA-${new Date().getFullYear()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`); }, []);
  const waText = encodeURIComponent(`Hello Home of Glory, I have donated on your website.\n\nName: ${name || "(please add your name)"}\nAmount: KES ${finalAmount ? finalAmount.toLocaleString() : "—"}\nPurpose: ${purpose}\nMethod: ${METHOD_LABEL[method]}\nReference: ${reference}\n\nPlease confirm receipt. Thank you.`);
  const confirmEmail = method === "paypal" ? DONATION.paypalEmail : DONATION.confirmEmail;
  const inputCls = "min-h-[52px] w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3 text-base text-paper placeholder:text-paper/45 outline-none focus:border-gold";
  const cardCls = (m: Method) => `overflow-hidden rounded-3xl border-2 transition ${method === m ? "border-gold bg-gold/10" : "border-white/10 bg-white/[0.07]"}`;

  return (
    <section id="donate" className="scroll-mt-36 overflow-hidden rounded-[2rem] bg-ink text-paper shadow-2xl">
      <div className="grid lg:grid-cols-5">
        <div className="relative min-h-80 lg:col-span-2">
          <img src="/images/director.jpg" alt="Apostle George Owino, Director of Home of Glory, with the children and donated supplies" className="absolute inset-0 h-full w-full object-cover object-[52%_15%]" loading="lazy" decoding="async" width={800} height={600} />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
          <div className="absolute bottom-0 p-7 md:p-9">
            <h2 className="font-display text-4xl md:text-5xl text-balance">Your gift becomes food, school &amp; shelter.</h2>
            <p className="mt-3 text-paper/80">Apostle George Owino, Director &amp; Founder, with the children of HOGA. Everything happens on this page — choose your gift, pay using the official details, then confirm with us.</p>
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
            {/* Lipa na M-PESA Paybill */}
            <article className={`overflow-hidden rounded-3xl border-2 transition ${method === "mpesa" ? "border-[#00c853] bg-[#00a651]/15 shadow-[0_20px_50px_-20px_rgba(0,200,83,0.8)]" : "border-white/10 bg-white/[0.07]"}`}>
              <div className="bg-[linear-gradient(135deg,#00c853,#00a651_55%,#007a3d)] px-6 py-5 text-white">
                <button type="button" onClick={() => setMethod("mpesa")} aria-pressed={method === "mpesa"} className="flex w-full items-center justify-between text-left" aria-label="Donate by Lipa na M-PESA Paybill">
                  <span className="flex items-center gap-3"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-[#00a651] shadow"><Smartphone className="h-7 w-7" /></span><span><span className="block font-display text-3xl leading-none tracking-tight">LIPA NA M-PESA</span><span className="mt-1 block text-sm font-semibold text-white/90">Paybill · Donate in seconds</span></span></span>{method === "mpesa" && <Check className="h-7 w-7 shrink-0" />}
                </button>
              </div>
              <div className="p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#5eead4]">Paybill Number</p>
                <p className="mt-2 flex flex-nowrap gap-1.5" aria-label={`Paybill number ${DONATION.paybillDisplay}`}>
                  {DONATION.paybill.split("").map((d, i) => (
                    <span key={i} className={`grid h-10 w-7 shrink-0 place-items-center rounded-lg bg-white font-display text-xl text-[#0b3d91] shadow min-[420px]:h-11 min-[420px]:w-8 min-[420px]:text-2xl ${i === 2 ? "mr-2 sm:mr-2.5" : ""}`}>{d}</span>
                  ))}
                </p>
                <p className="mt-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#5eead4]">Account Name</p>
                <p className="mt-1.5 inline-block rounded-lg border-2 border-[#00c853] bg-white px-3 py-1.5 font-display text-xl tracking-wide text-[#0b3d91]">{DONATION.accountName}</p>
                <ol className="mt-5 space-y-2 rounded-2xl bg-black/25 p-4 text-sm text-paper/85">
                  <li><strong className="text-white">1.</strong> Open M-PESA → <strong className="text-white">Lipa na M-PESA</strong> → <strong className="text-white">Pay Bill</strong></li>
                  <li><strong className="text-white">2.</strong> Business Number: <strong className="text-white">{DONATION.paybill}</strong></li>
                  <li><strong className="text-white">3.</strong> Account Number: <strong className="text-white">{DONATION.accountName}</strong></li>
                  <li><strong className="text-white">4.</strong> Enter your amount{finalAmount ? <> — <strong className="text-white">KES {finalAmount.toLocaleString()}</strong></> : null}, then your PIN</li>
                </ol>
                <div className="mt-5 flex flex-wrap gap-3">
                  <CopyButton value={DONATION.paybill} label="Paybill number" text="Copy Paybill" />
                  <CopyButton value={DONATION.accountName} label="account name" text="Copy Account Name" />
                </div>
              </div>
            </article>

            {/* M-PESA Send Money — another M-PESA option, to George's number */}
            <article className={`overflow-hidden rounded-3xl border-2 transition ${method === "mpesa-number" ? "border-[#00c853] bg-[#00a651]/15 shadow-[0_20px_50px_-20px_rgba(0,200,83,0.8)]" : "border-white/10 bg-white/[0.07]"}`}>
              <div className="p-6">
                <button type="button" onClick={() => setMethod("mpesa-number")} aria-pressed={method === "mpesa-number"} className="flex w-full items-center justify-between text-left" aria-label="Donate by M-PESA Send Money to George Otieno Owino">
                  <span className="flex items-center gap-3"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#00a651] text-white shadow"><Smartphone className="h-7 w-7" /></span><span><span className="block font-display text-3xl leading-none tracking-tight">M-PESA Number</span><span className="mt-1 block text-sm font-semibold text-paper/70">Send Money · another M-PESA option</span></span></span>{method === "mpesa-number" && <Check className="h-7 w-7 shrink-0 text-[#00c853]" />}
                </button>
                <p className="mt-5 text-sm font-semibold uppercase tracking-[0.18em] text-[#5eead4]">Send Money To</p>
                <p className="mt-2 whitespace-nowrap font-display text-[2rem] tracking-wide text-white min-[420px]:text-4xl">0718 464 449</p>
                <p className="mt-2 text-sm text-paper/80">Name: <strong className="font-bold text-white">{DONATION.mobileName}</strong> · International: {DONATION.mobile}</p>
                <ol className="mt-5 space-y-2 rounded-2xl bg-black/25 p-4 text-sm text-paper/85">
                  <li><strong className="text-white">1.</strong> Open M-PESA → <strong className="text-white">Send Money</strong></li>
                  <li><strong className="text-white">2.</strong> Phone Number: <strong className="text-white">0718 464 449</strong></li>
                  <li><strong className="text-white">3.</strong> Enter your amount{finalAmount ? <> — <strong className="text-white">KES {finalAmount.toLocaleString()}</strong></> : null}, confirm <strong className="text-white">{DONATION.mobileName}</strong>, then your PIN</li>
                </ol>
                <div className="mt-5 flex flex-wrap gap-3">
                  <CopyButton value="0718464449" label="M-PESA Send Money number" text="Copy Number" />
                  <a href="tel:+254718464449" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-paper transition hover:border-gold hover:text-gold"><Phone className="h-4 w-4" /> Call to confirm</a>
                </div>
              </div>
            </article>

            {/* Wire transfer / bank */}
            <article className={cardCls("bank")}>
              <div className="p-6">
                <button type="button" onClick={() => setMethod("bank")} aria-pressed={method === "bank"} className="flex w-full items-center justify-between text-left">
                  <span className="flex items-center gap-3"><Landmark className="h-7 w-7 shrink-0 text-gold" /><span><span className="block font-serif text-3xl leading-none">Wire Transfer</span><span className="mt-1 block text-sm text-paper/70">Give through bank · {DONATION.bank}</span></span></span>{method === "bank" && <Check className="h-6 w-6 shrink-0 text-gold" />}
                </button>
                <p className="mt-5 font-mono text-[10px] tracking-[0.28em] uppercase text-gold">Payment Details</p>
                <dl className="mt-3 space-y-3 text-sm">
                  <div><dt className="text-paper/55">ACCOUNT NAME</dt><dd className="font-semibold">{DONATION.bankName}</dd></div>
                  <div><dt className="text-paper/55">ACCOUNT NUMBER</dt><dd className="font-display text-2xl text-gold tracking-wide break-all">{DONATION.account}</dd></div>
                  <div className="grid grid-cols-2 gap-3">
                    <div><dt className="text-paper/55">SWIFT CODE</dt><dd className="font-semibold">{DONATION.swift}</dd></div>
                    <div><dt className="text-paper/55">BANK CODE</dt><dd className="font-semibold">{DONATION.bankCode}</dd></div>
                    <div><dt className="text-paper/55">COUNTRY</dt><dd className="font-semibold">{DONATION.country}</dd></div>
                    <div><dt className="text-paper/55">DISTRICT</dt><dd className="font-semibold">{DONATION.district}</dd></div>
                  </div>
                </dl>
                <div className="mt-5 flex flex-wrap gap-3">
                  <CopyButton value={DONATION.account} label="bank account number" text="Copy Account Number" />
                  <CopyButton value={DONATION.swift} label="SWIFT code" text="Copy SWIFT" />
                </div>
              </div>
            </article>

            {/* WorldRemit */}
            <article className={cardCls("worldremit")}>
              <div className="p-6">
                <button type="button" onClick={() => setMethod("worldremit")} aria-pressed={method === "worldremit"} className="flex w-full items-center justify-between text-left">
                  <span className="flex items-center gap-3"><Globe2 className="h-7 w-7 shrink-0 text-[#b79cff]" /><span><span className="block font-serif text-3xl leading-none">WorldRemit</span><span className="mt-1 block text-sm text-paper/70">It&apos;s simple, easy and fast</span></span></span>{method === "worldremit" && <Check className="h-6 w-6 shrink-0 text-gold" />}
                </button>
                <p className="mt-4 text-sm leading-relaxed text-paper/80">Download the WorldRemit App on Apple Store or Google Play Store, create your pin and give.</p>
                <p className="mt-5 font-mono text-[10px] tracking-[0.28em] uppercase text-gold">Payment Detail · Send To</p>
                <dl className="mt-3 space-y-3 text-sm">
                  <div><dt className="text-paper/55">NAME</dt><dd className="font-semibold">{DONATION.worldRemitName}</dd></div>
                  <div><dt className="text-paper/55">DELIVERY METHOD</dt><dd className="font-semibold">Mobile Money</dd></div>
                  <div className="grid grid-cols-2 gap-3">
                    <div><dt className="text-paper/55">COUNTRY</dt><dd className="font-semibold">Kenya</dd></div>
                    <div><dt className="text-paper/55">PHONE NO</dt><dd className="font-semibold">{DONATION.worldRemitPhone}</dd></div>
                  </div>
                </dl>
                <div className="mt-5"><CopyButton value="+254718464449" label="WorldRemit phone number" text="Copy Phone Number" /></div>
              </div>
            </article>

            {/* PayPal */}
            <article className={`${cardCls("paypal")} md:col-span-2`}>
              <div className="p-6">
                <button type="button" onClick={() => setMethod("paypal")} aria-pressed={method === "paypal"} className="flex w-full items-center justify-between text-left">
                  <span className="flex items-center gap-3"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white font-display text-2xl italic text-[#003087] shadow">P</span><span><span className="block font-serif text-3xl leading-none">PayPal</span><span className="mt-1 block text-sm text-paper/70">Donate by PayPal or card</span></span></span>{method === "paypal" && <Check className="h-6 w-6 shrink-0 text-gold" />}
                </button>
                <p className="mt-4 text-sm leading-relaxed text-paper/80">
                  You can also give through PayPal. Once the transfer is complete, please send us an email with your full names and donation amount to{" "}
                  <a className="font-semibold text-paper underline break-all" href={`mailto:${DONATION.paypalEmail}`}>{DONATION.paypalEmail}</a>.
                  This will enable us track our donation and also we&apos;ll send you a special personalized thank you message. God Bless You!
                </p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <a href={`mailto:${DONATION.paypalEmail}?subject=${encodeURIComponent("PayPal donation confirmation — Home of Glory")}&body=${encodeURIComponent(`Hello Home of Glory,\n\nI have donated via PayPal.\n\nFull names: ${name || ""}\nDonation amount: ${finalAmount ? `KES ${finalAmount.toLocaleString()}` : ""}\nReference: ${reference}\n\nThank you.`)}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#ffc439] px-5 py-2 text-sm font-bold text-[#003087] shadow hover:bg-[#ffd35c]">
                    <Mail className="h-4 w-4" /> Email PayPal confirmation
                  </a>
                  <CopyButton value={DONATION.paypalEmail} label="PayPal confirmation email" text="Copy Email" />
                </div>
              </div>
            </article>
          </div>

          <div className="mt-6 rounded-3xl border border-gold/30 bg-gold/10 p-6">
            <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-gold">Step 3 · Confirm your gift</p>
            <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <p className="flex gap-3 text-paper/85"><ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-gold" /><span>
                Once the payment is complete, please send us an email with your full names and donation amount to{" "}
                <a className="font-semibold text-paper underline break-all" href={`mailto:${confirmEmail}`}>{confirmEmail}</a>
                {method !== "paypal" && <> or call <a className="font-semibold text-paper underline" href="tel:+254718464449">{DONATION.confirmPhone}</a></>}.
                This will enable us track our donation and we&apos;ll also send you a special personalized thank you note. God Bless You!
                <span className="mt-2 block">Your reference is <strong className="text-paper">{reference}</strong> — or tap below and WhatsApp opens to <strong className="text-paper">{WHATSAPP.local}</strong> with your gift details ready to send.</span>
              </span></p>
              <a href={`${WHATSAPP.href}?text=${waText}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[56px] shrink-0 items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,#3be07c,#25d366_45%,#128c7e)] px-7 py-4 font-bold text-white shadow-[0_16px_34px_-12px_rgba(37,211,102,0.85)] ring-1 ring-white/30 ring-inset transition hover:scale-[1.02]"><BrandIcon label="WhatsApp" className="h-5 w-5" /> Confirm on WhatsApp</a>
            </div>
            <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-paper/60"><Heart className="h-4 w-4 text-gold" /> Registered CBO · Serial CBO 0025731 · Reg. DSD/42/241/02/210510 · <Building2 className="h-4 w-4" /> East Reru, West Seme, Kisumu County · <Phone className="h-4 w-4" /> {DONATION.confirmPhone}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
