import { motion } from "framer-motion";
import { profile } from "../data/portfolio";
import { useTypewriter } from "../hooks/useTypewriter";
import { FiArrowDown, FiDownload, FiMail, FiLinkedin, FiCode } from "react-icons/fi";

const socials = [
  { href: profile.linkedin, icon: FiLinkedin, label: "LinkedIn" },
  { href: `mailto:${profile.email}`, icon: FiMail, label: "Email" },
];

export default function Hero() {
  const typed = useTypewriter(profile.role, 65, 700);
  const initials = profile.name
    .split(" ")
    .map((w) => w[0])
    .join("");

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center px-6 pt-28 pb-16 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.06)_1px,transparent_0)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,#000_40%,transparent_100%)]" />

      <div className="relative max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-16 items-center">
        {/* Left: text */}
        <div className="text-center md:text-left">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-lg text-neutral-300"
          >
            Hello, It's Me
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white mt-2"
          >
            {profile.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-display text-2xl md:text-3xl font-medium text-neutral-200 mt-3"
          >
            And I'm a{" "}
            <span className="gradient-text">
              {typed}
              <span className="inline-block w-[2px] h-[1em] bg-lime-400 ml-1 align-middle animate-pulse" />
            </span>
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 text-neutral-400 max-w-md mx-auto md:mx-0 leading-relaxed"
          >
            {profile.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center justify-center md:justify-start gap-4 mt-8"
          >
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                aria-label={s.label}
                className="h-11 w-11 flex items-center justify-center rounded-full border border-lime-400/40 text-lime-400 hover:bg-lime-400 hover:text-black transition-colors"
              >
                <s.icon size={18} />
              </a>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-8"
          >
            <a
              href="/Resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full bg-lime-400 text-black font-medium px-6 py-3 hover:opacity-90 transition-opacity glow"
            >
              <FiDownload /> Download CV
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-white hover:bg-white/10 transition-colors"
            >
              Get in touch
            </a>
          </motion.div>
        </div>

        {/* Right: hexagon avatar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative flex justify-center"
        >
          <div className="relative w-64 h-72 sm:w-80 sm:h-[22rem]">
            <div
              className="absolute inset-0 bg-lime-400/15"
              style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
            />
            <div
              className="absolute inset-3 glass flex items-center justify-center"
              style={{ clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)" }}
            >
              <span className="font-display text-6xl font-semibold text-lime-400">
                {initials}
              </span>
            </div>
            <div className="absolute -bottom-4 -right-4 h-14 w-14 rounded-2xl bg-lime-400 text-black flex items-center justify-center text-2xl shadow-lg">
              <FiCode />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1 }, y: { repeat: Infinity, duration: 1.8 } }}
        className="absolute left-1/2 -translate-x-1/2 bottom-6 text-neutral-500 text-xl"
      >
        <FiArrowDown />
      </motion.a>
    </section>
  );
}
