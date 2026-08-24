import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const sections = [
  { name: 'Home', id: 'home' },
  { name: 'About', id: 'about' },
  { name: 'Research', id: 'research' },
  { name: 'Projects', id: 'projects' },
  { name: 'Publication', id: 'publication' },
  { name: 'Teaching', id: 'teaching' },
  { name: 'Education', id: 'education' },
  { name: 'Skills', id: 'skills' },
  { name: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Simple intersection logic for active section
      const sectionElements = sections.map(s => document.getElementById(s.id));
      const currentScroll = window.scrollY + window.innerHeight / 3;
      
      let current = 'home';
      sectionElements.forEach((el) => {
        if (el && el.offsetTop <= currentScroll) {
          current = el.id;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 2.5 }} // Appears after hero splash
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-nav py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="text-xl font-light text-white tracking-widest hover:text-cyan-400 transition-colors">
          RK
        </a>

        <div className="hidden md:flex space-x-1 lg:space-x-4">
          {sections.map((section) => (
            <a
              key={section.name}
              href={`#${section.id}`}
              className="relative px-3 py-2 text-sm font-medium tracking-wide text-white/80 hover:text-white transition-colors"
            >
              {section.name}
              {activeSection === section.id && (
                <motion.div
                  layoutId="navbar-underline"
                  className="absolute bottom-0 left-0 right-0 h-[2px] bg-cyan-400"
                  initial={false}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </a>
          ))}
        </div>

        {/* Mobile menu could be added here, keeping it minimal for now */}
      </div>
    </motion.nav>
  );
}
