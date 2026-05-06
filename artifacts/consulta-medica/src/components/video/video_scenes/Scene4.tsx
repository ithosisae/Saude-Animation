import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export function Scene4() {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 200),
      setTimeout(() => setPhase(2), 600),
      setTimeout(() => setPhase(3), 1000),
      setTimeout(() => setPhase(4), 1400),
      setTimeout(() => setPhase(5), 3200),
    ];
    return () => timers.forEach(t => clearTimeout(t));
  }, []);

  const features = [
    { title: "Consultas Regulares", icon: "🩺", color: "bg-primary" },
    { title: "Exames de Rotina", icon: "🔬", color: "bg-success" },
    { title: "Acompanhamento", icon: "📈", color: "bg-accent" }
  ];

  return (
    <motion.div 
      className="absolute inset-0 bg-bg-muted flex flex-col items-center justify-center p-12"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ y: '100%', opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        className="text-center mb-16"
        initial={{ opacity: 0, y: -30 }}
        animate={phase >= 1 ? { opacity: 1, y: 0 } : { opacity: 0, y: -30 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Funcionalidades</span>
        <h2 className="text-5xl md:text-6xl font-display font-bold text-text-primary">
          Cuidado completo para você
        </h2>
      </motion.div>

      <div className="flex gap-8 w-full max-w-6xl">
        {features.map((feature, i) => (
          <motion.div
            key={i}
            className="flex-1 bg-white p-8 rounded-3xl shadow-lg border border-slate-100 flex flex-col items-center text-center"
            initial={{ opacity: 0, y: 50 }}
            animate={phase >= (2 + i) ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            whileHover={{ y: -10 }}
          >
            <div className={`w-24 h-24 ${feature.color} rounded-full flex items-center justify-center text-4xl text-white mb-6 shadow-lg`}>
              {feature.icon}
            </div>
            <h3 className="text-2xl font-bold text-text-primary mb-4">{feature.title}</h3>
            <div className="w-12 h-1 bg-slate-200 rounded-full mx-auto" />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
