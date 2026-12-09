"use client";

import { useEffect, useRef } from "react";

type Point = { x: number; y: number };
type Particle = Point & { targetX: number; targetY: number; radius: number; alpha: number };

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function makeSymbolPoints(kind: number): Point[] {
  const points: Point[] = [];
  const line = (x1: number, y1: number, x2: number, y2: number, gap = 0.018) => {
    const length = Math.hypot(x2 - x1, y2 - y1);
    const steps = Math.max(2, Math.ceil(length / gap));
    for (let index = 0; index <= steps; index += 1) {
      const t = index / steps;
      points.push({ x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t });
    }
  };
  const arc = (cx: number, cy: number, rx: number, ry: number, start: number, end: number, gap = 0.018) => {
    const length = Math.abs(end - start) * Math.max(rx, ry);
    const steps = Math.max(12, Math.ceil(length / gap));
    for (let index = 0; index <= steps; index += 1) {
      const angle = start + ((end - start) * index) / steps;
      points.push({ x: cx + Math.cos(angle) * rx, y: cy + Math.sin(angle) * ry });
    }
  };

  if (kind === 0) {
    // Scales of justice.
    line(0.5, 0.12, 0.5, 0.88);
    line(0.25, 0.88, 0.75, 0.88);
    arc(0.5, 0.1, 0.045, 0.045, 0, Math.PI * 2);
    line(0.12, 0.27, 0.88, 0.27);
    [0.18, 0.82].forEach((x) => {
      line(x, 0.27, x - 0.12, 0.56);
      line(x, 0.27, x + 0.12, 0.56);
      arc(x, 0.56, 0.12, 0.075, 0, Math.PI);
    });
  } else if (kind === 1) {
    // Document and seal.
    line(0.25, 0.1, 0.64, 0.1);
    line(0.64, 0.1, 0.78, 0.24);
    line(0.78, 0.24, 0.78, 0.9);
    line(0.78, 0.9, 0.25, 0.9);
    line(0.25, 0.9, 0.25, 0.1);
    line(0.64, 0.1, 0.64, 0.24);
    line(0.64, 0.24, 0.78, 0.24);
    line(0.36, 0.42, 0.66, 0.42);
    line(0.36, 0.53, 0.66, 0.53);
    line(0.36, 0.64, 0.52, 0.64);
    arc(0.62, 0.76, 0.07, 0.07, 0, Math.PI * 2);
  } else if (kind === 2) {
    // Three family figures.
    arc(0.27, 0.27, 0.095, 0.095, 0, Math.PI * 2);
    arc(0.73, 0.27, 0.095, 0.095, 0, Math.PI * 2);
    arc(0.5, 0.5, 0.065, 0.065, 0, Math.PI * 2);
    arc(0.27, 0.94, 0.16, 0.39, Math.PI, Math.PI * 2);
    arc(0.73, 0.94, 0.16, 0.39, Math.PI, Math.PI * 2);
    arc(0.5, 0.94, 0.105, 0.24, Math.PI, Math.PI * 2);
  } else {
    // Courthouse columns.
    line(0.08, 0.34, 0.5, 0.1);
    line(0.5, 0.1, 0.92, 0.34);
    line(0.1, 0.39, 0.9, 0.39);
    [0.2, 0.4, 0.6, 0.8].forEach((x) => {
      line(x, 0.46, x, 0.78, 0.013);
      line(x - 0.045, 0.45, x + 0.045, 0.45, 0.013);
      line(x - 0.045, 0.79, x + 0.045, 0.79, 0.013);
    });
    line(0.1, 0.84, 0.9, 0.84);
    line(0.05, 0.92, 0.95, 0.92);
  }

  return points;
}

export default function PracticeEmblem() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = hostRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !host || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = window.matchMedia("(pointer: coarse)").matches ? 150 : 260;
    const particles: Particle[] = Array.from({ length: count }, (_, index) => ({
      x: 0.5 + Math.cos(index * 2.4) * 0.12,
      y: 0.5 + Math.sin(index * 2.4) * 0.12,
      targetX: 0.5,
      targetY: 0.5,
      radius: 0.65 + Math.random() * 0.8,
      alpha: 0.24 + Math.random() * 0.58,
    }));
    let width = 0;
    let height = 0;
    let dpr = 1;
    let frame = 0;
    let visible = false;
    let disposed = false;

    const assign = (kind: number) => {
      const points = makeSymbolPoints(kind);
      particles.forEach((particle, index) => {
        const point = points[(index * 7) % points.length];
        const jitter = 0.004 + (index % 4) * 0.0015;
        particle.targetX = clamp(point.x + (Math.random() - 0.5) * jitter, 0.04, 0.96);
        particle.targetY = clamp(point.y + (Math.random() - 0.5) * jitter, 0.04, 0.96);
      });
      if (reducedMotion && visible) draw();
    };

    const resize = () => {
      const bounds = host.getBoundingClientRect();
      width = Math.max(1, bounds.width);
      height = Math.max(1, bounds.height);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reducedMotion) draw();
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);
      const size = Math.min(width, height) * 0.88;
      const offsetX = (width - size) / 2;
      const offsetY = (height - size) / 2;
      particles.forEach((particle) => {
        particle.x += (particle.targetX - particle.x) * (reducedMotion ? 1 : 0.075);
        particle.y += (particle.targetY - particle.y) * (reducedMotion ? 1 : 0.075);
        context.beginPath();
        context.fillStyle = `rgba(224, 197, 143, ${particle.alpha})`;
        context.arc(
          offsetX + particle.x * size,
          offsetY + particle.y * size,
          particle.radius,
          0,
          Math.PI * 2,
        );
        context.fill();
      });
    };

    const animate = () => {
      frame = 0;
      if (disposed || !visible || document.hidden) return;
      draw();
      if (!reducedMotion) frame = window.requestAnimationFrame(animate);
    };
    const start = () => {
      if (!visible || frame || document.hidden) return;
      if (reducedMotion) draw();
      else frame = window.requestAnimationFrame(animate);
    };
    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };

    const cards = Array.from(document.querySelectorAll<HTMLElement>(".practice-card"));
    const cardListeners = cards.map((card, index) => {
      const select = () => assign(index);
      card.addEventListener("pointerenter", select, { passive: true });
      card.addEventListener("focusin", select);
      return () => {
        card.removeEventListener("pointerenter", select);
        card.removeEventListener("focusin", select);
      };
    });

    assign(0);
    resize();
    const resizeObserver = "ResizeObserver" in window ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(host);
    window.addEventListener("resize", resize, { passive: true });
    const visibilityObserver = "IntersectionObserver" in window
      ? new IntersectionObserver((entries) => {
          visible = entries[0]?.isIntersecting ?? true;
          if (visible) start();
          else stop();
        }, { threshold: 0.05 })
      : null;
    visibilityObserver?.observe(host);
    if (!visibilityObserver) {
      visible = true;
      start();
    }
    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      disposed = true;
      stop();
      visibilityObserver?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      cardListeners.forEach((cleanup) => cleanup());
    };
  }, []);

  return (
    <div className="practice-emblem" ref={hostRef} aria-hidden="true">
      <canvas ref={canvasRef} />
      <span className="practice-emblem__orbit practice-emblem__orbit--one" />
      <span className="practice-emblem__orbit practice-emblem__orbit--two" />
      <span className="practice-emblem__caption">THE PRACTICE</span>
    </div>
  );
}
