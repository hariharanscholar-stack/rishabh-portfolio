import { motion } from 'framer-motion';

const experiences = [
  {
    role: "Teaching Assistant",
    course: "Design and Manufacturing Lab",
    institution: "IIT Madras & IIIT Kancheepuram",
    desc: "Instructed UG students in design principles and manufacturing laboratory sessions."
  },
  {
    role: "Teaching Assistant",
    course: "Advanced Numerical Methods",
    institution: "IIT Madras & IIIT Kancheepuram",
    desc: "Conducted theory and laboratory sessions for PG students."
  },
  {
    role: "Teaching Assistant",
    course: "Heat Transfer",
    institution: "IIT Madras",
    desc: "Assisted UG students in understanding the fundamentals of heat transfer."
  }
];

export default function Teaching() {
  return (
    <section id="teaching" className="relative py-32 px-6 z-10">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-light text-white mb-2 tracking-wide">Teaching <span className="font-semibold text-cyan-400">Experience</span></h2>
          <div className="w-24 h-1 bg-cyan-500/50 rounded-full mx-auto" />
        </motion.div>

        <div className="relative border-l border-white/10 ml-4 md:ml-8 space-y-12 pb-8">
          {/* Animated timeline line */}
          <motion.div 
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute top-0 bottom-0 left-[-1px] w-[2px] bg-gradient-to-b from-cyan-400 to-transparent origin-top"
          />

          {experiences.map((exp, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="relative pl-8 md:pl-12 group"
            >
              {/* Timeline Node */}
              <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-navy-900 border-2 border-cyan-400 group-hover:bg-cyan-400 transition-colors duration-300 shadow-[0_0_10px_rgba(102,227,255,0)] group-hover:shadow-[0_0_10px_rgba(102,227,255,0.8)]" />
              
              <div className="glass-card p-6 md:p-8 hover:border-cyan-500/30 transition-all duration-300 group-hover:-translate-y-1">
                <h3 className="text-xl md:text-2xl text-white font-medium mb-1">{exp.role}</h3>
                <h4 className="text-white/70 font-light text-lg mb-4">{exp.course} — {exp.institution}</h4>
                <p className="text-white/60 text-sm leading-relaxed">{exp.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
