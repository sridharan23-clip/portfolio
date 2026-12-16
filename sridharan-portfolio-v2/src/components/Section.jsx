import Reveal from "./Reveal.jsx";

export default function Section({ id, number, label, title, children, className = "" }) {
  return (
    <section id={id} className={`py-24 sm:py-32 ${className}`}>
      <div className="container-x">
        <Reveal className="mb-12 sm:mb-16">
          <p className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink font-display text-sm font-semibold text-cream">
              {number}
            </span>
            <span className="label !text-ink">{label}</span>
          </p>
          <h2 className="mt-6 max-w-4xl text-4xl font-bold leading-[1.02] tracking-tight sm:text-6xl">{title}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
