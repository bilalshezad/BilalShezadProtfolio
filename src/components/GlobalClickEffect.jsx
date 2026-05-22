import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const GlobalClickEffect = () => {
  const [ripples, setRipples] = useState([]);

  useEffect(() => {
    const handleClick = (e) => {
      // Create new ripple data
      const newRipple = {
        id: Date.now(),
        x: e.clientX,
        y: e.clientY,
      };

      // Add to list, keeping only the last 10 for performance
      setRipples((prev) => [...prev.slice(-9), newRipple]);
      
      // Automatic cleanup after animation
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
      }, 1000);
    };

    window.addEventListener('mousedown', handleClick);
    return () => window.removeEventListener('mousedown', handleClick);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[9999] overflow-hidden">
      <AnimatePresence>
        {ripples.map((ripple) => (
          <React.Fragment key={ripple.id}>
            {/* Primary Ripple */}
            <motion.div
              initial={{ 
                scale: 0, 
                opacity: 0.6,
                x: ripple.x - 20,
                y: ripple.y - 20 
              }}
              animate={{ 
                scale: 6, 
                opacity: 0,
                transition: { duration: 0.8, ease: "easeOut" }
              }}
              className="absolute w-10 h-10 rounded-full bg-blue-500/20 blur-sm border border-blue-400/30"
            />
            {/* Secondary Inner Ripple */}
            <motion.div
              initial={{ 
                scale: 0, 
                opacity: 0.4,
                x: ripple.x - 10,
                y: ripple.y - 10 
              }}
              animate={{ 
                scale: 4, 
                opacity: 0,
                transition: { duration: 0.6, ease: "easeOut", delay: 0.05 }
              }}
              className="absolute w-5 h-5 rounded-full bg-blue-400/10 blur-md"
            />
            {/* Particle Burst (Minimal) */}
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={`${ripple.id}-p-${i}`}
                initial={{ 
                  x: ripple.x, 
                  y: ripple.y,
                  scale: 1,
                  opacity: 1 
                }}
                animate={{ 
                  x: ripple.x + (Math.random() - 0.5) * 100,
                  y: ripple.y + (Math.random() - 0.5) * 100,
                  scale: 0,
                  opacity: 0,
                  transition: { duration: 0.5, ease: "easeOut" }
                }}
                className="absolute w-1 h-1 bg-blue-500/40 rounded-full"
              />
            ))}
          </React.Fragment>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default GlobalClickEffect;
