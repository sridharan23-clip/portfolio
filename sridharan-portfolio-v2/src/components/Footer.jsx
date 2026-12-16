import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons.jsx";
import { profile } from "../data/content.js";

export default function Footer() {
  const social = [
    { label: "GitHub", href: profile.github, icon: GithubIcon, external: true },
    { label: "LinkedIn", href: profile.linkedin, icon: LinkedinIcon, external: true },
    { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
  ];
  return (
    <footer className="on-dark bg-ink py-14 text-cream">
      <div className="container-x">
        <p className="font-display text-5xl font-bold tracking-tighter sm:text-7xl">
          {profile.name}
          <span className="text-accent">.</span>
        </p>
        <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-cream/20 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-cream/70">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <ul className="flex items-center gap-3">
            {social.map(({ label, href, icon: Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-cream/40 transition-all hover:border-accent hover:bg-accent hover:text-ink"
                >
                  <Icon size={18} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
