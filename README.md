# Brilliant Public School — single-page website

React 18 + Vite + Bootstrap 5 (reboot + grid only, for a lean CSS bundle).

## Run
    npm install
    npm run dev       # http://localhost:5173
    npm run build     # output in /dist

## Customise
- **All content** (school name, contacts, sections, testimonials, gallery, stats): `src/data/siteData.js`
- **Images**: put files in `public/images/` and replace URLs in `siteData.js` with `'/images/name.jpg'`
  (Unsplash URLs get an automatic responsive srcset; broken images fall back to a patterned placeholder.)
- **Logo**: `src/components/Logo.jsx` and `public/favicon.svg`
- **Colours & fonts**: CSS variables at the top of `src/styles/main.css`
- **SEO**: title, meta, Open Graph and School JSON-LD in `index.html`
- **Enquiry form**: set `school.enquiryEndpoint` (e.g. `/api/enquiry`). The form POSTs JSON:
  `{ parent, student, grade, phone, email, message }`. Empty = demo mode.

## Deploy (cPanel / static hosting)
`npm run build`, then upload the contents of `dist/` to `public_html/`. Paths are relative (`base: './'`), so it also works from a sub-folder.
