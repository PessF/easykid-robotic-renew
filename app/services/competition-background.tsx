"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { motion, useMotionValue } from "framer-motion";
import styles from "./competition-background.module.css";

type LoopVideo = { webm: string; mp4: string };
// Files under /public. Seamless 6–10s, 1280x720, 24fps, silent, ~2.5MB max.
// ffmpeg -i src.mp4 -an -vf "scale=1280:-2,fps=24" -c:v libx264 -crf 28 -preset slow -pix_fmt yuv420p -movflags +faststart competition-loop.mp4
// ffmpeg -i src.mp4 -an -vf "scale=1280:-2,fps=24" -c:v libvpx-vp9 -crf 36 -b:v 0 competition-loop.webm
export const COMPETITION_BG_VIDEO: LoopVideo | null = null;
export function CompetitionVideo({ sources }: { sources: LoopVideo }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current!;
    const query = matchMedia("(min-width:768px) and (prefers-reduced-motion:no-preference)");
    const network = (navigator as Navigator & { connection?: EventTarget & { saveData?: boolean } }).connection;
    let visible = false;
    function sync() {
      video.hidden = !query.matches || !!network?.saveData;
      if (visible && !video.hidden && !document.hidden) {
        void video.play().catch(() => { video.hidden = true; });
      } else video.pause();
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(video.parentElement!);
    query.addEventListener("change", sync);
    network?.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect(); video.pause();
      query.removeEventListener("change", sync);
      network?.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);
  return <video hidden ref={ref} muted loop playsInline preload="none" poster="/pictures/services/eskc2026.webp" className="absolute inset-0 h-full w-full object-cover object-[50%_72%]">
    <source src={sources.webm} type="video/webm" /><source src={sources.mp4} type="video/mp4" />
  </video>;
}

const colors = ["#b89af8", "#c87df5", "#878cf6"];
const traces = [
  { d:"M318 35H225L178 82H38", x:38, y:82 },
  { d:"M318 142H278L219 201H76L44 233H12", x:12, y:233 },
  { d:"M318 314H239L201 276H55", x:55, y:276 },
];
function Circuit({ right = false }: { right?: boolean }) {
  return <svg viewBox="0 0 320 360" preserveAspectRatio="none" className={styles.circuit + " " + (right ? styles.right : styles.left)}>
    {traces.map(({ d,x,y }, i) => <g key={d} fill="none" stroke="currentColor" style={{"--period":(6+i*1.2)+"s","--phase":(-i*2-(right?3:0))+"s"} as CSSProperties}>
      <path d={d} strokeOpacity=".18" vectorEffect="non-scaling-stroke" />
      <circle cx={x} cy={y} r="2" fill="currentColor" opacity=".4" />
      {[4,1].map(weight => <path key={weight} className={styles.pulse} d={d} pathLength="480" strokeWidth={weight} strokeOpacity={weight===1?.55:.12} vectorEffect="non-scaling-stroke" />)}
    </g>)}
  </svg>;
}
type Particle = { x:number; y:number; radius:number; speed:number; phase:number; color:string };
export default function CompetitionBackground({ ready }: { ready:boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const x = useMotionValue(-600), y = useMotionValue(-600);
  useEffect(() => {
    const field = root.current!, surface = canvas.current!;
    const section = field.parentElement!, banner = section.querySelector<HTMLElement>("[data-competition-banner]")!;
    const ctx = surface.getContext("2d");
    const reduced = matchMedia("(prefers-reduced-motion:reduce)");
    const hover = matchMedia("(min-width:1280px) and (hover:hover) and (prefers-reduced-motion:no-preference)");
    let width = 0, height = 0, visible = false, frame = 0, previous = 0, elapsed = 0;
    let particles: Particle[] = [];
    function draw(dt:number) {
      if (!ctx) return;
      elapsed += dt;
      ctx.clearRect(0,0,width,height);
      ctx.globalCompositeOperation = "lighter";
      for (const p of particles) {
        p.y -= p.speed * dt;
        if (p.y < -2) p.y = height + 2;
        ctx.globalAlpha = .5 + .3*Math.sin(elapsed*.7+p.phase);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x+6*Math.sin(elapsed*.4+p.phase),p.y,p.radius,0,Math.PI*2);
        ctx.fill();
      }
    }
    function tick(now:number) {
      draw(previous ? Math.min((now-previous)/1000,.08) : 0);
      previous = now;
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      const active = visible && !document.hidden;
      field.dataset.active = String(active);
      cancelAnimationFrame(frame); previous = 0;
      if (active && ctx && (ready || reduced.matches)) {
        if (reduced.matches) draw(0);
        else frame = requestAnimationFrame(tick);
      }
    }
    function resize() {
      field.style.setProperty("--horizon",banner.offsetHeight+"px");
      width = field.clientWidth; height = field.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1,1.5);
      surface.width = Math.round(width*ratio); surface.height = Math.round(height*ratio);
      ctx?.setTransform(ratio,0,0,ratio,0,0);
      const count = width < 768 ? 10 : Math.min(40,Math.max(16,Math.round(width/60)));
      particles = Array.from({length:count},()=>({
        x:Math.random()*width, y:Math.random()*height, radius:.6+Math.random()*1.2,
        speed:8+Math.random()*12, phase:Math.random()*Math.PI*2,
        color:colors[Math.floor(Math.random()*colors.length)],
      }));
      sync();
    }
    function move(e:PointerEvent) {
      if (!hover.matches || e.pointerType === "touch") return;
      const rect = field.getBoundingClientRect();
      x.set(e.clientX-rect.left); y.set(e.clientY-rect.top);
    }
    function leave() { x.set(-600); y.set(-600); }
    const size = new ResizeObserver(resize);
    size.observe(field); size.observe(banner);
    const view = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    view.observe(section);
    section.addEventListener("pointermove",move);
    section.addEventListener("pointerleave",leave);
    reduced.addEventListener("change",sync);
    document.addEventListener("visibilitychange",sync);
    return () => {
      size.disconnect(); view.disconnect(); cancelAnimationFrame(frame);
      section.removeEventListener("pointermove",move); section.removeEventListener("pointerleave",leave);
      document.removeEventListener("visibilitychange",sync); reduced.removeEventListener("change",sync);
    };
  }, [ready,x,y]);
  return <div ref={root} className={styles.field} data-ready={ready} aria-hidden="true">
    <div className={styles.blob+" "+styles.first} /><div className={styles.blob+" "+styles.second} /><div className={styles.blob+" "+styles.third} />
    <div className={styles.floor}><div className={styles.plane}><div className={styles.grid} /></div></div><div className={styles.horizon} />
    <canvas ref={canvas} className={styles.particles} />
    <Circuit /><Circuit right /><div className={styles.scan} />
    <motion.div className={styles.cursor} style={{x,y}} />
  </div>;
}

