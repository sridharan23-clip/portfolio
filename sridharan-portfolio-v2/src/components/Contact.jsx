import { useState } from "react";
import { ArrowUpRight, CheckCircle2, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import Section from "./Section.jsx";
import Reveal from "./Reveal.jsx";
import { GithubIcon, LinkedinIcon } from "./Icons.jsx";
import { profile } from "../data/content.js";

const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY;

const links = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "Phone", value: profile.phone, href: profile.phoneHref, icon: Phone },
  { label: "LinkedIn", value: "linkedin.com/in/sridharan", href: profile.linkedin, icon: LinkedinIcon, external: true },
  { label: "GitHub", value: "github.com/sridharans", href: profile.github, icon: GithubIcon, external: true },
];

const fieldClass =
  "w-full rounded-xl border-2 border-ink bg-card px-4 py-3 text-sm text-ink placeholder:text-muted/70 transition-shadow focus:shadow-[3px_3px_0_0_#FF5A36]";

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    if (!WEB3FORMS_KEY) {
      // Fallback so the form still works before the key is configured
      const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\nFrom: ${data.get("name")} (${data.get("email")})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      return;
    }

    data.append("access_key", WEB3FORMS_KEY);
    data.append("subject", `Portfolio message from ${data.get("name")}`);
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (json.success) {
        setStatus("success");
        form.reset();
      } else {
        throw new Error(json.message || "Something went wrong.");
      }
    } catch (err) {
      setStatus("error");
      setError(err.message || "Could not send the message. Please email me directly.");
    }
  }

  return (
    <Section id="contact" number="06" label="Contact" title="Let's work together." className="bg-card">
      <div className="grid gap-12 md:grid-cols-12">
        <Reveal className="md:col-span-5">
          <p className="max-w-md text-lg leading-relaxed text-muted">
            I'm looking for software developer internships and campus placement opportunities. Send me a message and
            I'll get back to you.
          </p>
          <ul className="mt-8 space-y-3">
            {links.map(({ label, value, href, icon: Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="card card-hover group flex items-center justify-between gap-4 bg-cream p-4"
                >
                  <span className="flex items-center gap-4">
                    <span className="rounded-xl border-2 border-ink bg-card p-2.5 transition-colors group-hover:bg-accent">
                      <Icon size={18} />
                    </span>
                    <span>
                      <span className="label block !text-[10px]">{label}</span>
                      <span className="mt-0.5 block break-all text-sm font-semibold sm:text-base">{value}</span>
                    </span>
                  </span>
                  <ArrowUpRight
                    size={18}
                    className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-6 flex items-center gap-2 text-sm font-medium text-muted">
            <MapPin size={16} /> {profile.location}
          </p>
        </Reveal>

        <Reveal className="md:col-span-7" delay={0.1}>
          <form onSubmit={handleSubmit} className="card bg-cream p-6 shadow-[8px_8px_0_0_#121212] sm:p-8">
            {/* honeypot field for basic spam protection */}
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="label mb-2 block !text-[10px] !text-ink">
                  Name
                </label>
                <input id="name" name="name" type="text" required placeholder="Your name" className={fieldClass} />
              </div>
              <div>
                <label htmlFor="email" className="label mb-2 block !text-[10px] !text-ink">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  className={fieldClass}
                />
              </div>
            </div>
            <div className="mt-5">
              <label htmlFor="message" className="label mb-2 block !text-[10px] !text-ink">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={6}
                required
                placeholder="Tell me about the opportunity..."
                className={`${fieldClass} resize-none`}
              />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button type="submit" disabled={status === "sending"} className="btn-primary disabled:opacity-60">
                {status === "sending" ? (
                  <>
                    <Loader2 size={16} className="animate-spin" /> Sending...
                  </>
                ) : (
                  <>
                    <Send size={16} /> Send message
                  </>
                )}
              </button>

              <p role="status" aria-live="polite" className="text-sm font-medium">
                {status === "success" && (
                  <span className="flex items-center gap-2 text-emerald-700">
                    <CheckCircle2 size={16} /> Message sent. Thank you!
                  </span>
                )}
                {status === "error" && <span className="text-red-700">{error}</span>}
              </p>
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
