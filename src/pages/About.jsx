import React from 'react';
import { motion } from 'framer-motion';
import { Download, GraduationCap, Briefcase } from 'lucide-react';
import cvFile from '../images/cv1.png';

const About = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="py-20 lg:py-32"
    >
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tighter">
              About <span className="text-blue-600">Me.</span>
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-lg mb-6 leading-relaxed">
              I am a passionate Full Stack Developer based in Karachi, Pakistan. My journey in tech started with a curiosity about how things work on the internet, which led me to dive deep into the MERN stack.
            </p>
            <p className="text-zinc-600 dark:text-zinc-400 text-lg mb-8 leading-relaxed">
              Over the years, I've honed my skills in building robust backends with Node.js and Express, while crafting beautiful, responsive frontends with React and Tailwind CSS. I believe in writing clean, efficient code and always staying updated with the latest industry trends.
            </p>
            <a href={cvFile} download="Bilal_Shezad_CV.png">
              <motion.button 
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-full font-bold flex items-center hover:bg-blue-600 dark:hover:bg-blue-600 transition-all shadow-lg hover:shadow-blue-500/25"
              >
                Download CV <Download className="ml-2" size={20} />
              </motion.button>
            </a>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 grid grid-cols-2 gap-4"
          >
            {[
              { label: 'Years Experience', val: '3+', mt: '' },
              { label: 'Projects Done', val: '50+', mt: 'mt-8' },
              { label: 'Happy Clients', val: '20+', mt: 'mt-[-2rem]' }
            ].map((stat, i) => (
              <motion.div 
                key={i}
                whileHover={{ scale: 1.05, y: -5 }}
                className={`p-8 glass rounded-3xl border border-blue-600/20 hover:border-blue-600/50 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/10 ${stat.mt}`}
              >
                <h3 className="text-4xl font-bold text-blue-600 mb-2">{stat.val}</h3>
                <p className="text-sm font-medium text-zinc-600 dark:text-zinc-500 uppercase tracking-widest">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-2xl font-bold flex items-center gap-3">
              <Briefcase className="text-blue-600" /> Work Experience
            </h3>
            <div className="space-y-6">
              {[
                { title: 'Senior Developer', company: 'Tech Solutions', period: '2022 - Present' },
                { title: 'Full Stack Intern', company: 'Digital Dreams', period: '2021 - 2022' }
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ x: 10 }}
                  className="pl-6 border-l-2 border-zinc-200 dark:border-zinc-800 py-2 hover:border-blue-600 transition-all group"
                >
                  <h4 className="font-bold text-lg group-hover:text-blue-600 transition-colors">{item.title}</h4>
                  <p className="text-blue-600 text-sm mb-2">{item.company}</p>
                  <p className="text-zinc-600 dark:text-zinc-500 text-sm">{item.period}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h3 className="text-2xl font-bold flex items-center gap-3">
              <GraduationCap className="text-blue-600" /> Education
            </h3>
            <div className="space-y-6">
              {[
                { title: 'BS Computer Science', company: 'Karachi University', period: '2019 - 2023' },
                { title: 'MERN Stack Mastery', company: 'SMIT Online', period: '2021' }
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ x: 10 }}
                  className="pl-6 border-l-2 border-zinc-200 dark:border-zinc-800 py-2 hover:border-blue-600 transition-all group"
                >
                  <h4 className="font-bold text-lg group-hover:text-blue-600 transition-colors">{item.title}</h4>
                  <p className="text-blue-600 text-sm mb-2">{item.company}</p>
                  <p className="text-zinc-600 dark:text-zinc-500 text-sm">{item.period}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
