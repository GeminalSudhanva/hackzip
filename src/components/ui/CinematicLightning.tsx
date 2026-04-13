import React, { useEffect, useRef, useState } from 'react';

export const CinematicLightning: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [flashOpacity, setFlashOpacity] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', resize);
    resize();

    let strikes: any[] = [];
    let nextStrikeTime = performance.now() + 500; // First strike after 0.5s
    let lastTime = performance.now();
    let animationFrameId: number;

    const createStrike = () => {
      // Random starting position at the top
      const startX = Math.random() * width;
      const startY = -50;
      
      const newStrike = {
        segments: generateLightning(startX, startY, width, height),
        life: 1.0, 
        decay: 1000 / (400 + Math.random() * 400), // 0.4s to 0.8s duration
      };
      strikes.push(newStrike);
      
      // Trigger flash
      setFlashOpacity(0.2 + Math.random() * 0.2);
    };

    const generateLightning = (x: number, y: number, w: number, h: number) => {
      const segments: any[] = [];
      let currentX = x;
      let currentY = y;
      const targetY = h + 50;
      
      // Main trunk
      while (currentY < targetY) {
        const nextX = currentX + (Math.random() - 0.5) * 80;
        const nextY = currentY + Math.random() * 50 + 20;
        segments.push({ x1: currentX, y1: currentY, x2: nextX, y2: nextY, branch: false });
        
        // Random branch
        if (Math.random() < 0.15) {
          generateBranch(nextX, nextY, segments);
        }
        
        currentX = nextX;
        currentY = nextY;
      }
      return segments;
    };

    const generateBranch = (x: number, y: number, segments: any[]) => {
      let currentX = x;
      let currentY = y;
      const length = Math.random() * 8 + 3;
      let angle = (Math.random() - 0.5) * Math.PI; // Downward angle
      
      for (let i = 0; i < length; i++) {
        const nextX = currentX + Math.sin(angle) * 40;
        const nextY = currentY + Math.cos(angle) * 40;
        segments.push({ x1: currentX, y1: currentY, x2: nextX, y2: nextY, branch: true });
        currentX = nextX;
        currentY = nextY;
        angle += (Math.random() - 0.5) * 0.5;
      }
    };

    const render = (time: number) => {
      const dt = (time - lastTime) / 1000;
      lastTime = time;

      // Continuous but non-overlapping logic
      if (strikes.length === 0 && time > nextStrikeTime) {
        createStrike();
      }

      ctx.clearRect(0, 0, width, height);

      // Flash decay
      setFlashOpacity(prev => {
        if (prev <= 0) return 0;
        return Math.max(0, prev - dt * 2);
      });

      // Draw strikes
      for (let i = strikes.length - 1; i >= 0; i--) {
        const strike = strikes[i];
        strike.life -= dt * strike.decay;

        if (strike.life <= 0) {
          strikes.splice(i, 1);
          // Schedule next strike immediately or with a tiny delay
          nextStrikeTime = time + Math.random() * 800 + 200; // 0.2s to 1s gap
          continue;
        }

        ctx.save();
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        
        // Glow
        ctx.shadowBlur = 30;
        ctx.shadowColor = `rgba(168, 85, 247, ${strike.life})`; // Purple glow

        strike.segments.forEach((seg: any) => {
          ctx.beginPath();
          ctx.moveTo(seg.x1, seg.y1);
          ctx.lineTo(seg.x2, seg.y2);
          ctx.lineWidth = seg.branch ? 1 : 3;
          ctx.strokeStyle = `rgba(255, 255, 255, ${strike.life})`;
          ctx.stroke();
        });
        
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-80" />
      <div 
        className="absolute inset-0 bg-purple-400 mix-blend-screen"
        style={{ opacity: flashOpacity }}
      />
    </div>
  );
};
