"use client";

import { useEffect, useRef } from "react";

type Particle = {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  alpha: number;
};

export default function AmbientCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const saveData = Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
    const count = saveData ? 0 : coarsePointer ? 28 : 54;
    const particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let visible = true;
    let lastTime = 0;
    let disposed = false;

    const random = (min: number, max: number) => min + Math.random() * (max - min);

    const draw = (delta: number, staticFrame = false) => {
      context.clearRect(0, 0, width, height);
      for (const particle of particles) {
        if (!staticFrame && !reducedMotion) {
          particle.x += particle.vx * delta;
          particle.y += particle.vy * delta;
          if (particle.x < -5) particle.x = width + 5;
          if (particle.x > width + 5) particle.x = -5;
          if (particle.y < -5) particle.y = height + 5;
          if (particle.y > height + 5) particle.y = -5;
        }
        context.beginPath();
        context.fillStyle = `rgba(220, 194, 145, ${particle.alpha})`;
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fill();
      }
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!particles.length) {
        for (let i = 0; i < count; i += 1) {
          particles.push({
            x: random(0, width),
            y: random(0, height),
            radius: random(0.45, 1.2),
            vx: random(-0.085, 0.085),
            vy: random(-0.1, 0.1),
            alpha: random(0.12, 0.34),
          });
        }
      } else {
        particles.forEach((particle) => {
          particle.x = Math.min(width, particle.x);
          particle.y = Math.min(height, particle.y);
        });
      }
      draw(0, true);
    };

    const animate = (time: number) => {
      frame = 0;
      if (disposed || !visible || document.hidden || reducedMotion) return;
      const delta = lastTime ? Math.min(32, time - lastTime) : 16;
      lastTime = time;
      draw(delta);
      frame = window.requestAnimationFrame(animate);
    };

    const start = () => {
      if (disposed || reducedMotion || !visible || document.hidden || frame || !count) return;
      lastTime = 0;
      frame = window.requestAnimationFrame(animate);
    };
    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver((entries) => {
          visible = entries[0]?.isIntersecting ?? true;
          if (visible) start();
          else stop();
        })
      : null;

    resize();
    observer?.observe(canvas);
    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    if (reducedMotion || !count) draw(0, true);
    else start();

    return () => {
      disposed = true;
      stop();
      observer?.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={canvasRef} id="ambient-field" aria-hidden="true" />;
}
