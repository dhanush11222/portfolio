import { motion } from "framer-motion";
import Section from "./Section";
import { projects } from "../data/portfolio";
import { FiSmartphone } from "react-icons/fi";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Work" title="Featured Projects">
      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((p, i) => (
          <motion.div
            key={p.title}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="glass rounded-2xl p-6 flex flex-col hover:border-purple-400/40 hover:glow transition-all"
          >
            <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-400/20 flex items-center justify-center text-purple-300 text-xl mb-4">
              <FiSmartphone />
            </div>
            <h3 className="font-display text-white font-medium text-lg">{p.title}</h3>
            <p className="text-neutral-400 text-sm mt-2 leading-relaxed flex-1">
              {p.description}
            </p>
            <div className="flex flex-wrap gap-2 mt-5">
              {p.tags.map((t) => (
                <span
                  key={t}
                  className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-neutral-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
