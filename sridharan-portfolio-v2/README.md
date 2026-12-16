# Sridharan S, Portfolio (creative light theme)

Built with **React + Vite, Tailwind CSS v3, Framer Motion and Lucide React**.
All text comes from `src/data/content.js`, which is taken from the resume.

## Folder structure

```
sridharan-portfolio/
├── index.html              # SEO + Open Graph meta, fonts
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .env.example            # contact form key (copy to .env)
├── scripts/check-files.mjs # runs before every build, reports missing files
├── public/
│   ├── favicon.svg
│   └── resume.pdf          # REPLACE with your real resume
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data/content.js     # ALL your content lives here
    └── components/
        ├── Navbar.jsx  Hero.jsx  About.jsx  Skills.jsx  Experience.jsx
        ├── Projects.jsx  Certifications.jsx  Contact.jsx  Footer.jsx
        └── Section.jsx  Reveal.jsx  Icons.jsx
```

## Run locally (Node.js 18 or newer)

```bash
npm install
cp .env.example .env     # then paste your Web3Forms key into .env
npm run dev              # http://localhost:5173
npm run build            # production build into dist/
npm run preview          # preview the production build
```

Always run `npm run build` once before pushing. If it passes, Vercel will pass.

## Before publishing

1. **Resume:** replace `public/resume.pdf` with your real resume (keep the file name).
2. **Photo:** add `public/profile.jpg`, then set `profileImage: "/profile.jpg"` in `src/data/content.js`.
3. **Project links:** in `src/data/content.js`, replace each `repoUrl: null` with the real repo URL. Until then the GitHub buttons open your GitHub profile.
4. **Contact form:** get a free key at https://web3forms.com and put it in `.env` as `VITE_WEB3FORMS_KEY`. Without a key the form opens your email app.
5. **Check** that the LinkedIn and GitHub URLs in `content.js` are yours.
6. **Colours:** change the palette in `tailwind.config.js` (`cream`, `ink`, `accent`).

## Push to GitHub (do it from the terminal, not by dragging files into the website)

Run these inside the project folder, the one that contains `package.json`.

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/sridharans/portfolio.git
git push -u origin main
```

Create an empty repository named `portfolio` on GitHub first. `.env` is git-ignored, so your key stays private.

## Deploy to Vercel

1. Sign in at https://vercel.com with GitHub.
2. **Add New > Project**, import the repository.
3. Vercel detects Vite (build `npm run build`, output `dist`).
4. Add the environment variable `VITE_WEB3FORMS_KEY`.
5. Click **Deploy**. Every push to `main` redeploys automatically.

If the build stops with "These files are missing", the message lists exactly which files did not reach GitHub.
