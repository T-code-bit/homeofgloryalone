import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Heart, HandHeart, Users } from "lucide-react";
import Layout, { ORG } from "@/components/site/Layout";
import { submitEnquiry } from "@/lib/enquiry";
import Donation from "@/components/site/Donation";
import { SUPPORT_ITEMS, HISTORY, DONATION_PROVIDES, DONATION_PROVIDES_INTRO } from "@/lib/hoga";
export const Route = createFileRoute("/support")({
  head: () => ({ meta: [
    { title: "Support a Child — Home of Glory Orphanage (HOGA)" },
    { name: "description", content: "Support a child at Home of Glory Orphanage (HOGA) in Kisumu County: sponsor, volunteer, partner or enquire. We reply on WhatsApp and email." },
  ], links: [{ rel: "canonical", href: "https://hoga.tribaltechnexus.co.ke/support" }] }),
  component: Support,
});
const ways=[
  {icon:Heart,title:"Sponsor a Child",text:"Help cover food, clothing, shelter, education and healthcare for a child in our care.",img:"/images/girl.svg",alt:"A young girl in a yellow dress at Home of Glory"},
  {icon:Users,title:"Volunteer",text:"Share your time and skills — teaching, mentorship, vocational training and care.",img:"/images/lunch.svg",alt:"A child at Home of Glory with a plate of food at lunch"},
  {icon:HandHeart,title:"Partner With Us",text:"Churches, organisations and well-wishers partnering to transform communities.",img:"/images/chickens.svg",alt:"Chickens kept at Home of Glory as part of its livelihood work"},
];
function Support(){
  const [state,setState]=useState<"idle"|"sending"|"done"|"error">("idle");
  const [reference,setReference]=useState("");
  const [waLink,setWaLink]=useState("");
  const [error,setError]=useState("");
  async function onSubmit(e:FormEvent<HTMLFormElement>){
    e.preventDefault(); setState("sending"); setError("");
    const fd=new FormData(e.currentTarget);
    const data={name:String(fd.get("name")||""),phone:String(fd.get("phone")||""),email:String(fd.get("email")||""),interest:String(fd.get("interest")||""),message:String(fd.get("message")||""),consent:true as const};
    try{
      const res=await submitEnquiry({data});
      setReference(res.reference); setState("done");
      const text=encodeURIComponent(`Hello Home of Glory, I am ${data.name}. I would like to: ${data.interest}. ${data.message} (Ref: ${res.reference})`);
      setWaLink(`https://wa.me/254787119399?text=${text}`);
    }catch{ setState("error"); setError("We could not send the enquiry just now. Please check your details and try again, or WhatsApp us on 0787 119 399."); }
  }
  const input="w-full rounded-xl border border-hairline bg-white px-4 py-3.5 text-base outline-none focus:ring-2 focus:ring-royal";
  return (<Layout>
    <section className="container-page py-16 md:py-24">
      <p className="eyebrow mb-4">Support HOGA</p>
      <h1 className="font-display text-5xl md:text-7xl text-balance max-w-4xl">Support a child. <span className="text-royal">Restore hope.</span></h1>
      <p className="mt-8 max-w-3xl text-lg md:text-xl text-muted-foreground leading-relaxed">Your support cares for the 65 children in our home today, within a wider reach of 150 children rescued and supported and 100 youths empowered toward independent futures. Tell us how you would like to help — we will continue the conversation on WhatsApp. You can give securely using the official payment details below, or send an enquiry first.</p>
      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {ways.map((w)=>(<article key={w.title} className="overflow-hidden rounded-3xl bg-paper-2"><img src={w.img} alt={w.alt} className="aspect-[4/3] w-full object-cover object-[50%_25%]" loading="lazy" decoding="async" /><div className="p-7"><w.icon className="h-7 w-7 text-royal mb-4" /><h2 className="font-serif text-3xl">{w.title}</h2><p className="mt-3 text-muted-foreground leading-relaxed">{w.text}</p></div></article>))}
      </div>
      <div className="mt-14 rounded-[2rem] bg-gradient-to-br from-[#fff3d6] via-white to-[#e6fff2] p-8 md:p-10 ring-1 ring-hairline shadow-lg">
        <h2 className="font-display text-3xl md:text-4xl">What your donation provides</h2>
        <p className="mt-4 max-w-3xl text-muted-foreground leading-relaxed">{DONATION_PROVIDES_INTRO}</p>
        <ol className="mt-7 grid gap-4 md:grid-cols-2">
          {DONATION_PROVIDES.map((item, i) => (
            <li key={item.title} className={`rounded-3xl bg-white p-6 shadow ring-1 ring-hairline ${i === DONATION_PROVIDES.length - 1 ? "md:col-span-2" : ""}`}>
              <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-royal">{i + 1} · {item.title}</p>
              <p className="mt-2.5 leading-relaxed text-muted-foreground"><strong className="text-ink">{item.title}:</strong> {item.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-7 max-w-3xl text-muted-foreground leading-relaxed">You can also partner with us by contributing any of the following for the children in our care. {HISTORY.currently}</p>
        <ul className="mt-5 flex flex-wrap gap-3">{SUPPORT_ITEMS.map((item)=>(<li key={item} className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-royal shadow ring-1 ring-hairline">{item}</li>))}</ul>
      </div>
      <div className="mt-14"><Donation /></div>
      <div className="mt-14 grid gap-12 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <h2 className="font-display text-3xl md:text-4xl">Send an enquiry</h2>
          <p className="mt-4 text-muted-foreground leading-relaxed">Director: {ORG.director}<br />{ORG.address}<br /><a className="underline" href="tel:+254718464449">{ORG.phone}</a> · <a className="underline" href="tel:+254787119399">{ORG.phone2}</a><br /><a className="underline break-all" href={`mailto:${ORG.email}`}>{ORG.email}</a></p>
          <p className="mt-6 text-sm text-muted-foreground">Registered CBO · Serial CBO 0025731 · Reg. DSD/42/241/02/210510 · {ORG.registered}</p>
        </div>
        <div className="lg:col-span-3">
          {state==="done" ? (
            <div className="rounded-3xl bg-paper-2 p-8 text-center">
              <CheckCircle2 className="h-12 w-12 text-royal mx-auto mb-4" />
              <h2 className="font-serif text-3xl">Thank you — enquiry received.</h2>
              <p className="mt-3 text-muted-foreground">Your reference is <strong className="text-ink">{reference}</strong>. Tap below to complete your message to us on WhatsApp {ORG.whatsapp}.</p>
              {waLink && <a href={waLink} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-[52px] items-center gap-2 rounded-full bg-[#128c7e] px-7 py-3.5 font-semibold text-white shadow-lg transition hover:bg-[#25d366]">Continue on WhatsApp <ArrowUpRight className="h-4 w-4" /></a>}
            </div>
          ) : (
            <form onSubmit={onSubmit} className="grid gap-4 rounded-3xl bg-paper-2 p-6 md:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-medium">Your name<input name="name" required minLength={2} className={input} autoComplete="name" /></label>
                <label className="grid gap-2 text-sm font-medium">Phone / WhatsApp<input name="phone" required minLength={7} className={input} autoComplete="tel" inputMode="tel" /></label>
              </div>
              <label className="grid gap-2 text-sm font-medium">Email (optional)<input name="email" type="email" className={input} autoComplete="email" /></label>
              <label className="grid gap-2 text-sm font-medium">I would like to
                <select name="interest" required className={input} defaultValue="Sponsor a child">
                  <option>Sponsor a child</option><option>Volunteer</option><option>Partner with HOGA</option><option>Donate supplies</option><option>Visit the home</option><option>Other enquiry</option>
                </select></label>
              <label className="grid gap-2 text-sm font-medium">Message<textarea name="message" rows={4} className={input} placeholder="Tell us how you would like to help…" /></label>
              <label className="flex items-start gap-3 text-sm text-muted-foreground"><input type="checkbox" required className="mt-1 h-4 w-4" /><span>I consent to Home of Glory Alone CBO contacting me about this enquiry.</span></label>
              {state==="error" && <p className="text-sm text-red-700" role="alert">{error}</p>}
              <button type="submit" disabled={state==="sending"} className="inline-flex items-center justify-center gap-2 rounded-full bg-ink text-paper px-7 py-4 text-sm hover:bg-royal transition disabled:opacity-60">
                {state==="sending"?"Sending…":"Send Enquiry"} <ArrowUpRight className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  </Layout>);
}
