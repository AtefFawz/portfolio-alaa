"use client";

import { useEffect, useRef } from "react";
import portraitData from "@/lib/portrait-data.json";

type Props = {
  src: string;
  alt: string;
};

export default function InteractivePortrait({ src, alt }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const ringRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const box = boxRef.current;
    const canvas = canvasRef.current;
    const photo = photoRef.current;
    const ring = ringRef.current;
    const context = canvas?.getContext("2d", { alpha: false });
    if (!box || !canvas || !photo || !ring || !context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { cols, rows, data } = portraitData;
    const binary = window.atob(data);
    const luminance = new Uint8Array(binary.length);
    for (let index = 0; index < binary.length; index += 1) luminance[index] = binary.charCodeAt(index);

    let width = 0;
    let height = 0;
    let dpr = 1;
    let visible = false;
    let running = false;
    let frame = 0;
    let hover = false;
    let lastMove = -9999;
    const position = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    let radius = 0;

    const drawDots = () => {
      if (!width || !height) return;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.fillStyle = "#091221";
      context.fillRect(0, 0, width, height);
      const cellWidth = width / cols;
      const cellHeight = height / rows;
      context.fillStyle = "#d9bb7c";
      context.beginPath();
      for (let row = 0; row < rows; row += 1) {
        const offset = row & 1 ? 0.5 : 0;
        for (let col = 0; col < cols; col += 1) {
          const light = luminance[row * cols + col] / 255;
          if (light < 0.05) continue;
          const dotRadius = cellWidth * 0.58 * Math.sqrt(light);
          const x = (col + 0.5 + offset) * cellWidth;
          const y = (row + 0.5) * cellHeight;
          context.moveTo(x + dotRadius, y);
          context.arc(x, y, dotRadius, 0, Math.PI * 2);
        }
      }
      context.fill();
    };

    const resize = () => {
      const bounds = box.getBoundingClientRect();
      if (!bounds.width) return;
      width = bounds.width;
      height = bounds.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      position.x = target.x = width * 0.46;
      position.y = target.y = height * 0.22;
      radius = width * 0.3;
      drawDots();
    };

    resize();
    const resizeObserver = "ResizeObserver" in window ? new ResizeObserver(resize) : null;
    resizeObserver?.observe(box);
    window.addEventListener("resize", resize, { passive: true });

    if (reducedMotion) {
      canvas.style.display = "none";
      ring.style.display = "none";
      photo.style.webkitMaskImage = "none";
      photo.style.maskImage = "none";
      return () => {
        resizeObserver?.disconnect();
        window.removeEventListener("resize", resize);
      };
    }

    const aim = (event: PointerEvent) => {
      if (event.pointerType === "touch" && event.type === "pointermove") return;
      const bounds = box.getBoundingClientRect();
      target.x = event.clientX - bounds.left;
      target.y = event.clientY - bounds.top;
      hover = true;
      lastMove = performance.now();
    };
    const leave = () => (hover = false);
    const releaseTouch = (event: PointerEvent) => {
      if (event.pointerType === "touch") hover = false;
    };

    const tick = (now: number) => {
      if (!visible) {
        running = false;
        frame = 0;
        return;
      }
      const time = now / 1000;
      if (!hover && now - lastMove > 1400) {
        target.x = width * (0.47 + 0.2 * Math.sin(time * 0.5));
        target.y = height * (0.3 + 0.17 * Math.sin(time * 0.77 + 1.1));
      }
      position.x += (target.x - position.x) * 0.11;
      position.y += (target.y - position.y) * 0.11;
      const wantedRadius = width * (hover ? 0.4 : 0.31);
      radius += (wantedRadius - radius) * 0.08;

      photo.style.setProperty("--x", `${position.x.toFixed(1)}px`);
      photo.style.setProperty("--y", `${position.y.toFixed(1)}px`);
      photo.style.setProperty("--r", `${radius.toFixed(1)}px`);
      ring.style.setProperty("--rx", `${position.x.toFixed(1)}px`);
      ring.style.setProperty("--ry", `${position.y.toFixed(1)}px`);
      ring.style.setProperty("--d", `${(radius * 1.58).toFixed(1)}px`);
      ring.style.setProperty("--ro", hover ? "0.9" : "0.35");
      frame = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (!visible || running || document.hidden) return;
      running = true;
      frame = window.requestAnimationFrame(tick);
    };
    const stop = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      running = false;
    };
    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver((entries) => {
          visible = entries[0]?.isIntersecting ?? true;
          if (visible) start();
          else stop();
        }, { threshold: 0.05 })
      : null;
    const onVisibility = () => (document.hidden ? stop() : start());

    box.addEventListener("pointermove", aim, { passive: true });
    box.addEventListener("pointerdown", aim, { passive: true });
    box.addEventListener("pointerleave", leave);
    box.addEventListener("pointerup", releaseTouch);
    document.addEventListener("visibilitychange", onVisibility);
    observer?.observe(box);
    if (!observer) {
      visible = true;
      start();
    }

    return () => {
      stop();
      observer?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resize);
      box.removeEventListener("pointermove", aim);
      box.removeEventListener("pointerdown", aim);
      box.removeEventListener("pointerleave", leave);
      box.removeEventListener("pointerup", releaseTouch);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div className="hero-portrait-frame interactive-portrait" ref={boxRef}>
      <canvas ref={canvasRef} className="portrait__dots" aria-hidden="true" />
      <img
        ref={photoRef}
        className="portrait__photo"
        src={src}
        alt={alt}
        width={600}
        height={750}
        fetchPriority="high"
      />
      <span ref={ringRef} className="portrait__ring" aria-hidden="true" />
      <div className="hero-portrait-shade" aria-hidden="true" />
      <div className="hero-portrait-caption">
        <span>الممارسة القانونية</span>
        <strong>فهم التفاصيل، قبل اتخاذ الخطوة.</strong>
      </div>
    </div>
  );
}
