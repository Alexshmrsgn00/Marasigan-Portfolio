# Alexandra Marasigan – Portfolio (Next.js + React + Tailwind CSS)

## Run it
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Edit your content
Almost everything (name, email, jobs, skills, samples, services, steps, prices) lives in `data/content.js`.
Search the project for `TODO` to find placeholders: email, phone, social links, prices, portrait photo, sample screenshots.

## Structure
- `app/` – layout (fonts, metadata), page, `globals.css` (Tailwind v4 theme, animations)
- `components/` – one file per section, plus `Sky.jsx` (scroll shooting stars) and `PhoneWidget.jsx` (vibrating contact phone)
- Colors are CSS variables in `globals.css`; dark mode follows the visitor's device.

## Deploy
Push to GitHub and import the repo in Vercel (free). No settings needed.
