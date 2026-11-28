# Rajeshwari D – Developer Portfolio (React + Vite + Tailwind CSS)

## Run locally
```
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
```

## Customize
- All text, links, projects and certificates: `src/data.js`
- Resume: replace `public/resume.pdf` (keep the file name)
- Photo: replace `public/profile.jpg`
- Contact form: set `FORM_ENDPOINT` in `src/components/Contact.jsx` (e.g. a Formspree URL). Empty = opens the visitor's email app.

## Deploy
Upload the repo to GitHub and import it in Vercel or Netlify (build: `npm run build`, output: `dist`).
