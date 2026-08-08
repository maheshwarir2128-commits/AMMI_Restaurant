# AMMI — Restaurant Website

A premium, responsive website for AMMI, an authentic Tamil & South Indian restaurant.
Built as static HTML/CSS/JS — no build step required, deploys instantly to Vercel.

## What's included
- `index.html` — Homepage (hero, story, cuisine preview, journey, signatures, experience, gallery, services, offers, reservation form, reviews, final CTA)
- `menu.html` — Full interactive menu with category/veg filters
- `contact.html` — Contact details, hours, map placeholder, contact form
- `css/style.css` — Full design system (colors, type, components, responsive rules)
- `js/main.js` — Navigation, scroll reveal, mobile menu, form handling
- `js/data.js` — Editable menu items, offers, testimonials, restaurant info (reference data — update prices/hours here, then mirror changes into the HTML)

## Deploy to Vercel

**Option A — Vercel Dashboard (no CLI needed)**
1. Unzip this folder.
2. Go to https://vercel.com/new
3. Choose "Deploy" → drag and drop the unzipped folder, OR push it to a GitHub repo and import it in Vercel.
4. Framework preset: choose **"Other"** (it's a static site — no build command needed).
5. Click Deploy.

**Option B — Vercel CLI**
```bash
npm i -g vercel
cd ammi
vercel
```
Follow the prompts (accept defaults — no build command, output directory is the project root).

## Things to customize before going live
- **Images**: All photos currently link to Unsplash placeholder URLs so the site works immediately. Replace `src` attributes in the HTML with your own professional photography for full brand authenticity.
- **Contact details**: Phone, email, address and hours are placeholders in `index.html`, `menu.html`, `contact.html`, and `js/data.js` — search for `+91 98765 43210` and `hello@ammirestaurant.com` and replace everywhere.
- **Map**: `contact.html` has a placeholder map image — swap in a real Google Maps embed `<iframe>` using your actual location.
- **Menu PDF**: The "Download Menu PDF" buttons currently show an alert. Add your PDF at `assets/ammi-menu.pdf` and update the two buttons' `href` in `menu.html`.
- **Prices & offers**: Edit directly in `menu.html` and the Offers section of `index.html` (also mirrored in `js/data.js` for reference).
- **Forms**: The reservation and contact forms currently simulate submission client-side. Connect them to a real backend, email service (e.g. Formspree, Resend), or booking system before launch.
- **Social links**: Update the `#` placeholders in the footer to your real Instagram/Facebook/YouTube URLs.

## Notes
- Fully responsive (mobile, tablet, laptop, desktop) with floating WhatsApp/Reserve buttons on mobile.
- Accessible: skip link, visible focus states, alt text, semantic headings, labeled form fields.
- SEO: meta description, Open Graph tags, and Restaurant schema.org structured data included in `index.html`.
- Animations respect `prefers-reduced-motion`.
