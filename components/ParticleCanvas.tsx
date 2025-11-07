import React, { useRef, useEffect } from 'react';

// New striking color palette for particles
const STRIKING_COLORS = [
  'rgba(207, 227, 254, 0.8)', // Baby Blue
  'rgba(236, 234, 235, 0.8)', // Platinum
  'rgba(159, 129, 81, 0.8)',   // French Bistre
];


// Configuration for the particle animation
const PARTICLE_CONFIG = {
  particleCount: 40, // Reduced particle count
  particleSpeed: 0.3, // Slower max speed
  mouseRepelDistance: 100,
  mouseRepelStrength: 0.5,
  damping: 0.98, // A bit stronger to counteract drift
  driftFactor: 0.02, // Constant subtle movement
};

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string; // Each particle will have its own color
}

const ParticleCanvas: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const mousePosition = useRef<{ x: number | null; y: number | null }>({ x: null, y: null });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      particles.current = [];
      for (let i = 0; i < PARTICLE_CONFIG.particleCount; i++) {
        // Select a random color from the palette for each new particle
        const color = STRIKING_COLORS[Math.floor(Math.random() * STRIKING_COLORS.length)];
        particles.current.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * 2 * PARTICLE_CONFIG.particleSpeed * 0.5,
          vy: (Math.random() - 0.5) * 2 * PARTICLE_CONFIG.particleSpeed * 0.5,
          radius: Math.random() * 1.5 + 1, // Smaller particles
          color: color,
        });
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      mousePosition.current = { x: event.clientX, y: event.clientY };
    };

    const handleMouseOut = () => {
        mousePosition.current = { x: null, y: null };
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update and draw particles
      particles.current.forEach(p => {
        // Mouse repulsion
        if (mousePosition.current.x !== null && mousePosition.current.y !== null) {
            const dx = p.x - mousePosition.current.x;
            const dy = p.y - mousePosition.current.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            if (distance < PARTICLE_CONFIG.mouseRepelDistance) {
                const forceDirectionX = dx / distance;
                const forceDirectionY = dy / distance;
                const force = (PARTICLE_CONFIG.mouseRepelDistance - distance) / PARTICLE_CONFIG.mouseRepelDistance;
                p.vx += forceDirectionX * force * PARTICLE_CONFIG.mouseRepelStrength;
                p.vy += forceDirectionY * force * PARTICLE_CONFIG.mouseRepelStrength;
            }
        }
        
        // Add a constant, subtle drift
        p.vx += (Math.random() - 0.5) * PARTICLE_CONFIG.driftFactor;
        p.vy += (Math.random() - 0.5) * PARTICLE_CONFIG.driftFactor;
        
        // Apply damping (friction)
        p.vx *= PARTICLE_CONFIG.damping;
        p.vy *= PARTICLE_CONFIG.damping;
        
        // Cap the speed
        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
        const maxSpeed = PARTICLE_CONFIG.particleSpeed;
        if (speed > maxSpeed) {
            p.vx = (p.vx / speed) * maxSpeed;
            p.vy = (p.vy / speed) * maxSpeed;
        }

        // Movement
        p.x += p.vx;
        p.y += p.vy;

        // Wall collision
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        
        // Draw particle using its own color property
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      });

      // The section for drawing lines between particles has been removed.

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseOut);
    
    resizeCanvas();
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseOut);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute top-0 left-0 w-full h-full z-0" />;
};

export default ParticleCanvas;