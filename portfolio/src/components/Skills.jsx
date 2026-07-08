import { motion } from "framer-motion";
import Section from "./Section";
import { skills, workshops } from "../data/portfolio";

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Toolbox" title="Skills & Learning">
      <div className="grid md:grid-cols-2 gap-6">
        {Object.entries(skills).map(([cat, items], i) => (
          <motion.div
            key={cat}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className="glass rounded-2xl p-6 hover:border-purple-400/40 transition-colors"
          >
            <h3 className="text-white font-medium mb-4">{cat}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((s) => (
                <span
                  key={s}
                  className="text-sm px-3 py-1.5 rounded-full bg-gradient-to-r from-purple-500/10 to-cyan-400/10 border border-purple-400/20 text-neutral-200"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {workshops.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-6 glass rounded-2xl p-6 hover:border-purple-400/40 transition-colors"
        >
          <h3 className="text-white font-medium mb-2">Workshops</h3>
          {workshops.map((w) => (
            <div key={w.title}>
              <p className="text-neutral-200 text-sm">
                {w.title} <span className="text-neutral-500">— {w.org}</span>
              </p>
              <p className="text-neutral-500 text-sm mt-1">{w.detail}</p>
            </div>
          ))}
        </motion.div>
      )}
    </Section>
  );
}
