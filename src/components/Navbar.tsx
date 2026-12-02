import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const navLinks = [
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Experience", "#experience"],
  ["Leadership", "#leadership"],
  ["Contact", "#contact"],
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#0c0d0f]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="h-[76px] flex items-center justify-between">
          <a
            href="#home"
            onClick={() => setMenuOpen(false)}
            className="text-2xl font-bold tracking-tight"
          >
            AM<span className="text-[#8da9ff]">.</span>
          </a>

          <div className="hidden md:flex items-center gap-8 text-[13px] tracking-wide text-zinc-400">
            {navLinks.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="hover:text-[#8da9ff] transition-colors duration-300"
              >
                {label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#contact"
              className="hidden sm:flex items-center gap-2 border border-white/15 hover:border-[#8da9ff]/60 px-5 py-2.5 text-sm rounded-full transition"
            >
              Let's Talk
              <ArrowUpRight size={15} />
            </a>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
              className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg border border-white/10 text-zinc-300"
            >
              {menuOpen ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden border-t border-white/[0.06] py-4">
            <div className="flex flex-col gap-1">
              {navLinks.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 rounded-lg text-sm text-zinc-300 hover:text-[#8da9ff] hover:bg-white/[0.04] transition"
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}