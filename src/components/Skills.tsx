import { motion } from 'framer-motion';

function MatlabGraph() {
  return (
    <svg viewBox="0 0 100 100" className="w-16 h-16 mb-4">
      <path d="M 10 90 L 10 10 M 10 90 L 90 90" stroke="rgba(255,255,255,0.2)" strokeWidth="2" fill="none" />
      <motion.path
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", repeatType: "reverse" }}
        d="M 10 90 Q 30 20 50 50 T 90 10"
        stroke="#66E3FF"
        strokeWidth="3"
        fill="none"
      />
    </svg>
  );
}

function AnsysMesh() {
  return (
    <div className="relative w-16 h-16 mb-4 flex items-center justify-center">
      {/* Mesh Grid */}
      <svg viewBox="0 0 100 100" className="absolute inset-0 opacity-20">
        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#fff" strokeWidth="1" />
        </pattern>
        <rect width="100" height="100" fill="url(#grid)" />
      </svg>
      {/* Streamlines */}
      <svg viewBox="0 0 100 100" className="absolute inset-0">
        {[20, 50, 80].map((y, i) => (
          <motion.line
            key={i}
            x1="0" y1={y} x2="100" y2={y}
            stroke="#00B7FF" strokeWidth="2"
            strokeDasharray="20 10"
            animate={{ strokeDashoffset: -100 }}
            transition={{ duration: 2 + i * 0.5, repeat: Infinity, ease: "linear" }}
          />
        ))}
      </svg>
    </div>
  );
}

function SolidworksWireframe() {
  return (
    <motion.div
      animate={{ rotateX: 360, rotateY: 360 }}
      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      className="w-16 h-16 mb-4 relative"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="absolute inset-0 border-2 border-cyan-400 opacity-80" style={{ transform: 'translateZ(10px)' }} />
      <div className="absolute inset-0 border-2 border-cyan-400 opacity-40" style={{ transform: 'translateZ(-10px)' }} />
      <div className="absolute inset-0 border-2 border-cyan-400 opacity-60" style={{ transform: 'rotateY(90deg) translateZ(10px)' }} />
      <div className="absolute inset-0 border-2 border-cyan-400 opacity-30" style={{ transform: 'rotateY(90deg) translateZ(-10px)' }} />
      <div className="absolute inset-0 border-2 border-cyan-400 opacity-50" style={{ transform: 'rotateX(90deg) translateZ(10px)' }} />
      <div className="absolute inset-0 border-2 border-cyan-400 opacity-20" style={{ transform: 'rotateX(90deg) translateZ(-10px)' }} />
    </motion.div>
  );
}

function OfficeDocument() {
  return (
    <div className="relative w-16 h-16 mb-4 flex items-center justify-center">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <rect x="20" y="10" width="60" height="80" rx="4" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="3" />
        {[30, 45, 60, 75].map((y, i) => (
          <motion.line
            key={i}
            x1="30" y1={y} x2={i === 3 ? "50" : "70"} y2={y}
            stroke="#66E3FF" strokeWidth="3" strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, delay: i * 0.2, repeat: Infinity, repeatDelay: 2 }}
          />
        ))}
      </svg>
    </div>
  );
}

function ImageJIcon() {
  return (
    <div className="relative w-16 h-16 mb-4 flex items-center justify-center">
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* Image Frame */}
        <rect x="15" y="15" width="70" height="70" rx="4" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="3" />
        {/* Pixel processing scanline */}
        <motion.line
          x1="15" y1="20" x2="85" y2="20"
          stroke="#00B7FF" strokeWidth="2"
          animate={{ y: [0, 60, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
        {/* Histogram bars inside */}
        {[30, 45, 60].map((x, i) => (
          <motion.rect
            key={i}
            x={x} y="50" width="10" height="30"
            fill="#66E3FF" opacity="0.6"
            animate={{ height: [20, 35 - i * 5, 20], y: [65, 50 + i * 5, 65] }}
            transition={{ duration: 1.5, delay: i * 0.2, repeat: Infinity, repeatType: "reverse" }}
          />
        ))}
      </svg>
    </div>
  );
}

const skills = [
  { name: 'MATLAB', component: MatlabGraph, desc: 'Data Analysis & Mathematical Modeling' },
  { name: 'ANSYS', component: AnsysMesh, desc: 'Computational Fluid Dynamics (CFD)' },
  { name: 'SolidWorks', component: SolidworksWireframe, desc: '3D CAD & Mechanical Design' },
  { name: 'ImageJ', component: ImageJIcon, desc: 'Scientific Image Processing & Analysis' },
  { name: 'Microsoft Office', component: OfficeDocument, desc: 'Technical Writing & Presentation' }
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-32 px-6 z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-light text-white mb-2 tracking-wide">Technical <span className="font-semibold text-cyan-400">Skills</span></h2>
          <div className="w-24 h-1 bg-cyan-500/50 rounded-full mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="glass-card p-8 flex flex-col items-center justify-center text-center group hover:border-cyan-500/30 transition-all duration-300 hover:-translate-y-2"
            >
              <skill.component />
              <h3 className="text-xl text-white font-medium mb-2">{skill.name}</h3>
              <p className="text-white/60 text-sm">{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
