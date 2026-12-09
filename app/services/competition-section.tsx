"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, type Variants } from "framer-motion";
import { ArrowRight, Maximize2 } from "lucide-react";
import { hud } from "./competition-font";
import { CompetitionLightbox } from "./competition-lightbox";
import Image from "@/app/components/loading-image";
import Link from "next/link";
import { useLanguage } from "@/app/components/language";
import type { Service } from "@/src/data/services";

import CompetitionBackground, { COMPETITION_BG_VIDEO, CompetitionVideo } from "./competition-background";
import scene from "./competition-background.module.css";

import { systems } from "@/src/data/competition-page";

const ease = [0.22, 1, 0.36, 1] as const;
const rise: Variants = { hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: .55, ease } } };
const viewport = { once: true, amount: .25 } as const;
const controls = "inline-flex min-h-11 min-w-11 items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

// Remember each group independently so scrolling away before the cards still lets them enter later.
function useEntrance(key: string) {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<"pending" | "play" | "skip">("pending");
  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(key) === "1"; } catch {}
    const frame = requestAnimationFrame(() => setMode(seen ? "skip" : "play"));
    return () => cancelAnimationFrame(frame);
  }, [key]);
  const skip = reduce || mode === "skip";
  return {
    initial: "hidden",
    animate: skip ? "show" : undefined,
    whileInView: mode === "play" && !reduce ? "show" : undefined,
    viewport,
    onViewportEnter: () => { if (mode !== "play") return; try { sessionStorage.setItem(key, "1"); } catch {} },
    mode, skip,
  };
}

function SystemCard({ index, open, skip }: { index: number; open: (index: number, button: HTMLButtonElement) => void; skip: boolean }) {
  const { t } = useLanguage();
  const item = systems[index];
  const [hover, setHover] = useState(false);
  useEffect(() => {
    const query = matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)");
    const sync = () => setHover(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  const x = useMotionValue(-500), y = useMotionValue(-500);
  const rx = useSpring(0), ry = useSpring(0);
  const glow = useMotionTemplate`radial-gradient(320px circle at ${x}px ${y}px, rgba(184,154,248,.18), transparent 100%)`;
  function move(e: PointerEvent<HTMLElement>) {
    if (!hover || e.pointerType === "touch") return;
    const b = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - b.left); y.set(e.clientY - b.top);
    rx.set((.5 - y.get() / b.height) * 8); ry.set((x.get() / b.width - .5) * 8);
  }
  function reset() { rx.set(0); ry.set(0); x.set(-500); y.set(-500); }
  return <motion.article variants={skip ? undefined : { hidden: { y: 32, scale: .96, opacity: 0 }, show: { y: 0, scale: 1, opacity: 1, transition: { duration: .55, ease } } }}
    className="group relative min-w-0" onPointerMove={move} onPointerLeave={reset} onPointerCancel={reset} whileHover={hover ? { y: -8 } : undefined}>
    <motion.div style={hover ? { rotateX: rx, rotateY: ry, transformPerspective: 900 } : undefined}
      className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.06] p-4 hover:border-[#b89af8]/50 sm:p-5">
      {hover && <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: glow }} />}
      <motion.div variants={skip ? undefined : { hidden: { clipPath: "inset(0 0 100% 0)" }, show: { clipPath: "inset(0 0 0% 0)", transition: { duration: .65, ease } } }}
        className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#130a22] ring-1 ring-white/15">
        <Image fill src={item.image} alt={t(item.alt)} sizes="(min-width:1024px) 33vw, (min-width:640px) 576px, 100vw" className="object-contain motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105" />
        <motion.span variants={skip ? undefined : { hidden: { opacity: 0 }, show: { opacity: 1, transition: {delay:.45} } }}
          className={hud.className+" absolute top-2 left-2 rounded bg-black/80 px-2 py-1 text-fluid-label text-[#b89af8]"}>0{index+1}</motion.span>
        <span aria-hidden className="pointer-events-none absolute right-2 bottom-2 size-5 border-r border-b border-[#b89af8] opacity-0 group-hover:opacity-100" />
      </motion.div>
      <h4 className="relative mt-5 text-fluid-card font-black text-white text-balance">{t(item.title)}</h4>
      <p className="relative mt-2 grow text-pretty text-fluid-body text-slate-200">{t(item.text)}</p>
      <button type="button" onClick={e => open(index,e.currentTarget)} aria-label={t("ดูภาพขยาย")+" · "+t(item.title)}
        className={controls+" relative mt-3 self-start gap-2 text-fluid-body text-[#b89af8]"}><Maximize2 size="1em" aria-hidden />{t("ดูภาพขยาย")}</button>
    </motion.div>
  </motion.article>;
}

