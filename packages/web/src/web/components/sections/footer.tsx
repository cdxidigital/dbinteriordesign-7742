import { AtSign, Link2 } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-[var(--ink)] border-t border-[var(--brass)]/30 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid md:grid-cols-3 gap-10 mb-16">
          <div>
            <img
              src="/logo-wordmark-white.png"
              alt="Damien Boyle Interior Design"
              className="h-9 w-auto mb-4"
            />
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Crafting bespoke interiors that speak to the soul. Based in Perth, serving clients across
              Australia and internationally.
            </p>
            <div className="flex gap-4 mt-6 text-white/50">
              <AtSign size={18} className="hover:text-[var(--brass)] transition-colors cursor-pointer" />
              <Link2 size={18} className="hover:text-[var(--brass)] transition-colors cursor-pointer" />
            </div>
          </div>
          <div>
            <p className="text-white text-xs uppercase tracking-[0.2em] mb-4">Services</p>
            <ul className="space-y-2 text-white/50 text-sm">
              <li>Interior Design</li>
              <li>Interior Styling</li>
              <li>Colour Consultation</li>
              <li>Commercial Fitouts</li>
            </ul>
          </div>
          <div>
            <p className="text-white text-xs uppercase tracking-[0.2em] mb-4">Contact</p>
            <ul className="space-y-2 text-white/50 text-sm">
              <li>Perth, Australia</li>
              <li>enquiries@damienboyle.com.au</li>
              <li>0402 733 077</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-white/40 text-xs">
          <span>© {new Date().getFullYear()} Damien Boyle Interior Design. All rights reserved.</span>
          <Link
            to="/admin"
            className="uppercase tracking-[0.15em] text-white/30 hover:text-[var(--brass)] transition-colors"
          >
            Studio Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
