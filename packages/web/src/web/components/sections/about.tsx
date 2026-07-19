import { Reveal } from "../reveal";

export function About() {
  return (
    <section id="about" className="bg-[var(--parchment)] py-28 md:py-40">
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.3em] text-[var(--brass)] mb-5">
            About Damien
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-serif-display text-[clamp(2rem,4.5vw,3.5rem)] leading-tight mb-8">
            A decade of crafting bespoke interiors
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="text-[var(--stone)] text-lg leading-relaxed mb-6 max-w-2xl">
            With over a decade of experience, Damien Boyle brings a unique philosophy to every project:
            <span className="italic text-[var(--ink)]"> "Timeless over trendy. Function infused with feeling."</span>
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="text-[var(--stone)] text-lg leading-relaxed mb-10 max-w-2xl">
            Based in Perth, Damien specialises in creating spaces that tell stories — each room a carefully
            curated narrative of sophistication, comfort, and personal expression. His work has been featured
            in leading design publications and recognized among Australia's top boutique designers.
          </p>
        </Reveal>
        <Reveal delay={0.4}>
          <div className="border-l-2 border-[var(--brass)] pl-6 py-1">
            <p className="font-serif-display italic text-xl md:text-2xl text-[var(--ink)]">
              "No cookie-cutter solutions — only bespoke elegance that reflects your unique story."
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.5}>
          <img
            src="/signature-brass.png"
            alt="Damien Boyle signature"
            className="h-14 md:h-16 w-auto mt-8 ml-1"
          />
        </Reveal>
      </div>
    </section>
  );
}
