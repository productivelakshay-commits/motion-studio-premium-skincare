import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Story } from "./components/Story";
import { Moodboard } from "./components/Moodboard";
import { Identity } from "./components/Identity";
import { Packaging } from "./components/Packaging";
import { UIUX } from "./components/UIUX";
import { Marketing } from "./components/Marketing";
import { Process } from "./components/Process";
import { Footer } from "./components/Footer";
import { motion, useScroll, useSpring } from "motion/react";

export default function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <main className="bg-[#FDFBF7] min-h-screen font-['Inter',sans-serif] selection:bg-[#8B9A8F] selection:text-white">
      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-[#8B9A8F] origin-left z-[60]"
        style={{ scaleX }}
      />
      
      <Header />
      <Hero />
      <Story />
      <Moodboard />
      <Identity />
      <Packaging />
      <UIUX />
      <Marketing />
      <Process />
      <Footer />
    </main>
  );
}
