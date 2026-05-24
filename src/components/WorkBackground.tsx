"use client";
import { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  opacity: number;
  label?: string;
  pulse: number;
  pulseSpeed: number;
}

const DE_LABELS = [
  "PySpark", "Databricks", "Delta Lake", "ADF",
  "Airflow", "dbt", "Kafka", "Hadoop",
];

const WorkBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const particles: Particle[] = [];

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();

    // Seed labeled nodes (data engineering tools)
    for (let i = 0; i < DE_LABELS.length; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: 3,
        opacity: 0.55,
        label: DE_LABELS[i],
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.02 + Math.random() * 0.01,
      });
    }

    // Background float nodes
    for (let i = 0; i < 55; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: Math.random() * 1.8 + 0.6,
        opacity: Math.random() * 0.25 + 0.05,
        pulse: Math.random() * Math.PI * 2,
        pulseSpeed: 0.015 + Math.random() * 0.015,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.pulse += p.pulseSpeed;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      });

      // Draw edges
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const maxDist = 200;
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.1;
            const isLabeled =
              particles[i].label !== undefined || particles[j].label !== undefined;
            ctx.strokeStyle = isLabeled
              ? `rgba(100,255,218,${alpha * 1.6})`
              : `rgba(100,255,218,${alpha})`;
            ctx.lineWidth = isLabeled ? 0.9 : 0.6;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw nodes
      particles.forEach((p) => {
        const pulseFactor = 1 + Math.sin(p.pulse) * 0.25;
        const r = p.radius * pulseFactor;

        if (p.label) {
          // Glow ring
          const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 6);
          grd.addColorStop(0, `rgba(100,255,218,0.12)`);
          grd.addColorStop(1, `rgba(100,255,218,0)`);
          ctx.fillStyle = grd;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 6, 0, Math.PI * 2);
          ctx.fill();

          // Core dot
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(100,255,218,${p.opacity * pulseFactor})`;
          ctx.fill();

          // Label
          ctx.fillStyle = `rgba(100,255,218,0.28)`;
          ctx.font = "9.5px Inter, sans-serif";
          ctx.letterSpacing = "0.5px";
          ctx.fillText(p.label, p.x + r + 5, p.y + 3.5);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(100,255,218,${p.opacity})`;
          ctx.fill();
        }
      });

      animId = requestAnimationFrame(draw);
    };

    draw();
    window.addEventListener("resize", resize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
        opacity: 0.45,
      }}
    />
  );
};

export default WorkBackground;
