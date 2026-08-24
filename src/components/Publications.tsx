import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function HeatExchangerAnimation() {
  const particleCount = 20;
  const particles = Array.from({ length: particleCount }).map((_, i) => ({
    id: i,
    y: 10 + Math.random() * 80,
    delay: Math.random() * -5,
    duration: 3 + Math.random() * 2,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden bg-navy-900 z-0">
      {/* Temperature Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#00B7FF]/20 via-[#1E3A8A]/30 to-[#EF4444]/20" />
      
      {/* Tube Visuals */}
      <div className="absolute inset-y-0 left-0 right-0 flex flex-col justify-between py-8">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="h-[2px] w-full bg-white/10" />
        ))}
      </div>

      {/* Moving Nanoparticles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ x: '-10%' }}
          animate={{ x: '110%' }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear',
          }}
          className="absolute w-2 h-2 rounded-full bg-white/50 blur-[1px]"
          style={{ top: `${p.y}%` }}
        />
      ))}
      
      {/* Overlay darkening */}
      <div className="absolute inset-0 bg-navy-900/60 transition-opacity duration-500 group-hover:bg-navy-900/40" />
    </div>
  );
}

export default function Publications() {
  const [hovered, setHovered] = useState(false);

  return (
    <section id="publication" className="relative py-32 px-6 bg-navy-900/50 z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-light text-white mb-2 tracking-wide">Featured <span className="font-semibold text-cyan-400">Publication</span></h2>
          <div className="w-24 h-1 bg-cyan-500/50 rounded-full" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative w-full h-[400px] md:h-[300px] glass-card overflow-hidden group cursor-pointer"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          {/* Scientific Animation Background */}
          <HeatExchangerAnimation />

          {/* Publication Content */}
          <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end z-10 transition-transform duration-500 translate-y-8 group-hover:translate-y-0">
            
            <AnimatePresence>
              {hovered && (
                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="mb-auto inline-flex items-center space-x-2 bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 px-3 py-1 rounded-full text-xs font-mono tracking-wide w-fit backdrop-blur-md"
                >
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  <span>SIMULATION ACTIVE</span>
                </motion.div>
              )}
            </AnimatePresence>

            <h3 className="text-2xl md:text-3xl text-white font-medium mb-2 drop-shadow-md leading-tight">
              Experimental investigation of nanoparticle-enhanced fluid flows in micro-heat exchangers
            </h3>
            
            <p className="text-white/70 font-light text-sm md:text-base mb-4 drop-shadow-md">
              Rishabh Kumar, et al.
            </p>

            <div className="flex flex-wrap items-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
              <span className="px-3 py-1 bg-white/10 rounded backdrop-blur-md text-white/80 text-sm border border-white/20">
                Journal of Fluid Mechanics
              </span>
              <a href="#" className="px-4 py-1.5 bg-cyan-500 hover:bg-cyan-400 text-navy-900 font-medium text-sm rounded shadow-[0_0_15px_rgba(0,183,255,0.4)] transition-all flex items-center gap-2 group/btn">
                <span>DOI</span>
                <svg className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
