import React from 'react';
import { motion } from 'framer-motion';
import { useTypewriter, Cursor } from 'react-simple-typewriter';
import { Github, Linkedin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import profileImg from '../images/my profile 2.jpg'
import MagneticWrapper from '../components/MagneticWrapper';
import StatsSection from '../components/StatsSection';

const Home = () => {
  const [text] = useTypewriter({
    words: ['Full Stack MERN Developer', 'Modern Web Architect', 'UI/UX Enthusiast', 'Problem Solver'],
    loop: true,
    delaySpeed: 2000,
  });

  return (
    <>
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-[90vh] flex items-center"
      >
        <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="text-blue-600 font-bold mb-4 tracking-widest uppercase text-sm"
            >
              Welcome to my world
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold mb-6 tracking-tighter"
            >
              Hi, I'm <span className="text-gradient">Bilal Shezad</span>
            </motion.h1>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-2xl md:text-3xl font-medium mb-8 text-zinc-600 dark:text-zinc-400"
            >
              A <span>{text}</span>
              <Cursor cursorColor="#3b82f6" />
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-zinc-600 dark:text-zinc-400 max-w-lg mb-10 text-lg leading-relaxed"
            >
              I build highly scalable and performant full-stack applications with a focus on modern user experience and clean, maintainable code.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-wrap gap-4"
            >
              <MagneticWrapper strength={0.15}>
                <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
                  <Link to="/projects" className="px-8 py-4 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-full font-bold flex items-center group hover:bg-blue-600 dark:hover:bg-blue-600 transition-all shadow-lg hover:shadow-blue-500/25">
                    View Projects <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
              </MagneticWrapper>
              <MagneticWrapper strength={0.15}>
                <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.95 }}>
                  <Link to="/contact" className="px-8 py-4 border border-zinc-200 dark:border-zinc-800 rounded-full font-bold hover:border-blue-600 flex items-center group  transition-all hover:shadow-lg hover:shadow-blue-500/10">
                    Contact Me
                  </Link>
                </motion.div>
              </MagneticWrapper>
            </motion.div>

          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, type: "spring" }}
            className="order-1 md:order-2 flex justify-center"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              <motion.div
                animate={{ 
                  borderRadius: ["30% 70% 70% 30% / 30% 30% 70% 70%", "60% 40% 30% 70% / 60% 30% 70% 40%", "30% 70% 70% 30% / 30% 30% 70% 70%"] 
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-blue-600/20 blur-2xl"
              />
              <motion.div
                animate={{ transform: ['translateY(0px)', 'translateY(-20px)', 'translateY(0px)'] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                whileHover={{ scale: 1.02, rotate: 1 }}
                className="relative w-full h-full rounded-2xl overflow-hidden glass border-4 border-white/50 dark:border-white/10 shadow-2xl transition-all duration-300 hover:shadow-blue-500/20 hover:border-blue-500/50"
              >
                <img 
                  src={profileImg} 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.section>
      <StatsSection />
    </>
  );
};

export default Home;
