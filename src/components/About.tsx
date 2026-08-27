import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

const stats = [
  { label: 'Publications', value: 1, suffix: '' },
  { label: 'Teaching Experience (T.A)', value: 2, suffix: ' yrs' },
  { label: 'Academic Awards', value: 1, suffix: '' },
];

function AnimatedCounter({ value, suffix }: { value: number, suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000; // ms
      const incrementTime = (duration / end);
      
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) clearInterval(timer);
      }, incrementTime);
      
      return () => clearInterval(timer);
    }
  }, [isInView, value]);

  return (
    <span ref={ref} className="text-4xl md:text-5xl font-light text-cyan-400">
      {count}{suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="relative py-32 px-6 bg-navy-900 z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-light text-white mb-2 tracking-wide">About <span className="font-semibold text-cyan-400">Me</span></h2>
          <div className="w-24 h-1 bg-cyan-500/50 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          {/* Portrait Placeholder */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[3/4] w-full max-w-md mx-auto rounded-3xl overflow-hidden glass-card relative group">
              <img src={`${import.meta.env.BASE_URL}profile.jpg`} alt="Rishabh Kumar" className="absolute inset-0 w-full h-full object-cover z-10" />
              {/* Subtle hover ripple */}
              <div className="absolute inset-0 bg-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-20 pointer-events-none" />
            </div>
            
            {/* Decorative background element */}
            <div className="absolute -inset-4 border border-white/5 rounded-3xl -z-10 transform rotate-3" />
          </motion.div>

          {/* Introduction & Stats */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="prose prose-invert prose-lg">
              <p className="text-white/80 font-light leading-relaxed">
                I am a Ph.D. Researcher at the Indian Institute of Technology Madras, specializing in fluid mechanics. My research primarily focuses on understanding the complex physics of droplet impact dynamics and rheology.
              </p>
              <p className="text-white/80 font-light leading-relaxed">
                Through advanced computational mechanics and experimental fluid dynamics, I strive to unravel the fundamental behaviors of complex fluids under extreme conditions, contributing to both fundamental science and industrial applications.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/10">
              {stats.map((stat, index) => (
                <div key={index} className="flex flex-col">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  <span className="text-white/50 text-sm tracking-wider uppercase mt-2">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
