# Home of Glory Orphanage (HOGA)

**Live (working link): https://homeofglory.vercel.app**
(homeofgloryalone.vercel.app permanently redirects here — one canonical link.)

Premium full-stack PBO website for Home of Glory Alone Community Based
Organization — East Reru, West Seme, Kisumu County, Kenya. Director:
Apostle George Owino. 150 children rescued & supported, 100 youths
empowered, 15 staff, 50 caregivers.

## Stack (same as Arise Cross Women)

- TanStack Start (SSR) + TanStack Router + React 19 + TypeScript
- Tailwind CSS 4, shadcn/ui components, Lucide icons
- Server function enquiry (`src/lib/enquiry.ts`): validated on the
  server, issues a `HOGA-YYYY-XXXXXX` reference, emails
  homeofgloryalone@gmail.com when `RESEND_API_KEY` is set in Vercel,
  then hands over to WhatsApp +254 718 464 449. No payment is taken
  on the website.
- Pages: Home, About, Programmes, Support, Contact, Privacy
- Vercel is Git-linked to this repo: pushes to `main` auto-deploy.

## Develop

```bash
bun install
bun run dev
bun run build
```

Built by [Tribal Tech Nexus](https://www.tribaltechnexus.co.ke).
