import { motion } from "motion/react";

export function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-[#FDFBF7]">
      {/* Background image/texture with overlay */}
      <motion.div
        initial={{ scale: 1.1, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.15 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1603513492128-ba7bc9b3e143?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0JTIwc2lsayUyMGJlaWdlJTIwdGV4dHVyZXxlbnwxfHx8fDE3ODAzNDk2MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Silk Texture"
          className="w-full h-full object-cover"
        />
      </motion.div>

      <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="flex flex-col space-y-6"
        >
          <div className="flex items-center space-x-3">
            <span className="h-[1px] w-12 bg-[#8B9A8F]"></span>
            <span className="text-[#8B9A8F] tracking-[0.2em] text-sm uppercase font-['Inter',sans-serif]">Case Study</span>
          </div>
          <h1 className="text-6xl md:text-8xl text-[#1A1A1A] leading-[1.1] font-['Cormorant_Garamond',serif] font-light">
            Aura <br />
            <span className="italic text-[#8B9A8F]">Botanica</span>
          </h1>
          <p className="text-[#5A5A5A] text-lg max-w-md font-['Inter',sans-serif] font-light leading-relaxed">
            A comprehensive brand identity and digital experience for a luxury skincare line rooted in natural efficacy.
          </p>
          <div className="pt-4">
            <button className="group relative px-8 py-4 bg-transparent overflow-hidden rounded-full border border-[#1A1A1A] transition-all hover:border-transparent">
              <span className="absolute inset-0 bg-[#1A1A1A] w-full h-full transform scale-x-0 origin-left transition-transform duration-500 group-hover:scale-x-100"></span>
              <span className="relative z-10 text-[#1A1A1A] group-hover:text-white transition-colors duration-500 font-['Inter',sans-serif] uppercase text-xs tracking-widest">Explore Project</span>
            </button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
          className="relative h-[60vh] w-full rounded-2xl overflow-hidden shadow-2xl shadow-black/5"
        >
          <img
            src="https://images.unsplash.com/photo-1613803745799-ba6c10aace85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBza2luY2FyZSUyMHNlcnVtJTIwYm90dGxlJTIwbWluaW1hbHxlbnwxfHx8fDE3ODAzNDk2MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Aura Botanica Serum"
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
