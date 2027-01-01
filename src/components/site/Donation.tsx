import { useState } from "react";
import { ArrowUpRight, Building2, Check, Copy, Landmark, Smartphone } from "lucide-react";
import { DONATION } from "@/lib/hoga";

function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button type="button" aria-label={`Copy ${label}`} onClick={async () => { await navigator.clipboard.writeText(value); setCopied(true); setTimeout(() => setCopied(false), 1800); }} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-hairline bg-white px-4 py-2 text-sm font-semibold hover:border-royal hover:text-royal">
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} {copied ? "Copied" : "Copy"}
    </button>
  );
}

export default function Donation() {
  return (
    <section className="overflow-hidden rounded-[2rem] bg-ink text-paper shadow-2xl">
      <div className="grid lg:grid-cols-5">
        <div className="relative min-h-72 lg:col-span-2">
          <img src="/images/meals.svg" alt="Children at Home of Glory gathered for a meal" className="absolute inset-0 h-full w-full object-cover" loading="lazy" decoding="async" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" />
          <div className="absolute bottom-0 p-7 md:p-9">
            <p className="eyebrow !text-gold mb-3">Give with confidence</p>
            <h2 className="font-display text-4xl md:text-5xl text-balance">Your gift becomes food, school &amp; shelter.</h2>
          </div>
        </div>
        <div className="p-7 md:p-10 lg:col-span-3">
          <div className="grid gap-5 md:grid-cols-2">
            <article className="rounded-3xl bg-white/[0.07] border border-white/10 p-6">
              <Smartphone className="h-7 w-7 text-gold" />
              <h3 className="mt-4 font-serif text-3xl">Mobile Money</h3>
              <p className="mt-2 text-paper/70">M-Pesa / Airtel Money / WorldRemit</p>
              <dl className="mt-5 space-y-3 text-sm">
                <div><dt className="text-paper/55">Name</dt><dd className="font-semibold">{DONATION.mobileName}</dd></div>
                <div><dt className="text-paper/55">Phone</dt><dd className="font-display text-2xl text-gold">{DONATION.mobile}</dd></div>
              </dl>
              <div className="mt-5"><CopyButton value="+254718464449" label="mobile money number" /></div>
            </article>
            <article className="rounded-3xl bg-white/[0.07] border border-white/10 p-6">
              <Landmark className="h-7 w-7 text-gold" />
              <h3 className="mt-4 font-serif text-3xl">Bank Transfer</h3>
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
          <div className="mt-6 flex flex-col gap-4 rounded-3xl border border-gold/30 bg-gold/10 p-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex gap-3 text-paper/80"><Building2 className="mt-1 h-5 w-5 shrink-0 text-gold" /><span>After giving, email <a className="font-semibold text-paper underline" href="mailto:homeofgloryalone@gmail.com">homeofgloryalone@gmail.com</a> with your name and amount so we can thank you and account for your gift.</span></p>
            <a href={DONATION.link} target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 font-semibold text-ink hover:bg-paper">Donation page <ArrowUpRight className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
