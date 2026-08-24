import { useEffect, useRef } from 'react';

// Lightweight 2D Canvas Particle System to replace Three.js for massive performance gains
export default function BackgroundParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    // Respect reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const PARTICLE_COUNT = prefersReducedMotion ? 200 : 800; // Half particles if reduced motion, much less than Three.js 1500 but still looks dense in 2D
    
    interface Particle {
      x: number;
      y: number;
      z: number;
      size: number;
      speed: number;
      opacity: number;
      color: string;
    }

    const particles: Particle[] = [];

    // Initialize particles
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const g = Math.floor(100 + Math.random() * 100);
      const b = Math.floor(200 + Math.random() * 55);
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * 2 + 0.1, // pseudo-depth
        size: Math.random() * 1.5 + 0.5,
        speed: (Math.random() * 0.2 + 0.05) * (prefersReducedMotion ? 0.3 : 1),
        opacity: Math.random() * 0.5 + 0.1,
        color: `rgba(0, ${g}, ${b}, `,
      });
    }

    let animationFrameId: number;
    let time = 0;

    const render = () => {
      // Clear background with dark navy (no alpha for performance)
      ctx.fillStyle = '#081C2D';
      ctx.fillRect(0, 0, width, height);

      time += 0.01;

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = particles[i];
        
        // Fluid motion
        p.y -= p.speed;
        p.x += Math.sin(time + p.y * 0.01) * 0.2; // subtle horizontal wave

        // Reset if out of bounds
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        if (p.x > width + 10) p.x = -10;

        // Depth perspective mapping
        const scale = 1 / p.z;
        const screenX = p.x; // Simplified ortho projection
        const screenY = p.y;
        
        ctx.fillStyle = p.color + (p.opacity * scale) + ')';
        ctx.beginPath();
        ctx.arc(screenX, screenY, p.size * scale, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    // Only run animation if tab is visible
    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrameId);
      } else {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
      // Pre-fill on resize to avoid flash
      ctx.fillStyle = '#081C2D';
      ctx.fillRect(0, 0, width, height);
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('resize', handleResize);

    // Start loop
    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.addEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <canvas ref={canvasRef} className="block w-full h-full" />
      {/* Soft glow overlay matching original styling */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy-900/10 via-transparent to-navy-900 pointer-events-none" />
    </div>
  );
}
