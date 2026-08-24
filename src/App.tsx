import { lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import BackgroundParticles from './components/BackgroundParticles';

// Critical components loaded immediately
// BackgroundParticles will be a tiny 2D canvas, Navbar is static HTML
// Hero is loaded lazily but prioritized.
const Hero = lazy(() => import('./components/Hero'));

// Below-fold sections lazy loaded
const About = lazy(() => import('./components/About'));
const Research = lazy(() => import('./components/Research'));
const Projects = lazy(() => import('./components/Projects'));
const Publications = lazy(() => import('./components/Publications'));
const Teaching = lazy(() => import('./components/Teaching'));
const Education = lazy(() => import('./components/Education'));
const Skills = lazy(() => import('./components/Skills'));
const Contact = lazy(() => import('./components/Contact'));

function Fallback() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin opacity-50" />
    </div>
  );
}

function SectionFallback({ height = '50vh' }) {
  return <div style={{ height }} className="flex items-center justify-center opacity-10"><div className="w-6 h-6 border border-cyan-500 border-t-transparent rounded-full animate-spin" /></div>;
}

function App() {
  return (
    <div className="relative min-h-screen bg-navy-900 overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-50">
      <BackgroundParticles />
      <Navbar />
      
      <main className="relative z-10 flex flex-col">
        <Suspense fallback={<Fallback />}>
          <Hero />
        </Suspense>
        
        <Suspense fallback={<SectionFallback />}>
          <About />
        </Suspense>
        
        <Suspense fallback={<SectionFallback />}>
          <Research />
        </Suspense>
        
        <Suspense fallback={<SectionFallback />}>
          <Projects />
        </Suspense>
        
        <Suspense fallback={<SectionFallback />}>
          <Publications />
        </Suspense>
        
        <Suspense fallback={<SectionFallback />}>
          <Teaching />
        </Suspense>
        
        <Suspense fallback={<SectionFallback />}>
          <Education />
        </Suspense>
        
        <Suspense fallback={<SectionFallback />}>
          <Skills />
        </Suspense>
        
        <Suspense fallback={<SectionFallback />}>
          <Contact />
        </Suspense>
      </main>
    </div>
  );
}

export default App;
