import { createFileRoute, Link } from "@tanstack/react-router";
import Layout, { ORG } from "@/components/site/Layout";
export const Route = createFileRoute("/privacy")({
  head: () => ({ meta: [
    { title: "Privacy Policy — Home of Glory Orphanage (HOGA)" },
    { name: "description", content: "Privacy policy for the Home of Glory Orphanage (HOGA) website, aligned with the Kenya Data Protection Act, 2019." },
  ], links: [{ rel: "canonical", href: "https://hoga.tribaltechnexus.co.ke/privacy" }] }),
  component: Privacy,
});
function Privacy(){
  return (<Layout><section className="container-page py-16 md:py-24 max-w-3xl">
    <p className="eyebrow mb-4">Privacy</p>
    <h1 className="font-display text-5xl text-balance">Privacy Policy</h1>
    <div className="mt-8 space-y-5 text-lg text-muted-foreground leading-relaxed">
      <p>This website is operated by {ORG.org} (Home of Glory Orphanage, HOGA), East Reru, West Seme, Kisumu County, Kenya. We respect your privacy and handle personal data in line with the Kenya Data Protection Act, 2019.</p>
      <p><strong className="text-ink">Enquiries.</strong> When you send a support enquiry, we collect your name, phone number, optional email, area of interest and message, with your consent, only to respond to you. Enquiries may be emailed to {ORG.email} and continued on WhatsApp at your direction.</p>
      <p><strong className="text-ink">Children's photos.</strong> Photos on this site were supplied by HOGA. If you are a parent, guardian or representative and would like a photo reviewed or removed, contact us at {ORG.email} or {ORG.phone} and we will act promptly.</p>
      <p><strong className="text-ink">Donations, no tracking.</strong> Donation details are published on this website; gifts are paid by Lipa na M-PESA Paybill, wire/bank transfer, WorldRemit or PayPal using those official details and confirmed with HOGA on WhatsApp 0787 119 399 or by email. This website does not use advertising trackers.</p>
      <p><strong className="text-ink">Your rights.</strong> You may ask us to access, correct or delete personal data you have shared with us by emailing {ORG.email}.</p>
      <p><Link to="/contact" className="underline text-ink">Contact us</Link> with any privacy question.</p>
    </div>
  </section></Layout>);
}
