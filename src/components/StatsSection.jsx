import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useInView } from 'framer-motion';
import { useRef } from 'react';

const StatCard = ({ number, label, emoji, suffix = "+" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { stiffness: 50, damping: 10 });
  const displayValue = useTransform(springValue, (latest) => Math.floor(latest));

  useEffect(() => {
    if (isInView) {
      motionValue.set(number);
    }
  }, [isInView, motionValue, number]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="p-10 rounded-[2.5rem] glass border border-white/10 dark:bg-zinc-900/40 flex flex-col items-center text-center transition-all duration-500 hover:shadow-2xl hover:shadow-blue-500/20 group relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-32 h-32 bg-blue-600/10 blur-3xl rounded-full group-hover:bg-blue-600/20 transition-colors duration-500" />
      
      <span className="text-4xl mb-8 group-hover:scale-125 transition-transform duration-500 block">{emoji}</span>
      <h3 className="text-6xl md:text-7xl font-black mb-4 tracking-tighter flex items-center justify-center">
        <motion.span className="text-gradient">{displayValue}</motion.span>
        <span className="text-blue-600 ml-1">{suffix}</span>
      </h3>
      <p className="text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-widest text-xs">{label}</p>
    </motion.div>
  );
};

const StatsSection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="w-12 h-[2px] bg-blue-600" />
            <span className="text-blue-600 font-bold uppercase tracking-widest text-sm">At a Glance</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-bold tracking-tighter"
          >
            Numbers That <span className="text-blue-600">Matter.</span>
          </motion.h2>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <StatCard number={7} label="Projects Built" emoji="🚀" />
          <StatCard number={5000} label="Coding Line Experienced" emoji="🤝" />
          <StatCard number={1} label="Years Coding" emoji="💻" />
          <StatCard number={99} label="Passion Level" emoji="🔥" suffix="%" />
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
