import { motion } from "framer-motion";
import Section from "./Section";
import { projects } from "../data/portfolio";
import { FiSmartphone } from "react-icons/fi";

export default function Projects() {
  return (
    <Section id="projects" eyebrow="Work" title="Featured Projects">
      <motion.div
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="grid md:grid-cols-3 gap-6"
      >
        {projects.map((p) => (
          <motion.div
            key={p.title}
            variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } }}
            whileHover={{ y: -6 }}
            className="glass rounded-2xl p-6 flex flex-col hover:border-lime-400/40 hover:glow transition-all"
          >
            <div className="h-11 w-11 rounded-xl bg-lime-400/10 flex items-center justify-center text-lime-400 text-xl mb-4">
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
      </motion.div>
    </Section>
  );
}
