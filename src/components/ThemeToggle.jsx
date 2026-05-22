import React, { useState, useEffect } from 'react';
import { Sun, Moon } from 'lucide-react';
import { motion } from 'framer-motion';

const ThemeToggle = ({ darkMode, setDarkMode }) => {


  return (
    <motion.button
      whileHover={{ 
        scale: 1.1, 
        rotate: 15,
        boxShadow: "0 0 20px rgba(59, 130, 246, 0.4)" 
      }}
      whileTap={{ scale: 0.9 }}
      onClick={() => setDarkMode(!darkMode)}
      className="fixed bottom-8 right-8 z-50 p-4 rounded-full glass shadow-2xl transition-all duration-300 border border-zinc-200 dark:border-zinc-800 hover:border-blue-500/50"
    >
      {darkMode ? <Sun className="text-yellow-400" /> : <Moon className="text-blue-600" />}
    </motion.button>
  );
};

export default ThemeToggle;
