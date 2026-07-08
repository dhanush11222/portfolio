import { motion } from "framer-motion";

export default function Section({ id, eyebrow, title, children, className = "" }) {
  return (
    <section id={id} className={`relative py-24 px-6 ${className}`}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-14 text-center"
        >
          {eyebrow && (
            <span className="text-xs uppercase tracking-[0.2em] text-lime-400 font-medium">
              {eyebrow}
            </span>
          )}
          <h2 className="font-display text-3xl md:text-4xl font-semibold text-white mt-3">
            {title}
          </h2>
        </motion.div>
        {children}
      </div>
    </section>
  );
}
