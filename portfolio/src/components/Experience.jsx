import { motion } from "framer-motion";
import Section from "./Section";
import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Career" title="Experience">
      <div className="relative border-l border-white/10 ml-3 space-y-12">
        {experience.map((exp, i) => (
          <motion.div
            key={exp.title + exp.period}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="relative pl-8"
          >
            <span className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-purple-400 shadow-[0_0_12px_2px_rgba(168,85,247,0.6)]" />
            <div className="glass rounded-2xl p-6 hover:border-purple-400/40 transition-colors">
              <div className="flex flex-wrap justify-between items-baseline gap-2">
                <h3 className="text-white font-display font-medium text-lg">{exp.title}</h3>
                <span className="text-xs text-cyan-300">{exp.period}</span>
              </div>
              <p className="text-purple-300/80 text-sm mt-1">{exp.company}</p>
              <ul className="mt-4 space-y-2 text-neutral-400 text-sm">
                {exp.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="text-purple-400 mt-1">›</span>
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
