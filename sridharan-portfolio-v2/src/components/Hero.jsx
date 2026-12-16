import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Download, MapPin, Send } from "lucide-react";
import { profile, skillGroups } from "../data/content.js";

const marqueeItems = Array.from(
  new Set(skillGroups.filter((g) => g.marquee !== false).flatMap((g) => g.items))
);

function RevealLine({ children, delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <span className="block overflow-hidden py-[0.06em]">
      <motion.span
        className="block"
        initial={reduce ? false : { y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}

function ProfileFrame() {
  return (
    <div className="relative mx-auto w-full max-w-sm">
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-3xl border-2 border-ink bg-accent shadow-[8px_8px_0_0_#121212]">
        {profile.profileImage ? (
          <img
            src={profile.profileImage}
            alt={`Portrait of ${profile.name}`}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-end gap-2 pb-12">
            <span className="font-display text-8xl font-bold tracking-tighter text-ink">SS</span>
            <span className="rounded-full border-2 border-ink bg-cream px-3 py-1 text-xs font-semibold">
              Photo placeholder
            </span>
          </div>
        )}
      </div>
      <div className="absolute -right-2 top-6 rotate-6 rounded-full border-2 border-ink bg-cream px-4 py-2 text-xs font-semibold shadow-[3px_3px_0_0_#121212] sm:-right-6">
        <span className="flex items-center gap-1.5">
          <MapPin size={14} /> Salem, Tamil Nadu
        </span>
      </div>
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const fade = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay },
  });

  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-36">
      <div className="container-x grid items-center gap-16 pb-20 md:grid-cols-12 md:pb-28">
        <div className="md:col-span-7">
          <motion.p
            {...fade(0)}
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border-2 border-ink bg-card px-4 py-2 text-xs font-semibold"
          >
            <span className="h-2.5 w-2.5 animate-pulseDot rounded-full bg-emerald-500" />
            Open to internships &amp; campus placements
          </motion.p>

          <h1 className="text-[3rem] font-bold leading-[0.96] tracking-tighter sm:text-7xl lg:text-[6.25rem]">
            <RevealLine>Hi, I'm</RevealLine>
            <RevealLine delay={0.1}>
              <span className="inline-block rounded-2xl bg-accent px-3 sm:px-4">Sridharan S</span>
            </RevealLine>
          </h1>

          <motion.p {...fade(0.45)} className="mt-8 font-display text-lg font-semibold sm:text-xl">
            {profile.role}
          </motion.p>
          <motion.p {...fade(0.55)} className="mt-4 max-w-xl text-base leading-relaxed text-muted">
            {profile.intro}
          </motion.p>

          <motion.div {...fade(0.7)} className="mt-10 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary group">
              View Projects
              <ArrowDownRight
                size={16}
                className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
              />
            </a>
            <a href={profile.resumeFile} download="Sridharan_S_Resume.pdf" className="btn-ghost">
              <Download size={16} /> Download Resume
            </a>
            <a href="#contact" className="btn-ghost">
              <Send size={16} /> Contact Me
            </a>
          </motion.div>
        </div>

        <motion.div
          className="md:col-span-5"
          initial={reduce ? false : { opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3 }}
        >
          <ProfileFrame />
        </motion.div>
      </div>

      <div className="overflow-hidden border-y-2 border-ink bg-ink py-4 text-cream" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-8 whitespace-nowrap font-display text-sm font-semibold uppercase tracking-[0.18em]">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="flex items-center gap-8">
              {item}
              <span className="h-2 w-2 rounded-full bg-accent" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
