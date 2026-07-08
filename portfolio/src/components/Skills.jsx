import { motion } from "framer-motion";
import Section from "./Section";
import { skills, workshops } from "../data/portfolio";

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Toolbox" title="Skills & Learning">
      <motion.div
        variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-80px" }}
        className="grid md:grid-cols-2 gap-6"
      >
        {Object.entries(skills).map(([cat, items]) => (
          <motion.div
            key={cat}
            variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } }}
            whileHover={{ y: -4 }}
            className="glass rounded-2xl p-6 hover:border-lime-400/40 transition-colors"
          >
            <h3 className="text-white font-medium mb-4">{cat}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((s) => (
                <span
                  key={s}
                  className="text-sm px-3 py-1.5 rounded-full bg-lime-400/10 border border-lime-400/20 text-neutral-200"
                >
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {workshops.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mt-6 glass rounded-2xl p-6 hover:border-lime-400/40 transition-colors"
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
