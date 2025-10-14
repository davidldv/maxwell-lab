import { useEffect, useRef } from 'react';

interface SimulationCanvasProps {
  frequency: number;
  amplitude: number;
  showElectric: boolean;
  showMagnetic: boolean;
  waveType: 'plane' | 'point' | 'dipole';
}

export const SimulationCanvas = ({
  frequency,
  amplitude,
  showElectric,
  showMagnetic,
  waveType,
}: SimulationCanvasProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;

    const animate = () => {
      timeRef.current += 0.016; // ~60fps
      
      // Clear canvas with fade effect
      ctx.fillStyle = 'rgba(17, 24, 39, 0.1)';
      ctx.fillRect(0, 0, width, height);

      const t = timeRef.current;
      const k = 2 * Math.PI * frequency / 100; // wave number
      const omega = 2 * Math.PI * frequency; // angular frequency

      if (waveType === 'plane') {
        drawPlaneWave(ctx, width, height, t, k, omega, amplitude);
      } else if (waveType === 'point') {
        drawPointSource(ctx, centerX, centerY, t, omega, amplitude);
      } else if (waveType === 'dipole') {
        drawDipole(ctx, centerX, centerY, t, omega, amplitude);
      }

  animationFrameRef.current = requestAnimationFrame(animate);
    };

    const drawPlaneWave = (
      ctx: CanvasRenderingContext2D,
      w: number,
      h: number,
      t: number,
      k: number,
      omega: number,
      amp: number
    ) => {
      const spacing = 20;
      
      for (let y = 0; y < h; y += spacing) {
        for (let x = 0; x < w; x += 2) {
          const phase = k * x - omega * t;
          
          if (showElectric) {
            const E = amp * Math.sin(phase);
            const alpha = Math.abs(E) / amp;
            ctx.strokeStyle = `rgba(0, 229, 255, ${alpha * 0.8})`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x, y + E * 15);
            ctx.stroke();
          }
          
          if (showMagnetic) {
            const B = amp * Math.sin(phase + Math.PI / 2);
            const alpha = Math.abs(B) / amp;
            ctx.strokeStyle = `rgba(255, 0, 128, ${alpha * 0.8})`;
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(x, y);
            ctx.lineTo(x + B * 15, y);
            ctx.stroke();
          }
        }
      }
    };

    const drawPointSource = (
      ctx: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      t: number,
      omega: number,
      amp: number
    ) => {
      const maxRadius = Math.max(cx, cy);
      
      for (let r = 10; r < maxRadius; r += 15) {
        const phase = -omega * t + r * 0.05;
        const alpha = Math.max(0, 1 - r / maxRadius);
        
        if (showElectric) {
          ctx.strokeStyle = `rgba(0, 229, 255, ${alpha * 0.6})`;
          ctx.lineWidth = amp * Math.abs(Math.sin(phase)) * 3;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.stroke();
        }
        
        if (showMagnetic) {
          ctx.strokeStyle = `rgba(255, 0, 128, ${alpha * 0.6})`;
          ctx.lineWidth = amp * Math.abs(Math.cos(phase)) * 3;
          ctx.beginPath();
          ctx.arc(cx, cy, r + 5, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    };

    const drawDipole = (
      ctx: CanvasRenderingContext2D,
      cx: number,
      cy: number,
      t: number,
      omega: number,
      amp: number
    ) => {
      const separation = 50;
      const p1x = cx - separation;
      const p1y = cy;
      const p2x = cx + separation;
      const p2y = cy;

      // Draw radiation pattern
      for (let angle = 0; angle < Math.PI * 2; angle += 0.1) {
        for (let r = 20; r < 400; r += 20) {
          const x = cx + r * Math.cos(angle);
          const y = cy + r * Math.sin(angle);
          
          const phase = -omega * t + r * 0.03;
          const pattern = Math.sin(angle) * Math.sin(angle); // dipole pattern
          const intensity = amp * pattern * Math.abs(Math.sin(phase));
          const alpha = Math.max(0, (1 - r / 400) * intensity);
          
          if (showElectric && alpha > 0.1) {
            ctx.fillStyle = `rgba(0, 229, 255, ${alpha * 0.3})`;
            ctx.fillRect(x - 1, y - 1, 2, 2);
          }
          
          if (showMagnetic && alpha > 0.1) {
            ctx.fillStyle = `rgba(255, 0, 128, ${alpha * 0.3})`;
            ctx.fillRect(x - 1, y - 1, 2, 2);
          }
        }
      }

      // Draw dipole sources
      ctx.fillStyle = 'rgba(0, 229, 255, 0.8)';
      ctx.shadowBlur = 20;
      ctx.shadowColor = 'rgba(0, 229, 255, 0.8)';
      ctx.beginPath();
      ctx.arc(p1x, p1y, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(p2x, p2y, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;
    };

    animate();

    return () => {
      if (animationFrameRef.current != null) {
        cancelAnimationFrame(animationFrameRef.current);
        animationFrameRef.current = null;
      }
    };
  }, [frequency, amplitude, showElectric, showMagnetic, waveType]);

  return (
    <div className="relative w-full h-full rounded-xl overflow-hidden border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950">
      <canvas
        ref={canvasRef}
        width={1200}
        height={700}
        className="w-full h-full"
      />
      <div className="absolute top-4 left-4 flex gap-4">
        {showElectric && (
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-card/90 backdrop-blur-sm border border-electric/30">
            <div className="w-3 h-3 rounded-full bg-electric shadow-glow-electric" />
            <span className="text-sm font-mono text-foreground">Campo E</span>
          </div>
        )}
        {showMagnetic && (
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-card/90 backdrop-blur-sm border border-magnetic/30">
            <div className="w-3 h-3 rounded-full bg-magnetic shadow-glow-magnetic" />
            <span className="text-sm font-mono text-foreground">Campo B</span>
          </div>
        )}
      </div>
    </div>
  );
};
