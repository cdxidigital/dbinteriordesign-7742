import { Reveal } from "../reveal";

const PHASES = [
  { n: "01", title: "Discovery", desc: "Understanding your lifestyle, preferences, and dreams" },
  { n: "02", title: "Concept", desc: "Crafting a cohesive vision that reflects your essence" },
  { n: "03", title: "Refinement", desc: "Perfecting every detail through collaborative iteration" },
  { n: "04", title: "Execution", desc: "Bringing your vision to life with precision and care" },
];

export function Philosophy() {
  return (
    <section className="bg-[var(--parchment)] py-28 md:py-40">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal className="max-w-2xl mb-16 md:mb-24">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[var(--brass)] mb-5">Design Philosophy</p>
          <h2 className="font-serif-display text-[clamp(2rem,4.5vw,3.5rem)] leading-tight">
            The Damien Boyle Signature Process
          </h2>
          <p className="text-[var(--stone)] text-lg mt-6 max-w-xl">
            Four carefully orchestrated phases transform your vision into a living masterpiece.
          </p>
        </Reveal>

        <div className="grid md:grid-cols-4 gap-10 md:gap-8 mb-20">
          {PHASES.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.12}>
              <div className="border-t border-[var(--sand)] pt-6">
                <span className="font-serif-display text-5xl text-[var(--brass)]/40">{p.n}</span>
                <h3 className="font-serif-display text-2xl mt-4 mb-3">{p.title}</h3>
                <p className="text-[var(--stone)] leading-relaxed">{p.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="text-center max-w-3xl mx-auto">
            <p className="font-serif-display italic text-2xl md:text-3xl leading-snug text-[var(--ink)]">
              "Every space has a story waiting to be told. Our role is to listen, interpret, and translate
              that narrative into a living environment that speaks to the soul."
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.25em] text-[var(--brass)]">— Damien Boyle</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
