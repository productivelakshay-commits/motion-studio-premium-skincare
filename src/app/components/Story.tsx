import { motion } from "motion/react";

export function Story() {
  return (
    <section className="py-32 bg-[#FAFAFA] text-[#1A1A1A]">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="aspect-[4/5] relative rounded-xl overflow-hidden"
          >
            <img
              src="https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsaXN0JTIwd2FybSUyMHdoaXRlJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc4MDM0OTYzNnww&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Brand Architecture"
              className="w-full h-full object-cover"
            />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-['Cormorant_Garamond',serif] font-light">
              Redefining <span className="italic text-[#8B9A8F]">Purity</span>
            </h2>
            <p className="font-['Inter',sans-serif] text-[#5A5A5A] font-light leading-relaxed text-lg">
              The goal was to create a brand system that feels both clinically proven and naturally luxurious. 
              We moved away from the standard clinical white and embraced a warm, organic palette that reflects 
              the earth-derived ingredients.
            </p>
            
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-[#E5E5E5]">
              <div>
                <h4 className="text-xs uppercase tracking-widest text-[#8B9A8F] font-['Inter',sans-serif] mb-2">Role</h4>
                <p className="font-['Cormorant_Garamond',serif] text-xl">Art Direction, UI/UX, Branding</p>
              </div>
              <div>
                <h4 className="text-xs uppercase tracking-widest text-[#8B9A8F] font-['Inter',sans-serif] mb-2">Client</h4>
                <p className="font-['Cormorant_Garamond',serif] text-xl">Aura Botanica Skincare</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
