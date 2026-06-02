import { motion } from "motion/react";

export function Identity() {
  return (
    <section className="py-32 bg-[#1A1A1A] text-[#FDFBF7]">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-12"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-['Cormorant_Garamond',serif] font-light mb-6">
                Visual <span className="italic text-[#8B9A8F]">Identity</span>
              </h2>
              <p className="font-['Inter',sans-serif] text-[#A3A3A3] font-light leading-relaxed">
                The typography system marries the elegance of classic serif letterforms with the clean, modern readability of a geometric sans. The logo mark represents the cyclical nature of botanical ingredients.
              </p>
            </div>
            
            <div className="space-y-8">
              <div className="border-b border-[#333] pb-8">
                <h4 className="text-xs uppercase tracking-widest text-[#8B9A8F] font-['Inter',sans-serif] mb-4">Primary Typeface</h4>
                <p className="font-['Cormorant_Garamond',serif] text-5xl">Cormorant Garamond</p>
                <p className="font-['Cormorant_Garamond',serif] text-2xl italic mt-2 text-[#A3A3A3]">Aa Bb Cc Dd Ee Ff Gg Hh</p>
              </div>
              
              <div>
                <h4 className="text-xs uppercase tracking-widest text-[#8B9A8F] font-['Inter',sans-serif] mb-4">Secondary Typeface</h4>
                <p className="font-['Inter',sans-serif] text-3xl font-light">Inter Light</p>
                <p className="font-['Inter',sans-serif] text-xl mt-2 text-[#A3A3A3] font-light">Aa Bb Cc Dd Ee Ff Gg Hh</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col space-y-6"
          >
            <div className="aspect-[4/3] bg-[#222] rounded-xl flex items-center justify-center p-12">
              <h2 className="text-6xl font-['Cormorant_Garamond',serif] font-light tracking-wide text-white">
                AURA
              </h2>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="aspect-square bg-[#FDFBF7] rounded-xl flex items-center justify-center p-8">
                <div className="w-16 h-16 border-[1px] border-[#1A1A1A] rounded-full flex items-center justify-center">
                  <span className="text-[#1A1A1A] font-['Cormorant_Garamond',serif] text-3xl italic">A</span>
                </div>
              </div>
              <div className="aspect-square bg-[#8B9A8F] rounded-xl flex items-center justify-center p-8">
                <p className="text-[#1A1A1A] font-['Inter',sans-serif] text-xs uppercase tracking-[0.3em] text-center">
                  Botanical <br/><span className="italic font-['Cormorant_Garamond',serif] text-lg lowercase">essence</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
