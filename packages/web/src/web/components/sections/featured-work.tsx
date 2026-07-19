import { useQuery } from "@tanstack/react-query";
import { Reveal } from "../reveal";
import { api } from "../../lib/api";

const SPANS = ["md:col-span-7", "md:col-span-5", "md:col-span-12"];

export function FeaturedWork() {
  const { data, isLoading } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => (await api.projects.$get()).json(),
  });

  const items = data?.projects ?? [];

  return (
    <section id="work" className="bg-[var(--ink)] py-28 md:py-40">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal className="max-w-2xl mb-16">
          <p className="text-[11px] uppercase tracking-[0.3em] text-[var(--brass)] mb-5">Featured Works</p>
          <h2 className="font-serif-display text-white text-[clamp(2rem,4.5vw,3.5rem)] leading-tight">
            A curated selection of our most celebrated transformations
          </h2>
        </Reveal>

        {isLoading ? (
          <div className="grid md:grid-cols-12 gap-6">
            {SPANS.map((span, i) => (
              <div key={i} className={`${span} aspect-[4/3] bg-white/5 animate-pulse`} />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-12 gap-6">
            {items.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.12} className={SPANS[i % SPANS.length]}>
                <div className="group relative overflow-hidden aspect-[4/3] cursor-pointer">
                  <img
                    src={p.imageUrl}
                    alt={p.title}
                    className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-7 md:p-9">
                    <p className="text-white/70 text-xs uppercase tracking-[0.25em] mb-2">
                      {p.subtitle}
                    </p>
                    <h3 className="font-serif-display text-white text-2xl md:text-3xl">{p.title}</h3>
                    <span className="inline-block mt-4 text-[11px] uppercase tracking-[0.2em] text-[var(--sand)] border-b border-[var(--sand)]/0 group-hover:border-[var(--sand)] transition-all">
                      View Case Study
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
