import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export function Scene1() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 200),
      setTimeout(() => setPhase(2), 800),
      setTimeout(() => setPhase(3), 1600),
      setTimeout(() => setPhase(4), 3200),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 flex flex-col items-center justify-center bg-bg-light"
      initial={{ opacity: 0, scale: 1.1 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
      transition={{ duration: 0.8 }}
    >
      <div className="relative z-10 text-center px-12 max-w-4xl">
        <motion.div
          className="mb-8 flex justify-center"
          initial={{ opacity: 0, y: -30, rotate: -45 }}
          animate={phase >= 1 ? { opacity: 1, y: 0, rotate: 0 } : { opacity: 0, y: -30, rotate: -45 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          {/* Medical Heart Motif */}
          <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" fill="var(--color-accent)"/>
            <path d="M12 7v6" stroke="white" strokeWidth="2"/>
            <path d="M9 10h6" stroke="white" strokeWidth="2"/>
          </svg>
        </motion.div>

        <motion.h1 
          className="text-6xl md:text-8xl font-display font-bold text-text-primary tracking-tight leading-tight"
          style={{ overflow: 'hidden', display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.2em' }}
        >
          {'Sua saúde'.split(' ').map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={phase >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30, delay: i * 0.1 }}
            >
              {word}
            </motion.span>
          ))}
          {' '}
          {'em primeiro lugar'.split(' ').map((word, i) => (
            <motion.span
              key={`w2-${i}`}
              className="text-primary"
              initial={{ opacity: 0, y: 40 }}
              animate={phase >= 2 ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30, delay: 0.3 + (i * 0.1) }}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        <motion.p 
          className="mt-6 text-2xl md:text-3xl text-text-secondary font-medium"
          initial={{ opacity: 0, filter: 'blur(10px)', y: 20 }}
          animate={phase >= 3 ? { opacity: 1, filter: 'blur(0px)', y: 0 } : { opacity: 0, filter: 'blur(10px)', y: 20 }}
          transition={{ duration: 0.6 }}
        >
          A prevenção é o melhor tratamento.
        </motion.p>
      </div>

      {/* Decorative midground circles */}
      {phase >= 1 && (
        <>
          <motion.div 
            className="absolute top-[20%] left-[10%] w-32 h-32 rounded-full border-2 border-primary/20"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 100, delay: 0.2 }}
          />
          <motion.div 
            className="absolute bottom-[20%] right-[15%] w-48 h-48 rounded-full border border-secondary/30"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 80, delay: 0.4 }}
          />
        </>
      )}
    </motion.div>
  );
}
