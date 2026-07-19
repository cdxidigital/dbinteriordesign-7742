import { Reveal } from "../reveal";

const TESTIMONIALS = [
  {
    quote:
      "Damien transformed our penthouse into a sanctuary that perfectly balances sophistication with comfort. Every detail reflects our lifestyle and personality.",
    name: "Sarah Mitchell",
    role: "Executive, Perth",
  },
  {
    quote:
      "The attention to detail is extraordinary. Damien understood our vision completely and delivered results that exceeded our highest expectations. Truly exceptional work.",
    name: "James Thompson",
    role: "Entrepreneur, Sydney",
  },
  {
    quote:
      "Working with Damien was a dream. His process is seamless, communication is excellent, and the final result is a home that feels uniquely ours. Highly recommended.",
    name: "Emma Rodriguez",
    role: "Doctor, Melbourne",
  },
];

export function Testimonials() {
  return (
    <section id="stories" className="bg-[var(--parchment)] py-28 md:py-40">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal className="max-w-2xl mb-16">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[var(--brass)] mb-5">Client Stories</p>
          <h2 className="font-serif-display text-[clamp(2rem,4.5vw,3.5rem)] leading-tight">
            Spaces transformed, expectations exceeded
          </h2>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-10 md:gap-8">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.12}>
              <div className="border-t border-[var(--sand)] pt-7 h-full flex flex-col">
                <p className="font-serif-display italic text-xl leading-snug mb-8 flex-1">
                  "{t.quote}"
                </p>
                <div>
                  <p className="text-sm font-medium tracking-wide">{t.name}</p>
                  <p className="text-xs uppercase tracking-[0.15em] text-[var(--brass)] mt-1">{t.role}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
