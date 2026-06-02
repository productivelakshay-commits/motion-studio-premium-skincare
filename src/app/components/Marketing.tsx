import { motion } from "motion/react";

export function Marketing() {
  return (
    <section className="py-32 bg-[#1A1A1A]">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:w-1/3"
          >
            <h2 className="text-4xl md:text-5xl font-['Cormorant_Garamond',serif] font-light mb-6 text-[#FDFBF7]">
              Campaign <span className="italic text-[#8B9A8F]">Visuals</span>
            </h2>
            <p className="font-['Inter',sans-serif] text-[#A3A3A3] font-light leading-relaxed mb-8">
              The launch campaign centered around the concept of "unveiling your natural aura." We utilized soft, natural lighting and diverse talent to communicate efficacy and inclusivity.
            </p>
            <button className="text-[#FDFBF7] font-['Inter',sans-serif] text-xs uppercase tracking-widest border-b border-[#FDFBF7] pb-1 hover:text-[#8B9A8F] hover:border-[#8B9A8F] transition-colors">
              View Social Strategy
            </button>
          </motion.div>
          
          <div className="md:w-2/3 grid grid-cols-2 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="aspect-[4/5] rounded-xl overflow-hidden"
            >
              <img
                src="https://images.unsplash.com/photo-1779406970957-71df0abe57f8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0JTIwbmF0dXJhbCUy0xpZ2h0JTIwYmVhdXR5JTIwbW9kZWx8ZW58MXx8fHwxNzgwMzQ5NjM2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Campaign Model"
                className="w-full h-full object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="aspect-[4/5] rounded-xl overflow-hidden mt-12"
            >
              <img
                src="https://images.unsplash.com/photo-1549298222-1c31e8915347?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlZGl0b3JpYWwlMjBmYXNoaW9uJTIwbWFnYXppbmUlMjBsYXlvdXR8ZW58MXx8fHwxNzgwMzQ5NjQ1fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Editorial Campaign"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
