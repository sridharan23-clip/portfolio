// Runs automatically before `npm run build` (and on Vercel).
// Fails early with a clear message if any file is missing or has the wrong letter case.
import { existsSync } from "node:fs";

const required = [
  "index.html",
  "public/resume.pdf",
  "public/favicon.svg",
  "src/main.jsx",
  "src/App.jsx",
  "src/index.css",
  "src/data/content.js",
  "src/components/Navbar.jsx",
  "src/components/Hero.jsx",
  "src/components/About.jsx",
  "src/components/Skills.jsx",
  "src/components/Experience.jsx",
  "src/components/Projects.jsx",
  "src/components/Certifications.jsx",
  "src/components/Contact.jsx",
  "src/components/Footer.jsx",
  "src/components/Section.jsx",
  "src/components/Reveal.jsx",
  "src/components/Icons.jsx",
];

const missing = required.filter((f) => !existsSync(f));

if (missing.length) {
  console.error("\nBuild stopped. These files are missing from the project:\n");
  missing.forEach((f) => console.error("  - " + f));
  console.error(
    "\nCheck that you pushed the whole project (including the src folder) and that file names match exactly. Vercel is case-sensitive.\n"
  );
  process.exit(1);
}
console.log("File check passed.");
