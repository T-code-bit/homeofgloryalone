# Home of Glory Orphanage (HOGA) — PBO Website

Live (working link): https://homeofglory.vercel.app
Also live: https://homeofgloryalone.vercel.app
Vercel project: `homeofgloryalone` (TRIBAL's projects), Git-linked to this repo — pushes to `main` auto-deploy
GitHub repo: https://github.com/T-code-bit/homeofgloryalone

Full-stack static site + Vercel serverless API:
- `index.html` — hero, impact (150 children / 100 youths / 15 staff / 50 caregivers), about, vision/mission, programmes, director, gallery (16 real photos supplied by George), support/volunteer enquiry, registration transparency, FAQ, contact
- `api/enquiry.js` — validates enquiries, issues HOGA reference, emails homeofgloryalone@gmail.com when `RESEND_API_KEY` is set in Vercel; client then hands over to WhatsApp +254 718 464 449 with details prefilled (no payment taken on site)
- `api/health.js` — health check
- `privacy.html` — privacy notice incl. children's photo review/removal contact
- Real logo from George's email attachment, white background converted to transparent, blended on cream pill nav
- Contacts: homeofgloryalone@gmail.com, +254 718 464 449, +254 707 119 399 (from logo), East Reru, West Seme, Kisumu County; P.O. Box 13-40139, Akala, Kenya
- Registration: Serial CBO 0025731, Reg. DSD/42/241/02/210510, registered 28 July 2021. Director: Apostle George Owino
- Price agreed with George: KES 16,500 (40/30/30). Domain spelling in his email (homeofgloryalon.org) still to confirm before any custom domain work — do not buy/attach without confirmation.
- Credit: Tribal Tech Nexus (footer)
