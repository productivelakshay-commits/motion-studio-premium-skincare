import { motion } from "motion/react";

const steps = [
  { num: "01", title: "Strategy", desc: "Market positioning, audience definition, and brand architecture." },
  { num: "02", title: "Identity", desc: "Logo creation, typography selection, and color system." },
  { num: "03", title: "Packaging", desc: "3D renders, material sourcing, and print-ready files." },
  { num: "04", title: "Digital", desc: "E-commerce UI/UX, prototyping, and design system." },
  { num: "05", title: "Launch", desc: "Social media assets, campaign direction, and guidelines." },
];

export function Process() {
  return (
    <section className="py-32 bg-[#FDFBF7]">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-['Cormorant_Garamond',serif] font-light text-[#1A1A1A]">
            The <span className="italic text-[#8B9A8F]">Process</span>
          </h2>
        </div>

        <div className="relative border-l border-[#EAE8E3] ml-4 md:ml-0 md:border-l-0">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative pl-8 md:pl-0 mb-12 last:mb-0 md:flex md:items-start md:justify-between group"
            >
              {/* Timeline dot for mobile */}
              <div className="absolute left-[-5px] top-1.5 w-2 h-2 rounded-full bg-[#8B9A8F] md:hidden"></div>
              
              <div className="md:w-1/3 md:text-right md:pr-12">
                <span className="font-['Cormorant_Garamond',serif] text-5xl text-[#EAE8E3] group-hover:text-[#8B9A8F] transition-colors duration-500">
                  {step.num}
                </span>
              </div>
              
              <div className="hidden md:flex flex-col items-center absolute left-1/2 -translate-x-1/2 h-full top-0">
                <div className="w-px h-full bg-[#EAE8E3] absolute top-0"></div>
                <div className="w-3 h-3 rounded-full bg-[#FDFBF7] border border-[#8B9A8F] z-10 mt-4 group-hover:bg-[#8B9A8F] transition-colors duration-500"></div>
              </div>

              <div className="md:w-1/2 md:pl-12 pt-2 md:pt-4">
                <h3 className="font-['Inter',sans-serif] text-lg font-medium text-[#1A1A1A] mb-2 uppercase tracking-wide">
                  {step.title}
                </h3>
                <p className="font-['Inter',sans-serif] text-[#5A5A5A] font-light text-sm leading-relaxed max-w-sm">
                  {step.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
