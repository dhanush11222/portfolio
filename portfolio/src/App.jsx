import { motion } from "framer-motion";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import SocialRail from "./components/SocialRail";
import Preloader from "./components/Preloader";
import ScrollProgress from "./components/ScrollProgress";
import ParallaxField from "./components/ParallaxField";

function App() {
  return (
    <>
      <Preloader />
      <ScrollProgress />
      <ParallaxField />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="min-h-screen"
      >
        <Nav />
        <SocialRail />
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </motion.div>
    </>
  );
}

export default App;
