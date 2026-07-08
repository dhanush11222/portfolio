import { useEffect, useState } from "react";
import { FiLinkedin } from "react-icons/fi";
import { profile } from "../data/portfolio";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "glass py-3" : "py-6"
      }`}
    >
      <nav className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <a href="#top" className="font-display font-semibold text-lg tracking-tight text-white">
          Dhana<span className="text-purple-400">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-8 text-sm text-neutral-300">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="hover:text-white transition-colors">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="h-9 w-9 flex items-center justify-center rounded-full bg-white/5 border border-white/10 text-neutral-300 hover:text-white hover:border-purple-400/50 transition-all"
          >
            <FiLinkedin size={16} />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full bg-white/5 border border-white/10 px-4 py-2 text-sm text-white hover:bg-white/10 hover:border-purple-400/50 transition-all"
          >
            Let's talk
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white text-2xl leading-none"
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {open && (
        <ul className="md:hidden glass mt-4 mx-4 rounded-2xl p-4 flex flex-col gap-4 text-neutral-200">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block py-1">
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 py-1"
            >
              <FiLinkedin /> LinkedIn
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
