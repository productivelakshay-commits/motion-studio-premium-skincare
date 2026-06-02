import { motion } from "motion/react";

export function Header() {
  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 1, ease: "easeOut", delay: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      <div className="container mx-auto max-w-7xl flex items-center justify-between bg-white/40 backdrop-blur-md border border-white/20 rounded-full px-8 py-3 shadow-[0_4px_30px_rgba(0,0,0,0.05)]">
        <div className="font-['Cormorant_Garamond',serif] text-2xl italic tracking-wider text-[#1A1A1A]">
          Studio.
        </div>
        <nav className="hidden md:flex items-center space-x-8 font-['Inter',sans-serif] text-[10px] uppercase tracking-[0.2em] text-[#1A1A1A]">
          <a href="#" className="hover:text-[#8B9A8F] transition-colors">Work</a>
          <a href="#" className="hover:text-[#8B9A8F] transition-colors">Approach</a>
          <a href="#" className="hover:text-[#8B9A8F] transition-colors">Services</a>
        </nav>
        <button className="font-['Inter',sans-serif] text-[10px] uppercase tracking-[0.2em] text-white bg-[#1A1A1A] px-6 py-2.5 rounded-full hover:bg-[#8B9A8F] transition-colors">
          Contact
        </button>
      </div>
    </motion.header>
  );
}
