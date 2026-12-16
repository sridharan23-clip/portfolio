import { ArrowUpRight, Users } from "lucide-react";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import { GithubIcon } from "./Icons.jsx";
import { profile, projects } from "../data/content.js";

export default function Projects() {
  return (
    <Section id="projects" number="04" label="Projects" title="Selected projects." className="bg-card">
      <ul className="grid gap-6 lg:grid-cols-2">
        {projects.map((p, i) => {
          const href = p.repoUrl ?? profile.github; // falls back to the GitHub profile until a repo URL is added
          return (
            <Reveal as="li" key={p.title} delay={i * 0.1} className="group">
              <article
                className={`card card-hover flex h-full flex-col p-7 sm:p-9 ${
                  i === 0 ? "bg-accent" : "bg-cream"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-display text-6xl font-bold leading-none">0{i + 1}</span>
                  <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-ink bg-cream px-3 py-1 text-xs font-semibold">
                    <Users size={13} /> {p.type}
                  </span>
                </div>

                <p className="label mt-8 !text-ink/70">{p.tag}</p>
                <h3 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{p.title}</h3>

                <ul className="mt-6 space-y-3 leading-relaxed">
                  {p.points.map((pt) => (
                    <li key={pt} className="flex gap-3">
                      <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-ink" aria-hidden="true" />
                      {pt}
                    </li>
                  ))}
                </ul>

                <ul className="mt-7 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-full border-2 border-ink bg-card px-3 py-1 text-xs font-semibold"
                    >
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-9">
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn bg-ink text-cream hover:-translate-y-0.5"
                    aria-label={`${p.title} on GitHub`}
                  >
                    <GithubIcon size={16} /> GitHub
                    <ArrowUpRight
                      size={16}
                      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                </div>
              </article>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
