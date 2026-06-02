import { motion } from "motion/react";

export function UIUX() {
  return (
    <section className="py-32 bg-[#FDFBF7] overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-['Cormorant_Garamond',serif] font-light mb-4 text-[#1A1A1A]">
            Digital <span className="italic text-[#8B9A8F]">Experience</span>
          </h2>
          <p className="font-['Inter',sans-serif] text-[#5A5A5A] font-light max-w-2xl mx-auto">
            Translating the physical luxury into a seamless digital journey. The e-commerce experience focuses on education, texture visibility, and a frictionless checkout flow.
          </p>
        </motion.div>

        <div className="relative w-full aspect-[4/3] md:aspect-[16/9] flex items-center justify-center">
          {/* Abstract background elements */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl bg-[#EAE8E3] rounded-3xl opacity-50 blur-3xl"></div>
          
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative z-10 w-full max-w-sm md:max-w-md shadow-2xl rounded-[2.5rem] overflow-hidden border-8 border-white bg-white"
          >
            <img
              src="https://images.unsplash.com/photo-1629494893504-d41e26a02631?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwcGhvbmUlMjBtb2NrdXAlMjBjbGVhbnxlbnwxfHx8fDE3ODAzNDk2NDV8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Mobile UI Mockup"
              className="w-full h-auto"
            />
          </motion.div>
          
          {/* Floating UI Elements / annotations */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="absolute right-0 md:right-32 top-1/4 bg-white p-4 rounded-xl shadow-lg border border-[#EAE8E3] hidden md:block"
          >
            <p className="font-['Inter',sans-serif] text-xs font-medium text-[#1A1A1A]">Ingredient Focus</p>
            <p className="font-['Inter',sans-serif] text-[10px] text-[#5A5A5A] mt-1 w-32">Clear hierarchy emphasizing active botanicals.</p>
          </motion.div>
          
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="absolute left-0 md:left-32 bottom-1/4 bg-white p-4 rounded-xl shadow-lg border border-[#EAE8E3] hidden md:block"
          >
            <p className="font-['Inter',sans-serif] text-xs font-medium text-[#1A1A1A]">One-Tap Checkout</p>
            <p className="font-['Inter',sans-serif] text-[10px] text-[#5A5A5A] mt-1 w-32">Optimized for high-conversion on mobile.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
