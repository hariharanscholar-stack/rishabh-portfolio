import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HeroScene from './hero/HeroScene';

export default function Hero() {
  const [showContent, setShowContent] = useState(false);

  return (
    <section className="relative h-screen w-full overflow-hidden" id="home" style={{ background: '#04090f' }}>
      {/* Three.js Simulation */}
      <div className="absolute inset-0 z-0">
        <HeroScene
          onImpact={() => {}}
          onReveal={() => setShowContent(true)}
        />
      </div>

      {/* Subtle vignette */}
      <div className="absolute inset-0 pointer-events-none z-10"
        style={{ background: 'radial-gradient(ellipse at 50% 60%, transparent 30%, #04090f 100%)' }} />

      {/* Text Content — fades in after ripples settle */}
      <AnimatePresence>
        {showContent && (
          <motion.div
            initial={{ clipPath: 'circle(0% at 50% 50%)', opacity: 0.8 }}
            animate={{ clipPath: 'circle(150% at 50% 50%)', opacity: 1 }}
            transition={{ duration: 2.5, ease: [0.16, 1, 0.3, 1] }} // fluid ease out
            className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none"
          >
            {/* The text content is already fully opaque, revealed by the clipPath expanding like a ripple */}
            <motion.div
              initial={{ scaleX: 0, opacity: 0.6 }}
              animate={{ scaleX: 1, opacity: 0 }}
              transition={{ duration: 1.5, ease: 'easeOut' }}
              className="absolute w-[600px] h-[1px] bg-white/40"
            />

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 0.7 }}
              transition={{ duration: 1.5, delay: 0.3, ease: 'easeOut' }}
              className="text-xs uppercase text-navy-900 tracking-[0.4em] mb-6 font-semibold"
            >
              Indian Institute of Technology Madras
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
              className="text-5xl md:text-7xl lg:text-8xl font-light text-navy-900 text-center tracking-tight mb-5"
              style={{ fontFamily: "'Inter', sans-serif", letterSpacing: '-0.02em' }}
            >
              Rishabh Kumar
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="w-16 h-px bg-navy-800/60 mb-5"
            />

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 0.85, y: 0 }}
              transition={{ duration: 1.2, delay: 1.1 }}
              className="text-base md:text-lg text-navy-800 font-medium tracking-widest"
            >
              Ph.D. Researcher · Fluid Mechanics · Droplet Impact Dynamics
            </motion.p>

            {/* Scroll indicator */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2.5, duration: 1 }}
              className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
              <span className="text-white/30 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
                className="w-px h-10 bg-gradient-to-b from-cyan-400/50 to-transparent"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
