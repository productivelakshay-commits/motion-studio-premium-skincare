import { motion } from "motion/react";

export function Moodboard() {
  return (
    <section className="py-32 bg-[#FDFBF7]">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-['Cormorant_Garamond',serif] font-light mb-4">
            Creative <span className="italic text-[#8B9A8F]">Direction</span>
          </h2>
          <p className="font-['Inter',sans-serif] text-[#5A5A5A] font-light max-w-xl mx-auto">
            A textural exploration of raw materials, muted tones, and organic shapes to establish the visual foundation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 aspect-[16/9] md:aspect-auto h-[400px] rounded-xl overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1532467411038-57680e3dc0f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZXN0aGV0aWMlMjBuYXR1cmFsJTIwc3RvbmVzJTIwYmVpZ2V8ZW58MXx8fHwxNzgwMzQ5NjM2fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Natural Stones Moodboard"
              className="w-full h-full object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="aspect-square md:aspect-auto md:h-[400px] rounded-xl overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1622910076411-b126ff7e469b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxza2luY2FyZSUyMGNyZWFtJTIwamFyJTIwbWluaW1hbHxlbnwxfHx8fDE3ODAzNDk2MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Cream Texture"
              className="w-full h-full object-cover"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="aspect-square md:aspect-auto md:h-[400px] rounded-xl overflow-hidden bg-[#EAE8E3] flex flex-col items-center justify-center p-8 text-center"
          >
            <h3 className="font-['Cormorant_Garamond',serif] text-3xl mb-4 text-[#1A1A1A]">Palette</h3>
            <div className="flex space-x-4">
              <div className="w-12 h-12 rounded-full bg-[#FDFBF7] shadow-sm"></div>
              <div className="w-12 h-12 rounded-full bg-[#EAE8E3] shadow-sm"></div>
              <div className="w-12 h-12 rounded-full bg-[#8B9A8F] shadow-sm"></div>
              <div className="w-12 h-12 rounded-full bg-[#3B3A36] shadow-sm"></div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="md:col-span-2 aspect-[16/9] md:aspect-auto h-[400px] rounded-xl overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1549298222-1c31e8915347?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZGl0b3JpYWwlMjBmYXNoaW9uJTIwbWFnYXppbmUlMjBsYXlvdXR8ZW58MXx8fHwxNzgwMzQ5NjQ1fDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Editorial Inspiration"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
