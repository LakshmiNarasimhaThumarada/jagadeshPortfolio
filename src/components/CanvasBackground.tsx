import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  z: number;
  px: number;
  py: number;
  size: number;
  color: string;
}

export const CanvasBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle pool
    const particles: Particle[] = [];
    const particleCount = Math.min(60, Math.floor((width * height) / 25000));
    const goldColor = '201, 169, 128'; // RGB for #C5A880 (gold)
    const silverColor = '142, 138, 130'; // RGB for #8E8A82 (silver/sand)

    // Initialize 3D particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: (Math.random() - 0.5) * width * 1.5,
        y: (Math.random() - 0.5) * height * 1.5,
        z: Math.random() * width,
        px: 0,
        py: 0,
        size: Math.random() * 1.5 + 0.5,
        color: Math.random() > 0.4 ? goldColor : silverColor,
      });
    }

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.targetX = (e.clientX - width / 2) * 0.15;
      mouseRef.current.targetY = (e.clientY - height / 2) * 0.15;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    // Loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Lerp mouse coordinates for absolute silk-smooth movement
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      const fov = width * 0.8;
      const cx = width / 2;
      const cy = height / 2;

      // Update & project particles
      particles.forEach((p) => {
        // Move towards camera
        p.z -= 0.6;
        if (p.z <= 0) {
          p.z = width; // Reset depth
          p.x = (Math.random() - 0.5) * width * 1.5;
          p.y = (Math.random() - 0.5) * height * 1.5;
        }

        // Apply mouse displacement in 3D
        const rx = p.x - mouseRef.current.x;
        const ry = p.y - mouseRef.current.y;

        // Projection
        const scale = fov / (fov + p.z);
        p.px = rx * scale + cx;
        p.py = ry * scale + cy;

        // Draw particle
        const alpha = Math.min(1, scale * 1.2) * (1 - p.z / width);
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.size * scale * 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${alpha * 0.4})`;
        ctx.fill();
      });

      // Draw connection lines
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const p1 = particles[i];
          const p2 = particles[j];

          // 2D distance check
          const dx = p1.px - p2.px;
          const dy = p1.py - p2.py;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            // Depth closeness check
            const depthDiff = Math.abs(p1.z - p2.z);
            if (depthDiff < 300) {
              const alpha1 = 1 - p1.z / width;
              const alpha2 = 1 - p2.z / width;
              const baseAlpha = Math.min(alpha1, alpha2);
              const edgeAlpha = (1 - dist / 120) * 0.12 * baseAlpha;

              ctx.beginPath();
              ctx.moveTo(p1.px, p1.py);
              ctx.lineTo(p2.px, p2.py);
              // Line color gradient approximation between gold/silver
              ctx.strokeStyle = `rgba(${p1.color}, ${edgeAlpha})`;
              ctx.stroke();
            }
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-0" />;
};
