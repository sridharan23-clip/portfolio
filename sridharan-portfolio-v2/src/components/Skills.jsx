import { Code2, Cloud, Cpu, Database, Globe, Layers, Server, Users, Wrench } from "lucide-react";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import { skillGroups } from "../data/content.js";

const icons = { Code2, Cloud, Cpu, Database, Globe, Layers, Server, Users, Wrench };

export default function Skills() {
  return (
    <Section id="skills" number="02" label="Skills" title="Tools and technologies I work with." className="bg-card">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map((group, i) => {
          const Icon = icons[group.icon] ?? Code2;
          return (
            <Reveal
              key={group.title}
              delay={(i % 4) * 0.07}
              y={16}
              className="card card-hover group flex flex-col bg-cream p-6"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-ink bg-card transition-all duration-300 group-hover:rotate-6 group-hover:bg-accent">
                <Icon size={22} strokeWidth={1.75} />
              </span>
              <h3 className="mt-6 text-lg font-bold leading-snug tracking-tight">{group.title}</h3>
              {group.note && <p className="mt-1 text-xs text-muted">{group.note}</p>}
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="chip">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
