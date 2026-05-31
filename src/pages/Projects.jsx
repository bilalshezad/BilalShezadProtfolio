import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import CardTilt from '../components/CardTilt';
import resumeAnalyzer from '../images/project1.png';
import coffeWebsite from '../images/project2.png';
import portfolio from '../images/project3.png';
import image4 from '../images/project4.png';
import project5 from '../images/project5.png';
import project6 from '../images/project6.png';
import project7 from '../images/project7.png';
import project8 from '../images/project8.png';

const projectsData = [
  {
    id: 1,
    title: "Ai resume analyzer and job tracker",
    category: "Full Stack",
    image: resumeAnalyzer,
    description: "A platform where user can add his resume and find the mistakes and get the suggestions to improve it. Also can track the jobs and tells you the match score for each job according to your resume.",
    tags: ["React", "Node", "MongoDB", "Tailwind"],
    live: "https://ai-resume-analyzer-frontend-sable.vercel.app", // i want open it in new page, the links should be in new tab
    github: "https://github.com/bilalshezad/ai-resume-analyzer-backend"
  },
  {
    id : 2,
    title : "Ecomerce website.",
    category : "Full Stack",
    image : project8,
    description : "An ecommerce website for selling clothes.",
    tags : ["React JS" , "Node Js" , "Express JS" , "MongoDB" , "Framer-Motion" ,"Tailwind CSS"],
    live : "https://thrift-store-shopping-website-front.vercel.app",
    github : "https://github.com/bilalshezad/ThriftStore-Shopping-Website-FrontEnd"
  },
  {
    id: 3,
    title: "Coffee Website",
    category: "Frontend",
    image: coffeWebsite,
    description: "A coffee wesbite serving differnt types of coffee beans from all over the world.",
    tags: ["Bootstrap", "JS", "HTML", "CSS" ],
    live: "https://coffeestorew.netlify.app",
    github: "https://github.com/bilalshezad/Coffee-Website-FrontEnd"
  },
  {
    id: 3,
    title: "Real Estate Website",
    category: "Frontend",
    image: image4,
    description: "A website for real estate agents to showcase their properties and for buyers to find their dream home.",
    tags: ["HTML", "CSS", "Javascrpt"],
    live: "https://realestatee2.netlify.app/",
    github: "https://github.com/bilalshezad/Real-Estate-Website-Only-Front-Page"
  },
  {
    id: 4,
    title: "Portfolio",
    category: "Full Stack",
    image: portfolio,
    description: "A personal website to show case my skills and projects.",
    tags: ["Node", "Express", "MongoDB", "React", "Tailwind"],
    live: "https://bilal-shezad-protfolio.vercel.app",
    github: "https://github.com/bilalshezad/BilalShezadProtfolio"
  },
  {
    id: 5,
    title: "Rock Paper Scissors Game",
    category: "Frontend",
    image: project5,
    description: "A classic game of Rock Paper Scissors.",
    tags: ["HTML", "CSS", "Javascrpt"],
    live: "https://rockrgame.netlify.app",
    github: "https://github.com/bilalshezad/Rock-Paper-Sicssor-Game"
  },
    {
    id: 6,
    title: "Tic Tac Toe Game",
    category: "Frontend",
    image: project6,
    description: "A classic game of Tic Tac Toe.",
    tags: ["HTML", "CSS", "Javascrpt"],
    live: "https://tictacgameee.netlify.app/",
    github: "https://github.com/bilalshezad/Tic-Tac-Game"
  },
   {
    id: 7,
    title: "Calculator",
    category: "Frontend",
    image: project7,
    description: "A calculator with all the basic operations.",
    tags: ["HTML", "CSS", "Javascrpt"],
    live: "https://calcuullator.netlify.app/",
    github: "https://github.com/bilalshezad/Calculator"
  }

];

const ProjectCard = ({ project }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="relative"
    >
      <CardTilt>
        <div className="group glass rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-800 transition-all duration-300 hover:border-blue-500/30 relative h-full">
          <div className="relative overflow-hidden h-48 sm:h-56 md:h-64">
            {/* Shine Effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 z-10" />
            
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4 z-20">
              <motion.a whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} href={project.live} target='_' className="p-3 bg-white text-black rounded-full hover:bg-blue-600 hover:text-white transition-colors"><ExternalLink /></motion.a>
              <motion.a whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} href={project.github} target='_' className="p-3 bg-white text-black rounded-full hover:bg-blue-600 hover:text-white transition-colors"><Github /></motion.a>
            </div>
          </div>
          <div className="p-6 md:p-8">
            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">{project.category}</span>
            <h3 className="text-2xl font-bold mt-2 mb-4 group-hover:text-blue-600 transition-colors">{project.title}</h3>
            <p className="text-zinc-600 dark:text-zinc-400 mb-6 line-clamp-2">{project.description}</p>
            <div className="flex flex-wrap gap-2">
              {project.tags.map(tag => (
                <span key={tag} className="text-xs px-3 py-1 bg-zinc-100 dark:bg-zinc-900 rounded-full group-hover:bg-blue-600/10 group-hover:text-blue-600 transition-colors">{tag}</span>
              ))}
            </div>
          </div>
        </div>
      </CardTilt>
    </motion.div>
  );
};

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Frontend', 'Backend', 'Full Stack'];

  const filteredProjects = filter === 'All' 
    ? projectsData 
    : projectsData.filter(p => p.category === filter);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="py-20 lg:py-32"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4 tracking-tighter"
          >
            Recent <span className="text-blue-600">Projects.</span>
          </motion.h2>
          
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {categories.map(cat => (
              <motion.button
                key={cat}
                onClick={() => setFilter(cat)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-2 rounded-full font-bold transition-all ${
                  filter === cat ? 'bg-blue-600 text-white shadow-lg' : 'glass hover:bg-blue-600/10'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-12">
          <AnimatePresence>
            {filteredProjects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Projects;
