import { motion } from 'framer-motion';

const education = [
  {
    degree: "Ph.D. in Mechanical Engineering",
    institution: "Indian Institute of Technology Madras",
    period: "2021 - Present",
    desc: "Specialization in Fluid Mechanics and Droplet Impact Dynamics. Researching the intricate physics of complex fluids under various impact conditions."
  },
  {
    degree: "Master of Technology (M.Tech)",
    institution: "Indian Institute of Information Technology Design and Manufacturing Kancheepuram",
    period: "2019 - 2021",
    desc: "Focus on Thermal and Fluid Sciences, Computational Fluid Dynamics (CFD)."
  },
  {
    degree: "Bachelor of Technology (B.Tech)",
    institution: "GL Bajaj Institute of Technology and Management",
    period: "2015 - 2019",
    desc: "Mechanical Engineering with a strong foundation in mechanics, thermodynamics, and mathematics."
  }
];

export default function Education() {
  return (
    <section id="education" className="relative py-32 px-6 bg-navy-900/50 z-10">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center md:text-right"
        >
          <h2 className="text-3xl md:text-5xl font-light text-white mb-2 tracking-wide">Academic <span className="font-semibold text-cyan-400">Background</span></h2>
          <div className="w-24 h-1 bg-cyan-500/50 rounded-full mx-auto md:mr-0 md:ml-auto" />
        </motion.div>

        <div className="relative border-l md:border-l-0 md:border-r border-white/10 ml-4 md:ml-0 md:mr-8 space-y-12 pb-8">
          {/* Animated timeline line */}
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute top-0 bottom-0 left-[-1px] md:left-auto md:right-[-1px] w-[2px] bg-gradient-to-b from-cyan-400 to-transparent origin-top"
          />

          {education.map((edu, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="relative pl-8 md:pl-0 md:pr-12 group text-left md:text-right"
            >
              {/* Timeline Node */}
              <div className="absolute left-[-5px] md:left-auto md:right-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-navy-900 border-2 border-cyan-400 group-hover:bg-cyan-400 transition-colors duration-300 shadow-[0_0_10px_rgba(102,227,255,0)] group-hover:shadow-[0_0_10px_rgba(102,227,255,0.8)]" />
              
              <div className="glass-card p-6 md:p-8 hover:border-cyan-500/30 transition-all duration-300 group-hover:-translate-y-1 text-left">
                <span className="text-cyan-400 text-sm font-mono tracking-widest uppercase block mb-2">{edu.period}</span>
                <h3 className="text-xl md:text-2xl text-white font-medium mb-1">{edu.degree}</h3>
                <h4 className="text-white/70 font-light text-lg mb-4">{edu.institution}</h4>
                <p className="text-white/60 text-sm leading-relaxed">{edu.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
