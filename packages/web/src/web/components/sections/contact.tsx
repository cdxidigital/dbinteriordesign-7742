import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { Reveal } from "../reveal";
import { api } from "../../lib/api";
import { Loader2, CheckCircle2 } from "lucide-react";

const PROJECT_TYPES = ["Residential Design", "Commercial Fitout", "Interior Styling", "Consultation"];

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", projectType: PROJECT_TYPES[0], message: "" });

  const submit = useMutation({
    mutationFn: async () => {
      const res = await api.contact.$post({ json: form });
      return res.json();
    },
    onSuccess: () => setForm({ name: "", email: "", projectType: PROJECT_TYPES[0], message: "" }),
  });

  return (
    <section id="contact" className="bg-[var(--ink)] py-28 md:py-40">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid md:grid-cols-12 gap-16">
        <div className="md:col-span-5">
          <Reveal>
            <p className="text-[11px] uppercase tracking-[0.3em] text-[var(--brass)] mb-5">Get In Touch</p>
            <h2 className="font-serif-display text-white text-[clamp(2rem,4.5vw,3.5rem)] leading-tight mb-10">
              Let's create together
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="space-y-8 text-white/70">
            <div>
              <p className="text-white text-sm uppercase tracking-[0.15em] mb-1">Perth-based</p>
              <p>Available for national and international projects</p>
            </div>
            <div>
              <p className="text-white text-sm uppercase tracking-[0.15em] mb-1">Email</p>
              <p>enquiries@damienboyle.com.au</p>
              <p className="text-sm text-white/50 mt-1">We'll respond within 24 hours</p>
            </div>
            <div>
              <p className="text-white text-sm uppercase tracking-[0.15em] mb-1">Phone</p>
              <p>0402 733 077</p>
              <p className="text-sm text-white/50 mt-1">Mon–Fri, 9AM–6PM AWST</p>
            </div>
          </Reveal>

          <Reveal delay={0.25} className="mt-10 border border-[var(--brass)]/40 p-6">
            <p className="font-serif-display text-white text-lg mb-2">Book a Discovery Call</p>
            <p className="text-white/60 text-sm mb-4">
              Schedule a complimentary 30-minute consultation with Kylie, our studio assistant, available 24/7.
            </p>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--sand)]">
              Look for "Ask Kylie, Studio Assistant" in the corner →
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="md:col-span-7">
          {submit.isSuccess ? (
            <div className="h-full flex flex-col items-center justify-center text-center border border-[var(--brass)]/30 p-12">
              <CheckCircle2 className="text-[var(--brass)] mb-4" size={40} />
              <p className="font-serif-display text-white text-2xl mb-2">Message received</p>
              <p className="text-white/60">We'll be in touch within 24 hours.</p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                submit.mutate();
              }}
              className="space-y-6"
            >
              <div className="grid sm:grid-cols-2 gap-6">
                <input
                  required
                  placeholder="Your Name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="bg-transparent border-b border-white/25 focus:border-[var(--brass)] outline-none py-3 text-white placeholder:text-white/40 transition-colors"
                />
                <input
                  required
                  type="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  className="bg-transparent border-b border-white/25 focus:border-[var(--brass)] outline-none py-3 text-white placeholder:text-white/40 transition-colors"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-[0.2em] text-white/50 mb-3">
                  Project Type
                </label>
                <div className="flex flex-wrap gap-3">
                  {PROJECT_TYPES.map((t) => (
                    <button
                      type="button"
                      key={t}
                      onClick={() => setForm((f) => ({ ...f, projectType: t }))}
                      className={`text-xs uppercase tracking-[0.1em] px-4 py-2 border transition-colors ${
                        form.projectType === t
                          ? "border-[var(--brass)] bg-[var(--brass)] text-white"
                          : "border-white/25 text-white/60 hover:border-white/50"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <textarea
                required
                rows={5}
                placeholder="Tell us about your project..."
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                className="w-full bg-transparent border-b border-white/25 focus:border-[var(--brass)] outline-none py-3 text-white placeholder:text-white/40 transition-colors resize-none"
              />

              <button
                type="submit"
                disabled={submit.isPending}
                className="inline-flex items-center gap-2 text-[13px] uppercase tracking-[0.15em] font-medium bg-[var(--brass)] hover:bg-[var(--brass-dark)] disabled:opacity-60 text-white px-8 py-4 transition-colors"
              >
                {submit.isPending && <Loader2 size={16} className="animate-spin" />}
                Send Message
              </button>
              {submit.isError && (
                <p className="text-red-300 text-sm">Something went wrong. Please try again.</p>
              )}
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
