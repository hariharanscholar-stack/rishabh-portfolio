import { useState } from 'react';
import { motion } from 'framer-motion';

function DropletVisualization() {
  const [stage, setStage] = useState(0);
  const stages = [
    { name: 'Fall', desc: 'Initial free fall of the droplet.', y: -20, scaleX: 1, scaleY: 1.1, radius: '50%' },
    { name: 'Impact', desc: 'Contact with the liquid surface.', y: 50, scaleX: 1.2, scaleY: 0.8, radius: '40% 40% 50% 50%' },
    { name: 'Spreading', desc: 'Kinematic phase spreading outward.', y: 60, scaleX: 2, scaleY: 0.3, radius: '30% 30% 50% 50%' },
    { name: 'Max Spread', desc: 'Maximum radial extension.', y: 60, scaleX: 3, scaleY: 0.1, radius: '20% 20% 50% 50%' },
    { name: 'Recoiling', desc: 'Surface tension pulls fluid inward.', y: 55, scaleX: 1.5, scaleY: 1.2, radius: '40% 40% 50% 50%' },
    { name: 'Rebound', desc: 'Central jet formation and rebound.', y: 20, scaleX: 0.5, scaleY: 2, radius: '50%' }
  ];

  return (
    <div className="w-full h-full flex flex-col items-center justify-between">
      <div className="relative w-full h-48 flex items-center justify-center overflow-hidden border-b border-white/5">
        {/* The calm surface line */}
        <div className="absolute top-[60px] left-0 right-0 h-[1px] bg-cyan-500/30" />
        
        {/* Animated Droplet */}
        <motion.div
          animate={{
            y: stages[stage].y,
            scaleX: stages[stage].scaleX,
            scaleY: stages[stage].scaleY,
            borderRadius: stages[stage].radius,
          }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          className="w-12 h-12 bg-cyan-400 absolute"
          style={{ transformOrigin: 'bottom center' }}
        />
      </div>
      
      <div className="p-6 w-full bg-navy-800/50">
        <div className="flex justify-between items-center mb-4">
          {stages.map((s, i) => (
            <button 
              key={i} 
              onMouseEnter={() => setStage(i)}
              onClick={() => setStage(i)}
              className={`w-3 h-3 rounded-full transition-all ${stage === i ? 'bg-cyan-400 scale-125' : 'bg-white/20 hover:bg-white/50'}`}
              aria-label={s.name}
            />
          ))}
        </div>
        <h4 className="text-white font-medium text-lg">{stages[stage].name}</h4>
        <p className="text-white/60 text-sm mt-1 h-10">{stages[stage].desc}</p>
      </div>
    </div>
  );
}

function RheologyVisualization() {
  const [shearRate, setShearRate] = useState(50);
  
  // Calculate apparent viscosity curve based on fluid type and shear rate
  const getFluidCurve = (type: 'newtonian' | 'thinning' | 'thickening') => {
    let path = `M 10 90 Q 50 `;
    if (type === 'newtonian') path += `50 90 10`; // Linear
    if (type === 'thinning') path += `${90 - shearRate*0.5} 90 ${Math.max(10, 90 - shearRate)}`; // Concave
    if (type === 'thickening') path += `${10 + shearRate*0.5} 90 ${Math.min(90, 10 + shearRate)}`; // Convex
    return path;
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-between">
      <div className="relative w-full h-48 flex items-end justify-between px-6 pb-6 pt-10 border-b border-white/5">
        
        {['thinning', 'newtonian', 'thickening'].map((type, i) => (
          <div key={type} className="flex flex-col items-center w-1/3">
            <svg viewBox="0 0 100 100" className="w-16 h-16 mb-2 overflow-visible">
              <polyline points="10,10 10,90 90,90" fill="none" stroke="#fff" strokeOpacity="0.2" strokeWidth="2" />
              <motion.path 
                animate={{ d: getFluidCurve(type as any) }}
                transition={{ type: "tween", ease: "linear", duration: 0.2 }}
                fill="none" 
                stroke={i === 0 ? "#66E3FF" : i === 1 ? "#fff" : "#00B7FF"} 
                strokeWidth="3" 
                strokeLinecap="round"
              />
            </svg>
            <span className="text-[10px] text-white/50 uppercase tracking-widest text-center">
              {type === 'thinning' ? 'Shear Thinning' : type === 'thickening' ? 'Shear Thickening' : 'Newtonian'}
            </span>
          </div>
        ))}

      </div>
      <div className="p-6 w-full bg-navy-800/50">
        <label className="text-white/80 text-sm flex justify-between mb-2">
          <span>Shear Rate Interactive</span>
          <span className="text-cyan-400 font-mono">{shearRate} s⁻¹</span>
        </label>
        <input 
          type="range" 
          min="0" 
          max="100" 
          value={shearRate} 
          onChange={(e) => setShearRate(Number(e.target.value))}
          className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-cyan-400"
        />
        <p className="text-white/60 text-xs mt-4">Observe how non-Newtonian fluids dynamically change viscosity (curve shape) under varying applied shear stress.</p>
      </div>
    </div>
  );
}

function ODEVisualization() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-between">
      <div className="relative w-full h-48 flex items-center justify-center p-6 border-b border-white/5 overflow-hidden">
        <svg viewBox="0 0 200 100" className="w-full h-full">
          <polyline points="20,10 20,90 190,90" fill="none" stroke="#fff" strokeOpacity="0.2" strokeWidth="2" />
          <motion.path 
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: false, margin: "-50px" }}
            transition={{ duration: 3, ease: "easeInOut" }}
            d="M 20 50 C 30 10, 40 10, 50 50 C 58 75, 66 75, 74 50 C 80 35, 86 35, 92 50 C 96 60, 100 60, 104 50 C 108 45, 112 45, 116 50 C 120 53, 124 53, 128 50 L 180 50"
            fill="none" 
            stroke="#66E3FF" 
            strokeWidth="3" 
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="p-6 w-full bg-navy-800/50">
        <h4 className="text-white font-medium text-lg">Dynamical Systems</h4>
        <p className="text-white/60 text-sm mt-1 h-10">Modeling time-evolution of continuous physical systems.</p>
      </div>
    </div>
  );
}

