import { motion } from "framer-motion";
import Section from "./Section";
import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Career" title="Experience">
      <motion.div
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="relative border-l border-white/10 ml-3 space-y-12"
      >
        {experience.map((exp) => (
          <motion.div
            key={exp.title + exp.period}
            variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } }}
            className="relative pl-8"
          >
            <span className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-lime-400 shadow-[0_0_12px_2px_rgba(163,230,53,0.6)]" />
            <div className="glass rounded-2xl p-6 hover:border-lime-400/40 transition-colors">
              <div className="flex flex-wrap justify-between items-baseline gap-2">
                <h3 className="text-white font-display font-medium text-lg">{exp.title}</h3>
                <span className="text-xs text-lime-400">{exp.period}</span>
              </div>
              <p className="text-lime-300/80 text-sm mt-1">{exp.company}</p>
              <ul className="mt-4 space-y-2 text-neutral-400 text-sm">
                {exp.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="text-lime-400 mt-1">›</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
