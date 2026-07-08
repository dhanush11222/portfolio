import { motion, useScroll, useTransform } from "framer-motion";

export default function ParallaxField() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 2000], [0, 300]);
  const y2 = useTransform(scrollY, [0, 2000], [0, -220]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <motion.div
        style={{ y: y1 }}
        className="absolute top-[8%] -left-24 w-80 h-80 rounded-full bg-lime-400/[0.06] blur-3xl"
      />
      <motion.div
        style={{ y: y2 }}
        className="absolute top-[55%] -right-24 w-96 h-96 rounded-full bg-lime-400/[0.05] blur-3xl"
      />
    </div>
  );
}
