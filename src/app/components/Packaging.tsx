import { motion } from "motion/react";

export function Packaging() {
  return (
    <section className="py-32 bg-[#FAFAFA]">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row justify-between items-end mb-16"
        >
          <div className="max-w-xl">
            <h2 className="text-4xl md:text-5xl font-['Cormorant_Garamond',serif] font-light mb-4 text-[#1A1A1A]">
              Packaging <span className="italic text-[#8B9A8F]">Design</span>
            </h2>
            <p className="font-['Inter',sans-serif] text-[#5A5A5A] font-light">
              Tactile, sustainable materials with minimal typography. The frosted glass and textured uncoated paper evoke a sense of calm and premium quality.
            </p>
          </div>
          <p className="font-['Inter',sans-serif] text-xs uppercase tracking-widest text-[#8B9A8F] mt-8 md:mt-0">
            01 / Physical Experience
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative aspect-[3/4] md:aspect-auto md:h-[700px] overflow-hidden rounded-xl bg-[#EAE8E3]"
          >
            <img
              src="https://images.unsplash.com/photo-1633793566189-8e9fe6f817fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBza2luY2FyZSUyMHByYW5kaW5nJTIwcGFja2FnaW5nfGVufDF8fHx8MTc4MDM0OTY0NXww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Skincare Packaging Lineup"
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            />
            <div className="absolute bottom-8 left-8">
              <p className="text-white font-['Inter',sans-serif] text-sm uppercase tracking-widest bg-black/20 backdrop-blur-md px-4 py-2 rounded-full">Core Collection</p>
            </div>
          </motion.div>
          
          <div className="flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="group relative h-[334px] overflow-hidden rounded-xl bg-[#EAE8E3]"
            >
              <img
                src="https://images.unsplash.com/photo-1613803745799-ba6c10aace85?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBza2luY2FyZSUyMHNlcnVtJTIwYm90dGxlJTIwbWluaW1hbHxlbnwxfHx8fDE3ODAzNDk2MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Serum Detail"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="group relative h-[334px] overflow-hidden rounded-xl bg-[#EAE8E3]"
            >
              <img
                src="https://images.unsplash.com/photo-1616750819456-5cdee9b85d22?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMHR1YmUlMjBtaW5pbWFsfGVufDF8fHx8MTc4MDM0OTc2MHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Tube Detail"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
