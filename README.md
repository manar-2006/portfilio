# Manar Nadji — Personal Portfolio

A dark, responsive personal portfolio featuring AI and Data Science education, technical interests, projects, experience, eight Coursera certificates, two ByteCraft leadership certificates, one Solrus internship attestation, and contact information. Built with React 19, TypeScript, TanStack Start, Vite, Tailwind CSS v4, Framer Motion, Lucide, and Radix-backed controls.

## Run locally
Install Node.js 22+ and Bun (or npm), then clone this repository and open its folder:
```sh
bun install
bun run dev
```
The URL is printed in your terminal. Use `bun run test` for tests, `bun run build` for a production build, and `bun run preview` to inspect production output. npm equivalents work: `npm install`, `npm run dev`, `npm test`, and `npm run build`.

## Edit your information
Open `src/data/portfolio.ts`. All editable portfolio facts are grouped here: personal details, navigation, biography, education, skills, experience, certificates, courses, activities, projects, languages, CV, and messages. Leave unknown details empty; the website displays honest placeholders instead of inventing information. Dates are literal supplied dates, not automatically updated.

### Add a project
Copy an object in `projects` and change its name, repository, image, description, technologies, contribution, and demo. Technologies is a list of names. Leave `demo` empty unless a real live link exists. Screenshots can be placed at `public/images/projects/your-project.png`, referenced as `/images/projects/your-project.png`; if absent, the project displays a designed placeholder. Use a 16:10 screenshot. For uploaded media in Lovable, prefer a CDN asset pointer and reference its `.url`.

### Add or update a certificate
Copy a certificate object; set a unique id, title, institution, date, verification URL, image, and optional PDF URL (leave pdf empty to omit its button). The initial eight certificates use rendered versions of your actual uploaded PDFs and retain the originals. Never add courses to the certificate list unless certified.

### Add a leadership certificate or internship attestation
Add a record to `leadershipCertificates` or `internshipAttestations` in `src/data/portfolio.ts`. Keep these distinct from `certificates` (Coursera). Each record has an id, title, recipient, organization, position, season, issue date, image preview, downloadable file URL, filename, description, and optional dates represented by empty strings. Uploaded media lives in `src/assets/` as Lovable asset pointers; import the pointer and use `.url`. When adding a PDF, upload both the original PDF and a rendered page thumbnail. The thumbnail opens in an accessible image dialog, with the original available through Open PDF and Download PDF. Image certificates download in the format stored by the asset service (WebP for the current ByteCraft files).

Keep internship start/end dates empty if the attestation does not specify them; the corrected Solrus attestation prints 20/07/2026 to 05/10/2026, stored as `startDate` and `endDate`. The uploaded Solrus document uses that issuer spelling, while the supplied experience remains Salrus, July 2026 – October 2026. Document download controls appear only after the file returns a valid PDF or image; unavailable files show a friendly status instead of a broken download.

The Skills view defaults to All Skills with unique technology names; each specialization tab keeps its own supplied list. Courses and academic activities appear in their own group outside the three document categories.

### Images and CV
The uploaded portrait is imported through `src/assets/profile.jpg.asset.json`; replace the media reference in `personal.profile` to change it. Additional image files can go in `public/images/`, or be uploaded through Lovable Assets with their generated `.asset.json` reference. Update data, not React files.

Put your real CV at `public/documents/cv/Manar_Nadji_CV.pdf` (browser URL `/documents/cv/Manar_Nadji_CV.pdf`) or update `cv.path` to the actual PDF URL. The site checks that the file returns a PDF before showing an iframe or download link. Until then, buttons show a friendly unavailable dialog. `cv.external` is an optional external link.

## Contact and security
The contact form validates required fields and email format, then opens an email draft addressed to `m_nadji@estin.dz`. The visitor must send it from their email application. The site does **not** claim delivery. No backend or environment variables are required for this mode.

To add real delivery, enable Lovable Cloud, add a TanStack Start server function with input validation and rate limiting, store a mail provider private key in Project Settings → Secrets, and return success only after the provider confirms acceptance. Do not use Supabase Edge Functions in this project: its server runtime is TanStack Start on Cloudflare Workers.

EmailJS is an alternative if you configure its public service ID, template ID and public key as `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY`. Restrict origins in EmailJS and add abuse protection. Browser environment variables are public: never put an email provider private key, password, or service-role credential in a `VITE_*` variable. Keep private keys only in server secrets. Do not commit `.env` files.

## Deployment
Recommended: use Publish in Lovable; editing the preview does not publish your live site.

This is a full-stack TanStack Start app, not a plain static Vite site. The current configuration targets Lovable/Cloudflare Workers. For Vercel or Netlify, first adapt the runtime/deployment adapter to the selected host using their current TanStack Start guidance, then import the GitHub repository, install with `bun install`, and build with `bun run build`. Use the output directory documented by that adapter—do not assume `dist` is a static site or add a catch-all SPA redirect. No contact secrets are needed while mailto is used. Verify the production page, route metadata, image delivery, and CV response after deployment.

## Accessibility
Dialogs support focus trapping, Escape, outside click, and background scroll locking. Skill tabs support arrow keys. Mobile navigation uses labelled buttons. Motion is reduced for visitors with reduced-motion preferences. All external links use safe attributes, and missing media has a fallback.
