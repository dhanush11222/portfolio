import { motion } from "framer-motion";
import { profile } from "../data/portfolio";
import { FiMail, FiPhone, FiMapPin, FiLinkedin } from "react-icons/fi";

export default function Contact() {
  return (
    <section id="contact" className="relative py-24 px-6">
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-purple-600/10 to-transparent" />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mx-auto text-center glass rounded-3xl p-12"
      >
        <span className="text-xs uppercase tracking-[0.2em] text-purple-400 font-medium">
          Get In Touch
        </span>
        <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mt-3">
          Let's build something great
        </h2>
        <p className="text-neutral-400 mt-4 max-w-md mx-auto">
          Open to new opportunities and collaborations. Reach out and let's talk.
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-8">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-500 to-cyan-400 text-black font-medium px-6 py-3 hover:opacity-90 transition-opacity glow"
          >
            <FiMail /> {profile.email}
          </a>
          <a
            href={`tel:+91${profile.phone}`}
            className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-white hover:bg-white/10 transition-colors"
          >
            <FiPhone /> +91 {profile.phone}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-white hover:bg-white/10 transition-colors"
          >
            <FiLinkedin /> LinkedIn
          </a>
        </div>

        <p className="flex items-center justify-center gap-2 text-neutral-500 text-sm mt-8">
          <FiMapPin /> {profile.location}
        </p>
      </motion.div>

      <footer className="text-center text-neutral-600 text-xs mt-16">
        © {new Date().getFullYear()} {profile.name}. Built with React & Tailwind CSS.
      </footer>
    </section>
  );
}
