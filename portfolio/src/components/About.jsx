import { motion } from "framer-motion";
import Section from "./Section";
import { profile, education } from "../data/portfolio";
import { FiMapPin } from "react-icons/fi";

export default function About() {
  return (
    <Section id="about" eyebrow="About Me" title="Who I am">
      <div className="grid md:grid-cols-5 gap-10 items-start">
        <motion.p
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="md:col-span-3 text-neutral-300 leading-relaxed text-lg"
        >
          {profile.summary}
          <span className="mt-4 flex items-center gap-2 text-neutral-500 text-sm">
            <FiMapPin /> {profile.location}
          </span>
        </motion.p>

        <motion.div
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="md:col-span-2 space-y-4"
        >
          {education.map((e) => (
            <motion.div
              key={e.degree}
              variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } } }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-5 hover:border-lime-400/40 transition-colors"
            >
              <div className="flex justify-between items-start gap-2">
                <h3 className="text-white font-medium">{e.degree}</h3>
                <span className="text-xs text-lime-400 whitespace-nowrap">{e.period}</span>
              </div>
              <p className="text-sm text-neutral-400 mt-1">{e.school}</p>
              <p className="text-xs text-neutral-500 mt-1">GPA: {e.gpa}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </Section>
  );
}
