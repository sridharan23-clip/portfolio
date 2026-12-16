import { GraduationCap } from "lucide-react";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import { education, profile } from "../data/content.js";

export default function About() {
  return (
    <Section id="about" number="01" label="About me" title="A student who likes building things that work.">
      <div className="grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-6">
          <p className="text-lg leading-relaxed text-muted">{profile.summary}</p>

          <div className="mt-10 grid grid-cols-2 gap-4">
            {education.map((e, i) => (
              <div
                key={e.degree}
                className={`card card-hover p-6 ${i === 0 ? "bg-accent" : "bg-card"}`}
              >
                <p className="font-display text-5xl font-bold tracking-tight sm:text-6xl">{e.score}</p>
                <p className="mt-3 text-xs font-semibold uppercase tracking-[0.18em]">{e.scoreLabel}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <div className="md:col-span-6">
          <p className="label mb-4">Education</p>
          <ul className="space-y-4">
            {education.map((e, i) => (
              <Reveal as="li" key={e.degree} delay={i * 0.1} className="card p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="rounded-2xl border-2 border-ink bg-cream p-3">
                    <GraduationCap size={22} />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-muted">{e.period}</p>
                    <h3 className="mt-1 text-xl font-bold leading-snug tracking-tight">{e.degree}</h3>
                    <p className="mt-2 text-muted">{e.school}</p>
                    <p className="mt-4 inline-block rounded-full bg-ink px-3 py-1 text-xs font-semibold text-cream">
                      {e.scoreLabel === "CGPA" ? "CGPA" : "Percentage"}: {e.score}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
