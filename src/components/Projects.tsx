import { motion } from 'framer-motion';

const projects = [
  {
    title: 'Tawa Making Machine',
    subtitle: 'Mechanism Design for Rural Rajasthan',
    desc: 'Developed a novel mechanical mechanism for an automated tawa (flat griddle) manufacturing machine aimed at empowering rural artisans in Rajasthan. The project focused on designing a cost-effective, easy-to-maintain system that improves production efficiency while preserving traditional craftsmanship.',
    tags: ['Mechanism Design', 'Manufacturing', 'Social Impact'],
    icon: 'gear',
  },
  {
    title: 'Crack Analysis in Thin Films',
    subtitle: 'Scaled Boundary Finite Element Method',
    desc: 'Investigated crack propagation behavior in thin films using the Scaled Boundary Finite Element Method (SBFEM). This approach combines the advantages of both finite element and boundary element methods, enabling accurate stress intensity factor computation at crack tips without requiring singular elements.',
    tags: ['SBFEM', 'Fracture Mechanics', 'Thin Films'],
    icon: 'crack',
  },
];

function GearIcon() {
  return (
    <svg viewBox="0 0 100 100" className="w-14 h-14">
      {/* Outer gear teeth */}
      <motion.path
        d="M50 10 L55 20 L60 12 L62 22 L68 16 L67 26 L74 22 L70 32 L78 30 L72 38 L80 38 L72 44 L80 48 L72 50 L80 54 L72 56 L78 62 L70 60 L74 68 L66 64 L68 72 L60 66 L62 74 L54 68 L55 76 L50 68 L45 76 L46 68 L38 74 L40 66 L32 72 L34 64 L26 68 L30 60 L22 62 L28 56 L20 54 L28 50 L20 48 L28 44 L20 38 L28 38 L22 30 L30 32 L26 22 L34 26 L32 16 L40 22 L38 12 L46 20 L45 10 Z"
        fill="none"
        stroke="rgba(102,227,255,0.3)"
        strokeWidth="1.5"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{ transformOrigin: '50px 50px' }}
      />
      {/* Inner circle */}
      <circle cx="50" cy="50" r="14" fill="none" stroke="#66E3FF" strokeWidth="2" opacity="0.6" />
      {/* Center dot */}
      <motion.circle
        cx="50" cy="50" r="4"
        fill="#66E3FF"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </svg>
  );
}

function CrackIcon() {
  return (
    <svg viewBox="0 0 100 100" className="w-14 h-14">
      {/* Thin film rectangle */}
      <rect x="10" y="20" width="80" height="60" rx="3" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
      {/* Crack path */}
      <motion.path
        d="M10 50 L25 48 L30 55 L38 42 L45 52 L50 50"
        fill="none"
        stroke="#66E3FF"
        strokeWidth="2.5"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: [0, 1, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Stress lines radiating from crack tip */}
      {[0, 30, -30, 60, -60].map((angle, i) => (
        <motion.line
          key={i}
          x1="50" y1="50"
          x2={50 + Math.cos(angle * Math.PI / 180) * 20}
          y2={50 + Math.sin(angle * Math.PI / 180) * 20}
          stroke="#66E3FF"
          strokeWidth="1"
          strokeDasharray="4 3"
          animate={{ opacity: [0, 0.5, 0] }}
          transition={{ duration: 3, delay: i * 0.3, repeat: Infinity }}
        />
      ))}
    </svg>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-32 px-6 z-10">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-light text-white mb-2 tracking-wide">
            Key <span className="font-semibold text-cyan-400">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-cyan-500/50 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass-card p-8 md:p-10 flex flex-col hover:border-cyan-500/30 transition-all duration-500 group hover:-translate-y-1"
            >
              <div className="flex items-start gap-6 mb-6">
                <div className="flex-shrink-0 mt-1">
                  {project.icon === 'gear' ? <GearIcon /> : <CrackIcon />}
                </div>
                <div>
                  <h3 className="text-2xl text-white font-medium mb-1">{project.title}</h3>
                  <h4 className="text-cyan-400/80 font-light text-sm tracking-wider uppercase">
                    {project.subtitle}
                  </h4>
                </div>
              </div>

              <p className="text-white/70 font-light text-sm leading-relaxed mb-6">
                {project.desc}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto">
                {project.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="text-[11px] text-cyan-300/80 border border-cyan-500/20 rounded-full px-3 py-1 uppercase tracking-widest font-light"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
