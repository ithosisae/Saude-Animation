import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export function Scene2() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 100),
      setTimeout(() => setPhase(2), 600),
      setTimeout(() => setPhase(3), 1200),
      setTimeout(() => setPhase(4), 3800),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 bg-primary flex items-center"
      initial={{ clipPath: 'circle(0% at 50% 50%)' }}
      animate={{ clipPath: 'circle(150% at 50% 50%)' }}
      exit={{ opacity: 0, x: '-100%' }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Pattern background */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />

      <div className="container mx-auto px-12 flex items-center justify-between relative z-10 w-full">
        {/* Left Side: Text */}
        <div className="w-1/2">
          <motion.div
            className="bg-white/20 px-4 py-2 rounded-full inline-block mb-6"
            initial={{ opacity: 0, x: -30 }}
            animate={phase >= 1 ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-white font-bold tracking-wide uppercase text-sm">O Personagem</span>
          </motion.div>

          <motion.h2 
            className="text-5xl md:text-7xl font-display font-bold text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 40 }}
            animate={phase >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            Conheça seu Médico.
          </motion.h2>

          <motion.p
            className="text-2xl text-bg-light/90 font-medium"
            initial={{ opacity: 0 }}
            animate={phase >= 3 ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            Uma relação de confiança para acompanhar você em cada etapa da vida.
          </motion.p>
        </div>

        {/* Right Side: Character / Visual */}
        <div className="w-1/2 flex justify-center items-center relative">
          <motion.div 
            className="relative w-80 h-80 bg-white rounded-full flex items-center justify-center shadow-2xl"
            initial={{ scale: 0, rotate: -90 }}
            animate={phase >= 2 ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -90 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.2 }}
          >
            {/* Stethoscope Icon inside circle */}
            <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3"/>
              <path d="M8 15v1a6 6 0 0 0 6 6v0a6 6 0 0 0 6-6v-4"/>
              <circle cx="20" cy="10" r="2"/>
            </svg>

            {/* Orbiting element */}
            <motion.div 
              className="absolute w-12 h-12 bg-accent rounded-full border-4 border-white right-[-10px] top-10 flex items-center justify-center"
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            >
               <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                 <path d="M12 5v14M5 12h14"/>
               </svg>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