function PDEVisualization() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-between">
      <div className="relative w-full h-48 flex items-center justify-center p-6 border-b border-white/5 overflow-hidden" style={{ perspective: 1000 }}>
        <motion.div 
           animate={{ rotateX: [60, 70, 60], rotateZ: [0, 15, 0] }}
           transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
           className="w-32 h-32 relative"
           style={{ transformStyle: 'preserve-3d' }}
        >
          {Array.from({ length: 8 }).map((_, i) => (
             <motion.div key={`h-${i}`} className="absolute left-0 right-0 h-[2px] bg-cyan-400/50" style={{ top: `${i * 14.2}%` }}
               animate={{ scaleY: [1, 2, 1], z: [0, Math.sin(i)*10, 0] }}
               transition={{ duration: 2, repeat: Infinity, delay: i*0.1 }}
             />
          ))}
          {Array.from({ length: 8 }).map((_, i) => (
             <motion.div key={`v-${i}`} className="absolute top-0 bottom-0 w-[2px] bg-cyan-400/50" style={{ left: `${i * 14.2}%` }}
               animate={{ scaleX: [1, 2, 1], z: [0, Math.cos(i)*10, 0] }}
               transition={{ duration: 2.2, repeat: Infinity, delay: i*0.1 }}
             />
          ))}
        </motion.div>
      </div>
      <div className="p-6 w-full bg-navy-800/50">
        <h4 className="text-white font-medium text-lg">Spatiotemporal Modeling</h4>
        <p className="text-white/60 text-sm mt-1 h-10">Solving multivariable boundary-value physical problems.</p>
      </div>
    </div>
  );
}

export default function Research() {
  return (
    <section id="research" className="relative py-32 px-6 z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-light text-white mb-2 tracking-wide">Research <span className="font-semibold text-cyan-400">Interests</span></h2>
          <div className="w-24 h-1 bg-cyan-500/50 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
          
          {/* Droplet Impact Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card overflow-hidden flex flex-col hover:border-cyan-500/30 transition-colors duration-500"
          >
            <div className="p-8 border-b border-white/10">
              <h3 className="text-2xl text-white font-medium mb-3">Droplet Impact Dynamics</h3>
              <p className="text-white/70 font-light text-sm leading-relaxed">
                Investigating the complex topological changes during droplet impact on solid and liquid surfaces. Analyzing the interplay between inertia, viscosity, and surface tension.
              </p>
            </div>
            <div className="flex-grow bg-navy-900/50">
              <DropletVisualization />
            </div>
          </motion.div>

          {/* Rheology Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card overflow-hidden flex flex-col hover:border-cyan-500/30 transition-colors duration-500"
          >
            <div className="p-8 border-b border-white/10">
              <h3 className="text-2xl text-white font-medium mb-3">Rheology & Complex Fluids</h3>
              <p className="text-white/70 font-light text-sm leading-relaxed">
                Characterizing non-Newtonian behaviors including shear thinning, shear thickening, and viscoelasticity to understand flow anomalies in complex scientific contexts.
              </p>
            </div>
            <div className="flex-grow bg-navy-900/50">
              <RheologyVisualization />
            </div>
          </motion.div>

          {/* ODE Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="glass-card overflow-hidden flex flex-col hover:border-cyan-500/30 transition-colors duration-500"
          >
            <div className="p-8 border-b border-white/10">
              <h3 className="text-2xl text-white font-medium mb-3">Ordinary Differential Equations</h3>
              <p className="text-white/70 font-light text-sm leading-relaxed">
                Developing analytical and numerical solutions for nonlinear dynamical systems to predict the time-evolution of fluid mechanics phenomena.
              </p>
            </div>
            <div className="flex-grow bg-navy-900/50">
              <ODEVisualization />
            </div>
          </motion.div>

          {/* PDE Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="glass-card overflow-hidden flex flex-col hover:border-cyan-500/30 transition-colors duration-500"
          >
            <div className="p-8 border-b border-white/10">
              <h3 className="text-2xl text-white font-medium mb-3">Partial Differential Equations</h3>
              <p className="text-white/70 font-light text-sm leading-relaxed">
                Solving multivariable boundary-value problems governing spatiotemporal dynamics, including Navier-Stokes and heat transport equations.
              </p>
            </div>
            <div className="flex-grow bg-navy-900/50">
              <PDEVisualization />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
