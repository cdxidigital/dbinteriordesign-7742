import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const LINKS = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[var(--parchment)]/95 backdrop-blur-sm border-b border-[var(--sand)]/60 py-4"
          : "bg-transparent py-7"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
        <a href="#top" className="block">
          <img
            src={scrolled ? "/logo-wordmark-ink.png" : "/logo-wordmark-white.png"}
            alt="Damien Boyle Interior Design"
            className="h-9 md:h-10 w-auto transition-opacity"
          />
        </a>

        <nav className="hidden md:flex items-center gap-9">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-[13px] uppercase tracking-[0.15em] font-medium transition-colors hover:text-[var(--brass)] ${
                scrolled ? "text-[var(--ink)]" : "text-white/90"
              }`}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-[13px] uppercase tracking-[0.15em] font-medium bg-[var(--brass)] hover:bg-[var(--brass-dark)] text-white px-5 py-2.5 transition-colors"
          >
            Start Your Project
          </a>
        </nav>

        <button
          className={`md:hidden ${scrolled ? "text-[var(--ink)]" : "text-white"}`}
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-[var(--parchment)] border-t border-[var(--sand)] px-6 py-6 flex flex-col gap-5">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="text-sm uppercase tracking-[0.15em] text-[var(--ink)]"
            >
              {l.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="text-sm uppercase tracking-[0.15em] bg-[var(--brass)] text-white px-5 py-3 text-center"
          >
            Start Your Project
          </a>
        </div>
      )}
    </header>
  );
}
