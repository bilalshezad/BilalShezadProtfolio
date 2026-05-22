import React from 'react';
import { Github, Linkedin, Twitter, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-12 border-t border-zinc-200 dark:border-zinc-800">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-2xl font-bold mb-4 tracking-tighter">PORTFOLIO.</h2>
        <p className="text-zinc-500 dark:text-zinc-400 mb-8 max-w-md mx-auto">
          Building digital experiences that combine innovative design with clean code.
        </p>
        
        <div className="flex justify-center space-x-6 mb-8">
          <a href="#" className="hover:text-blue-600 transition-colors"><Github /></a>
          <a href="#" className="hover:text-blue-600 transition-colors"><Linkedin /></a>
          <a href="#" className="hover:text-blue-600 transition-colors"><Twitter /></a>
          <a href="#" className="hover:text-blue-600 transition-colors"><Mail /></a>
        </div>
        
        <p className="text-sm text-zinc-500">
          &copy; {new Date().getFullYear()} All Rights Reserved. Designed with ❤️ by [Your Name]
        </p>
      </div>
    </footer>
  );
};

export default Footer;
