import { Award } from "lucide-react";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import { certifications } from "../data/content.js";

export default function Certifications() {
  return (
    <Section id="certifications" number="05" label="Certifications" title="Courses and certifications.">
      <ul className="grid gap-5 sm:grid-cols-2">
        {certifications.map((c, i) => (
          <Reveal
            as="li"
            key={c.title}
            delay={(i % 2) * 0.08}
            y={16}
            className="card card-hover group flex items-start gap-5 p-6"
          >
            <span className="rounded-2xl border-2 border-ink bg-cream p-3 transition-all duration-300 group-hover:rotate-6 group-hover:bg-accent">
              <Award size={22} strokeWidth={1.75} />
            </span>
            <div>
              <h3 className="text-lg font-bold leading-snug tracking-tight">{c.title}</h3>
              <p className="mt-1.5 text-sm font-medium text-muted">{c.issuer}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
