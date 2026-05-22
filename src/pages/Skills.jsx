import { motion } from 'framer-motion';
import CardTilt from '../components/CardTilt';

const SkillCard = ({ name, icon, percentage, category }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="relative"
    >
      <CardTilt>
        <div className="glass p-6 rounded-3xl border border-zinc-200 dark:border-zinc-800 transition-all duration-300 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 group h-full">
          <div className="flex justify-between items-center mb-4">
            <motion.span 
              className="text-4xl"
              whileHover={{ rotate: [0, -10, 10, 0], scale: 1.2 }}
            >
              {icon}
            </motion.span>
            <span className="text-sm font-bold text-blue-600 px-3 py-1 bg-blue-600/10 rounded-full group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
              {category}
            </span>
          </div>
          <h3 className="text-xl font-bold mb-4 group-hover:text-blue-600 transition-colors">{name}</h3>
          <div className="w-full h-2 bg-zinc-100 dark:bg-zinc-900 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: `${percentage}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="h-full bg-blue-600 group-hover:bg-blue-400 transition-colors"
            />
          </div>
          <p className="mt-2 text-right font-bold text-sm text-zinc-600 dark:text-zinc-500 group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors">{percentage}%</p>
        </div>
      </CardTilt>
    </motion.div>
  );
};

const Skills = () => {
  const skills = [
    { name: 'HTML5', icon: '🧡', percentage: 98, category: 'Frontend' },
    { name: 'CSS3', icon: '💙', percentage: 95, category: 'Frontend' },
    { name: 'React.js', icon: '⚛️', percentage: 95, category: 'Frontend' },
    { name: 'JavaScript', icon: '🟨', percentage: 92, category: 'Frontend' },
    { name: 'Node.js', icon: '🟢', percentage: 88, category: 'Backend' },
    { name: 'Express.js', icon: '🚂', percentage: 85, category: 'Backend' },
    { name: 'MongoDB', icon: '🍃', percentage: 80, category: 'Database' },
    { name: 'Git/GitHub', icon: '🐙', percentage: 85, category: 'Tools' },
    { name: 'Tailwind CSS', icon: '🎨', percentage: 90, category: 'Frontend' },
    { name: 'REST API', icon: '🌐', percentage: 90, category: 'Tools' },
  ];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="py-20 lg:py-32"
    >
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold mb-4 tracking-tighter"
          >
            My <span className="text-blue-600">Expertise.</span>
          </motion.h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            I specialize in the MERN stack, crafting applications that are both beautiful and functional.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, i) => (
            <SkillCard key={i} {...skill} />
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Skills;
