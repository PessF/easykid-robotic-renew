"use client";

import { useRef, useSyncExternalStore } from "react";
import { useInView } from "framer-motion";
import styles from "./training-section.module.css";

function watchVisibility(update: () => void) {
  document.addEventListener("visibilitychange", update);
  return () => document.removeEventListener("visibilitychange", update);
}

const routes = [
  "M-48 91 C140 172 226 30 414 76 S787 232 930 126 S1150 38 1260 84",
  "M-40 358 C108 285 146 496 312 457 S540 270 701 339 S1007 505 1240 351",
  "M-40 620 C155 728 324 541 479 594 S768 754 929 644 S1094 486 1248 553",
  "M161 -36 C82 64 110 152 200 204 S330 321 245 372",
  "M877 -36 C991 73 1134 149 1087 246 S988 411 1249 452",
];

export function TrainingTrails({ dark = false, paused = false }: { dark?: boolean; paused?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const visible = useSyncExternalStore(watchVisibility, () => !document.hidden, () => false);
  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg viewBox="0 0 1200 720" preserveAspectRatio="none" className={dark ? "size-full text-[#78bcaa] opacity-30" : "size-full text-teal-800 opacity-20"}>
        <g fill="none" stroke="currentColor" strokeDasharray="4 7" className={styles.dash}
          style={{ animationPlayState: inView && visible && !paused ? "running" : "paused" }}>
          {routes.map(route => <path key={route} d={route} vectorEffect="non-scaling-stroke" />)}
        </g>
      </svg>
    </div>
  );
}
