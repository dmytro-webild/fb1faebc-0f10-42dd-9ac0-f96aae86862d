import { useEffect, useRef } from "react";

interface CyberpunkBackgroundProps {
  className?: string;
  aestheticRef?: string;
}

export default function CyberpunkBackground({ className = "", aestheticRef = "84" }: CyberpunkBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let isVisible = true;
    let time = 0;

    // Particles setup
    const particleCount = 45;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      speed: 0.0003 + Math.random() * 0.0008,
      size: 1 + Math.random() * 2.5,
      opacity: 0.2 + Math.random() * 0.7,
      color: Math.random() > 0.5 ? "#00f3ff" : "#ff007f",
    }));

    const handleResize = () => {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(canvas);
    handleResize();

    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(canvas);

    const isReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const render = () => {
      if (!isVisible) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const w = canvas.width;
      const h = canvas.height;
      if (w === 0 || h === 0) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      ctx.clearRect(0, 0, w, h);

      if (!isReducedMotion) {
        time += 0.016;
      }

      // 1. Ambient Dark Cyberpunk Background Gradient
      const bgGradient = ctx.createLinearGradient(0, 0, 0, h);
      bgGradient.addColorStop(0, "rgba(5, 7, 18, 0.95)");
      bgGradient.addColorStop(0.5, "rgba(13, 10, 32, 0.88)");
      bgGradient.addColorStop(1, "rgba(4, 3, 12, 0.96)");
      ctx.fillStyle = bgGradient;
      ctx.fillRect(0, 0, w, h);

      // 2. Horizon Neon Glow
      const horizonY = h * 0.55;
      const horizonGlow = ctx.createRadialGradient(w * 0.5, horizonY, 10, w * 0.5, horizonY, Math.max(w, h) * 0.5);
      const pulseOpacity = 0.25 + Math.sin(time * 1.5) * 0.08;
      horizonGlow.addColorStop(0, `rgba(0, 243, 255, ${pulseOpacity})`);
      horizonGlow.addColorStop(0.35, `rgba(255, 0, 127, ${pulseOpacity * 0.6})`);
      horizonGlow.addColorStop(0.7, `rgba(147, 51, 234, ${pulseOpacity * 0.3})`);
      horizonGlow.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = horizonGlow;
      ctx.fillRect(0, 0, w, h);

      // 3. Perspective Cyberpunk Grid (3D perspective loop)
      ctx.save();
      const gridFocalX = w * 0.5;
      const gridFocalY = horizonY;
      const gridSpeed = (time * 60) % 40;

      // Horizon line
      ctx.strokeStyle = "rgba(0, 243, 255, 0.4)";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      ctx.lineTo(w, horizonY);
      ctx.stroke();

      // Perspective Perspective lines radiating from focal point
      const lineCount = 28;
      ctx.strokeStyle = "rgba(0, 243, 255, 0.18)";
      ctx.lineWidth = 1;
      for (let i = 0; i <= lineCount; i++) {
        const x = (w / lineCount) * i;
        ctx.beginPath();
        ctx.moveTo(gridFocalX, gridFocalY);
        ctx.lineTo(x, h);
        ctx.stroke();
      }

      // Horizontal grid lines with exponential spacing for 3D effect
      const horizLines = 20;
      for (let i = 0; i < horizLines; i++) {
        const progress = (i + gridSpeed / 40) / horizLines;
        const expY = horizonY + Math.pow(progress, 2.4) * (h - horizonY);

        if (expY >= horizonY && expY <= h) {
          const alpha = Math.min(1, Math.pow(progress, 1.2) * 0.6);
          ctx.strokeStyle = `rgba(255, 0, 127, ${alpha * 0.35})`;
          ctx.lineWidth = 1 + progress * 1.2;
          ctx.beginPath();
          ctx.moveTo(0, expY);
          ctx.lineTo(w, expY);
          ctx.stroke();
        }
      }
      ctx.restore();

      // 4. Floating Cyber Digital Particles (Upward Drift)
      for (const p of particles) {
        if (!isReducedMotion) {
          p.y -= p.speed;
          if (p.y < 0) {
            p.y = 1;
            p.x = Math.random();
          }
        }

        const px = p.x * w;
        const py = p.y * h;
        const pAlpha = p.opacity * (0.6 + Math.sin(time * 3 + p.x * 10) * 0.4);

        ctx.fillStyle = p.color;
        ctx.globalAlpha = pAlpha;
        ctx.beginPath();
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Particle subtle glow halo
        ctx.fillStyle = p.color;
        ctx.globalAlpha = pAlpha * 0.25;
        ctx.beginPath();
        ctx.arc(px, py, p.size * 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1.0;

      // 5. Sweeping Laser Scanline (Constant Loop)
      const scanY = ((time * 120) % (h + 100)) - 50;
      if (scanY >= 0 && scanY <= h) {
        const scanGrad = ctx.createLinearGradient(0, scanY - 20, 0, scanY + 20);
        scanGrad.addColorStop(0, "rgba(0, 243, 255, 0)");
        scanGrad.addColorStop(0.5, "rgba(0, 243, 255, 0.12)");
        scanGrad.addColorStop(1, "rgba(0, 243, 255, 0)");
        ctx.fillStyle = scanGrad;
        ctx.fillRect(0, scanY - 20, w, 40);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
    };
  }, []);

  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <canvas ref={canvasRef} className="h-full w-full block" aria-hidden="true" />

      {/* Aesthetic Reference 84 Overlay Indicator */}
      <div className="absolute top-3 right-4 z-10 pointer-events-none opacity-40 hover:opacity-100 transition-opacity">
        <span className="font-mono text-[10px] tracking-widest text-cyan-400 bg-black/60 backdrop-blur-md px-2 py-0.5 border border-cyan-500/30 rounded uppercase shadow-[0_0_10px_rgba(0,243,255,0.2)]">
          CYBERPUNK // REF: {aestheticRef} LOOP
        </span>
      </div>
    </div>
  );
}
