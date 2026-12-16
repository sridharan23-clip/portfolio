import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import { experience } from "../data/content.js";

export default function Experience() {
  return (
    <Section id="experience" number="03" label="Experience" title="Internships and hands-on work.">
      <ol className="relative max-w-3xl">
        <span className="absolute bottom-3 left-[11px] top-3 w-0.5 bg-ink" aria-hidden="true" />
        {experience.map((item, i) => (
          <Reveal as="li" key={item.company} delay={i * 0.1} className="relative pb-10 pl-12 last:pb-0">
            <span
              className="absolute left-0 top-6 h-6 w-6 rounded-full border-2 border-ink bg-accent"
              aria-hidden="true"
            />
            <div className="card card-hover p-6 sm:p-8">
              <p className="inline-block rounded-full bg-ink px-3 py-1 text-xs font-semibold text-cream">
                {item.period}
              </p>
              <h3 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">{item.role}</h3>
              <p className="mt-1 font-semibold">
                {item.company} <span className="font-normal text-muted">· {item.location}</span>
              </p>
              <ul className="mt-5 space-y-3 text-muted">
                {item.points.map((p) => (
                  <li key={p} className="flex gap-3 leading-relaxed">
                    <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
