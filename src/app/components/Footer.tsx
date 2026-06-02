import { motion } from "motion/react";

export function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-[#FDFBF7]">
      {/* Testimonial Section */}
      <section className="py-32 border-b border-[#333]">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-[#8B9A8F] text-4xl mb-6">"</div>
            <p className="font-['Cormorant_Garamond',serif] text-3xl md:text-5xl font-light leading-snug mb-8">
              Working with this studio elevated our brand from a concept to a luxury experience. The attention to detail in both physical packaging and digital presence is unmatched.
            </p>
            <p className="font-['Inter',sans-serif] text-xs uppercase tracking-widest text-[#8B9A8F]">
              — Sarah Jenkins, Founder of Aura Botanica
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Footer */}
      <section className="py-20">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-20">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="mb-12 md:mb-0"
            >
              <h2 className="text-5xl md:text-7xl font-['Cormorant_Garamond',serif] font-light mb-6">
                Let's create <br />
                <span className="italic text-[#8B9A8F]">together.</span>
              </h2>
              <a href="mailto:hello@studio.com" className="inline-block border-b border-[#FDFBF7] pb-1 font-['Inter',sans-serif] text-sm uppercase tracking-widest hover:text-[#8B9A8F] hover:border-[#8B9A8F] transition-colors">
                hello@studio.com
              </a>
            </motion.div>

            <div className="flex space-x-12 font-['Inter',sans-serif] text-xs uppercase tracking-widest">
              <div className="flex flex-col space-y-4">
                <a href="#" className="hover:text-[#8B9A8F] transition-colors">Work</a>
                <a href="#" className="hover:text-[#8B9A8F] transition-colors">Studio</a>
                <a href="#" className="hover:text-[#8B9A8F] transition-colors">Contact</a>
              </div>
              <div className="flex flex-col space-y-4">
                <a href="#" className="hover:text-[#8B9A8F] transition-colors">Instagram</a>
                <a href="#" className="hover:text-[#8B9A8F] transition-colors">Behance</a>
                <a href="#" className="hover:text-[#8B9A8F] transition-colors">LinkedIn</a>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[#333] font-['Inter',sans-serif] text-[10px] text-[#A3A3A3] uppercase tracking-widest">
            <p>© {new Date().getFullYear()} Studio Design. All rights reserved.</p>
            <p className="mt-4 md:mt-0">Independent Creative Direction</p>
          </div>
        </div>
      </section>
    </footer>
  );
}
