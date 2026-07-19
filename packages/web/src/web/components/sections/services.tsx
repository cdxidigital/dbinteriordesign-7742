import { Reveal } from "../reveal";

const SERVICES = [
  {
    title: "Complete Interior Design",
    desc: "Full-service design for new builds and renovations, from concept to completion.",
    items: ["Spacial planning & layout optimization", "Fixtures & finishings", "Custom furniture design", "Project management"],
  },
  {
    title: "Interior Styling",
    desc: "Transform existing spaces with carefully curated styling and décor.",
    items: ["Furniture arrangement", "Accessory selection", "Colour coordination", "Styling consultation"],
  },
  {
    title: "Colour & Materials",
    desc: "Expert consultation on colour palettes and material selection.",
    items: ["Custom colour schemes", "Material sourcing", "Texture coordination", "Sample boards"],
  },
  {
    title: "Furniture & Décor Sourcing",
    desc: "Curated selection of furniture and décor from premium suppliers.",
    items: ["Designer furniture selection", "Custom pieces coordination", "Art & décor curation", "Procurement management"],
  },
  {
    title: "Commercial Fitouts",
    desc: "Professional workspace design that enhances productivity and brand image.",
    items: ["Office space planning", "Brand integration", "Ergonomic solutions", "Corporate aesthetics"],
  },
  {
    title: "Consultation Services",
    desc: "Expert advice and guidance for your design projects.",
    items: ["Design consultation", "Space analysis", "Style direction", "Budget planning"],
  },
];

export function Services() {
  return (
    <section id="services" className="bg-[var(--ink)] py-28 md:py-40">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal className="max-w-2xl mb-16">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[var(--brass)] mb-5">Services</p>
          <h2 className="font-serif-display text-white text-[clamp(2rem,4.5vw,3.5rem)] leading-tight">
            Comprehensive design solutions, tailored to you
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-x-16">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={(i % 2) * 0.1}>
              <div className="border-t border-white/15 py-9">
                <h3 className="font-serif-display text-white text-2xl md:text-3xl mb-3">{s.title}</h3>
                <p className="text-white/60 mb-5 max-w-md">{s.desc}</p>
                <ul className="space-y-1.5">
                  {s.items.map((it) => (
                    <li key={it} className="text-white/50 text-sm flex items-start gap-2">
                      <span className="text-[var(--brass)] mt-1">—</span>
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2} className="mt-16 text-center">
          <a
            href="#contact"
            className="inline-block text-[13px] uppercase tracking-[0.15em] font-medium bg-[var(--brass)] hover:bg-[var(--brass-dark)] text-white px-8 py-4 transition-colors"
          >
            Book a Discovery Call
          </a>
        </Reveal>
      </div>
    </section>
  );
}
