import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export function Scene3() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 100),
      setTimeout(() => setPhase(2), 500),
      setTimeout(() => setPhase(3), 1000),
      setTimeout(() => setPhase(4), 1500),
      setTimeout(() => setPhase(5), 3800),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  return (
    <motion.div 
      className="absolute inset-0 bg-bg-dark flex items-center justify-center overflow-hidden"
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ scale: 1.2, opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent pointer-events-none" />

      <div className="flex w-full h-full">
        {/* Mockup side */}
        <div className="w-1/2 h-full flex items-center justify-center relative">
          <motion.div 
            className="w-[320px] h-[650px] bg-white rounded-[3rem] p-4 shadow-[0_0_50px_rgba(14,165,233,0.3)] border-8 border-slate-800 relative overflow-hidden"
            initial={{ y: '100%', rotate: 10 }}
            animate={phase >= 1 ? { y: 0, rotate: -5 } : { y: '100%', rotate: 10 }}
            transition={{ type: 'spring', stiffness: 150, damping: 20 }}
          >
            {/* App UI Mockup */}
            <div className="w-full h-full bg-slate-50 rounded-[2rem] overflow-hidden flex flex-col">
              <div className="h-24 bg-primary p-6 text-white flex flex-col justify-end">
                <div className="text-sm opacity-80">Olá, Paciente</div>
                <div className="font-bold text-xl">Agende sua consulta</div>
              </div>
              <div className="flex-1 p-4 flex flex-col gap-4">
                <motion.div className="h-12 bg-white rounded-xl shadow-sm w-full"
                  initial={{ scaleX: 0, transformOrigin: 'left' }}
                  animate={phase >= 3 ? { scaleX: 1 } : { scaleX: 0 }}
                  transition={{ duration: 0.4 }}
                />
                <div className="flex gap-4">
                  <motion.div className="h-24 bg-white rounded-xl shadow-sm flex-1"
                    initial={{ scaleY: 0, transformOrigin: 'top' }}
                    animate={phase >= 4 ? { scaleY: 1 } : { scaleY: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                  />
                  <motion.div className="h-24 bg-white rounded-xl shadow-sm flex-1"
                    initial={{ scaleY: 0, transformOrigin: 'top' }}
                    animate={phase >= 4 ? { scaleY: 1 } : { scaleY: 0 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                  />
                </div>
                <motion.div className="h-32 bg-white rounded-xl shadow-sm w-full mt-auto"
                  initial={{ opacity: 0, y: 20 }}
                  animate={phase >= 4 ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.4, delay: 0.4 }}
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Text side */}
        <div className="w-1/2 h-full flex flex-col justify-center pr-20">
          <motion.h2 
            className="text-5xl md:text-7xl font-display font-bold text-white mb-6"
            initial={{ opacity: 0, x: 50 }}
            animate={phase >= 2 ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            O protótipo da<br/><span className="text-secondary">interface.</span>
          </motion.h2>

          <motion.div
            className="w-20 h-2 bg-accent mb-8"
            initial={{ scaleX: 0, transformOrigin: 'left' }}
            animate={phase >= 2 ? { scaleX: 1 } : { scaleX: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          />

          <motion.p
            className="text-2xl text-slate-300 font-medium"
            initial={{ opacity: 0, filter: 'blur(10px)' }}
            animate={phase >= 3 ? { opacity: 1, filter: 'blur(0px)' } : { opacity: 0, filter: 'blur(10px)' }}
            transition={{ duration: 0.8 }}
          >
            Acesso rápido ao seu histórico, resultados de exames e agendamentos na palma da sua mão.
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
}