export default function CompetitionSection({ service }: { service: Service }) {
  const { t, locale } = useLanguage();
  const { mode: bannerMode, skip: skipBanner, ...banner } = useEntrance("ek-competition-banner");
  const { mode: cardMode, skip: skipCards, ...cards } = useEntrance("ek-competition-cards");
  const [backgroundReady, setBackgroundReady] = useState(false);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const bannerRise = skipBanner ? undefined : rise;
  return <section id="competitions" aria-labelledby="competitions-heading" className={scene.section+" isolate overflow-hidden bg-[#0a0418] text-white"}>
    <CompetitionBackground ready={backgroundReady || !!skipBanner} />
    <motion.div data-competition-banner="" key={bannerMode} {...banner} variants={{ show: { transition: { staggerChildren: skipBanner ? 0 : .1 } } }}
      className="relative grid min-h-[28rem] place-items-center overflow-hidden px-5 py-16 text-center md:min-h-[34rem]">
      <motion.div aria-hidden variants={skipBanner ? undefined : { hidden:{scale:1.12}, show:{scale:1,transition:{duration:1.2,ease}} }} className="absolute inset-0">
        <Image fill src="/pictures/services/eskc2026.webp" alt="" sizes="100vw" className="object-cover object-[50%_72%]" />
        {COMPETITION_BG_VIDEO && <CompetitionVideo sources={COMPETITION_BG_VIDEO} />}
      </motion.div>
      <div aria-hidden className={scene.veil+" absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(6,2,15,.89),rgba(6,2,15,.64))]"} />
      {!skipBanner && <motion.div aria-hidden variants={{hidden:{opacity:.85},show:{opacity:0,transition:{duration:1.2}}}} className={scene.veil+" absolute inset-0 bg-black"} />}
      {!skipBanner && <motion.div aria-hidden variants={{hidden:{x:"-110%",opacity:0},show:{x:"110%",opacity:[0,.1,0],transition:{duration:1.4,delay:.45}}}} onAnimationComplete={state=>{if(state==="show")setBackgroundReady(true);}} className={scene.veil+" pointer-events-none absolute inset-0 bg-linear-[115deg,transparent_35%,#b89af8_50%,transparent_65%]"} />}
      <div className={scene.veil+" pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-linear-to-t from-[#0a0418] to-transparent"} />
      <div className={scene.content+" mx-auto max-w-2xl"}>
        <motion.p variants={bannerRise} className={hud.className+" text-fluid-label font-semibold tracking-[.2em] text-slate-200 text-pretty"}>ROBOTICS COMPETITION</motion.p>
        <div className="overflow-hidden py-2"><motion.h3 id="competitions-heading" variants={skipBanner ? undefined : {hidden:{y:"110%"},show:{y:0,transition:{duration:.65,ease}}}} className="text-balance text-fluid-title font-black">{t(service.name)}</motion.h3></div>
        <motion.p variants={bannerRise} className="mx-auto mt-2 max-w-xl text-pretty text-slate-200 text-fluid-lead">{t(service.summary)}</motion.p>
        <motion.div variants={bannerRise} className="mt-6"><Link href="/services/competitions" className={controls+" gap-2 bg-[#b89af8] px-6 font-bold text-slate-900 hover:shadow-[0_0_24px_#b89af866]"}>{locale === "th" ? t("รายละเอียดเพิ่มเติม") : t("ดูรายละเอียด")}<ArrowRight size="1.125em" aria-hidden /></Link></motion.div>
        <motion.ul variants={bannerRise} className={hud.className+" mt-5 flex flex-wrap justify-center gap-2 text-fluid-label text-slate-200"}>{service.details.map(([title])=><li key={title} className="rounded border border-white/20 bg-black/40 px-2 py-1">{t(title)}</li>)}</motion.ul>
      </div>
    </motion.div>
    <div className={scene.content+" "+scene.cards+" px-4 pt-12 pb-16 sm:px-6 lg:px-8 lg:pt-16 lg:pb-24"}>
      <header className="mx-auto mb-8 max-w-xl lg:mx-0"><p className={hud.className+" text-fluid-label font-semibold tracking-[.2em] text-slate-400 text-pretty"}>COMPETITION SYSTEM</p>
        <h3 className="mt-2 text-balance text-fluid-h3 font-black">{t("ระบบการแข่งขัน")}</h3>
        <p className="mt-2 text-pretty text-fluid-body text-slate-200">{t("ดูบรรยากาศตั้งแต่จุดลงทะเบียนจนถึงการมอบรางวัล")}</p></header>
      <motion.div key={cardMode} {...cards} variants={{show:{transition:{staggerChildren:skipCards ? 0 : .12}}}} onAnimationComplete={state=>{if(state==="show")setBackgroundReady(true);}} className={scene.row+" mx-auto grid max-w-xl gap-6 lg:max-w-none lg:grid-cols-3 lg:gap-8"}>
        {systems.map((item,index)=><SystemCard key={item.image} index={index} skip={!!skipCards} open={(n,button)=>{trigger.current=button;setActive(n);}} />)}
      </motion.div>
    </div>
    <div aria-hidden className={scene.content+" h-12 bg-linear-to-b from-[#0a0418] to-[#eff6f3]"} />
    <CompetitionLightbox photos={systems} index={active} select={setActive} trigger={trigger} label="ภาพระบบการแข่งขัน" />
  </section>;
}
