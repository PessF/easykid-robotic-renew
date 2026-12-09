"use client";

import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { AnimatePresence, MotionConfig, motion, useReducedMotion, useScroll } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowDown, CalendarDays, Copy, Mail, MapPin, Maximize2, MessageCircle, Phone, Users, GraduationCap } from "lucide-react";
import Image from "@/app/components/loading-image";
import Link from "next/link";
import { useLanguage } from "@/app/components/language";
import type { Service } from "@/src/data/services";
import { contact } from "@/src/data/contact";
import { gallery, photo, offerings } from "@/src/data/competition-page";
import { smoothScrollTo } from "@/src/scroll";
import { CompetitionBackdrop } from "./service-view";
import { CompetitionLightbox } from "./competition-lightbox";
import { hud } from "./competition-font";
import scene from "./competition-detail.module.css";
import { useSpring } from "framer-motion";

const container = "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8";
const copyWidth = "mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8";
const action = "inline-flex min-h-11 items-center justify-center gap-2 rounded-md px-5 py-3 text-fluid-body font-bold focus-visible:outline-2 focus-visible:outline-offset-4";
const primary = action+" bg-[#b89af8] text-slate-900 hover:bg-[#c87df5]";
const secondary = action+" border border-white/20 text-white hover:border-[#b89af8]";
const label = hud.className+" text-fluid-label font-semibold tracking-widest text-[#b89af8]";
const viewport = { once:true, amount:.3 } as const;
const group = { show:{transition:{delayChildren:.2,staggerChildren:.15}} };
const item = { hidden:{opacity:0,y:30}, show:{opacity:1,y:0,transition:{duration:.8,ease:"easeOut" as const}} };
const chips = [["ช่วงอายุ",GraduationCap],["จำนวนทีมโดยประมาณ",Users],["สถานที่",MapPin],["วันที่สนใจ",CalendarDays]] as const;
const number = (i:number) => String(i+1).padStart(2,"0");

function Divider() {
  const reduce=useReducedMotion();
  return <motion.div aria-hidden className={scene.rule} initial={reduce?false:{scaleX:0}} whileInView={{scaleX:1}} viewport={viewport} transition={{duration:reduce?0:.8}} />;
}

export function CompetitionDetail({ service, phone }: { service:Service; phone?:string }) {
  const {t}=useLanguage();
  const reduce=useReducedMotion();
  const timeline=useRef<HTMLDivElement>(null), rail=useRef<HTMLDivElement>(null);
  const hero=useRef<HTMLElement>(null), inquiry=useRef<HTMLElement>(null);
  const trigger=useRef<HTMLButtonElement>(null);
  const [active,setActive]=useState(0),[expanded,setExpanded]=useState(false),[slide,setSlide]=useState<number|null>(null);
  const [pastHero,setPastHero]=useState(false),[inInquiry,setInInquiry]=useState(false);
  const [notice,setNotice]=useState(""),[manual,setManual]=useState(false);
  const timer=useRef<ReturnType<typeof setTimeout> | null>(null);
  const {scrollYProgress}=useScroll({target:timeline,offset:["start center","end center"]});
  const rx=useSpring(0),ry=useSpring(0);
  const stage=offerings[active];
  const entrance={initial:reduce?false as const:"hidden",whileInView:"show",viewport,variants:group};
  const variant=reduce?undefined:item;
  const template=[t("สอบถามการจัดการแข่งขันหุ่นยนต์"),...chips.map(([name])=>t(name)+": ")].join("\n");

  useEffect(()=>{
    const intersect=new IntersectionObserver(entries=>{
      const visible=entries.filter(entry=>entry.isIntersecting);
      if(visible.length)setActive(Number(visible[visible.length-1].target.getAttribute("data-stage")));
    },{rootMargin:"-45% 0px -45% 0px"});
    timeline.current?.querySelectorAll("[data-stage]").forEach(el=>intersect.observe(el));
    const visibility=new IntersectionObserver(entries=>{
      for(const e of entries){
        if(e.target===hero.current)setPastHero(!e.isIntersecting && e.boundingClientRect.bottom<=0);
        if(e.target===inquiry.current)setInInquiry(e.isIntersecting);
      }
    });
    visibility.observe(hero.current!);visibility.observe(inquiry.current!);
    return ()=>{intersect.disconnect();visibility.disconnect();if(timer.current)clearTimeout(timer.current);};
  },[]);
  useEffect(()=>{
    const bar=rail.current, link=bar?.children[active] as HTMLElement|undefined;
    if(bar && link && bar.scrollWidth>bar.clientWidth)bar.scrollTo({left:bar.scrollLeft+link.getBoundingClientRect().left-bar.getBoundingClientRect().left-(bar.clientWidth-link.offsetWidth)/2,behavior:reduce?"instant":"smooth"});
    const next=offerings[active+1];
    if(!next)return;
    const preload=()=>{ const image = new window.Image(); image.src = next.image; };
    if(typeof window.requestIdleCallback==="function"){
      const id=window.requestIdleCallback(preload);return ()=>window.cancelIdleCallback(id);
    }
    const id=window.setTimeout(preload,350);return ()=>clearTimeout(id);
  },[active,reduce]);

  function jump(e:MouseEvent<HTMLAnchorElement>){
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
    e.preventDefault();
    const hash=e.currentTarget.hash;
    const target=document.getElementById(hash.slice(1));
    if(!target)return;
    smoothScrollTo(hash,{offset:parseFloat(getComputedStyle(target).scrollMarginTop)||0,behavior:reduce?"instant":"smooth"});
  }
  function tilt(e:PointerEvent<HTMLDivElement>){
    if(reduce||e.pointerType==="touch"||!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
    const r=e.currentTarget.getBoundingClientRect();
    rx.set((.5-(e.clientY-r.top)/r.height)*8);ry.set(((e.clientX-r.left)/r.width-.5)*8);
  }
  async function copy(){
    let success=false;
    try {await navigator.clipboard.writeText(template);success=true;} catch {
      const input=document.createElement("textarea");input.value=template;input.style.position="fixed";input.style.opacity="0";
      document.body.appendChild(input);const focused=document.activeElement as HTMLElement|null;
      try {input.select();success=document.execCommand("copy");} catch {} finally {input.remove();focused?.focus({preventScroll:true});}
    }
    setManual(!success);
    setNotice(success?"คัดลอกแล้ว":"เลือกข้อความเพื่อคัดลอก");
    if(timer.current)clearTimeout(timer.current);
    timer.current=setTimeout(()=>setNotice(""),2400);
  }

  return <MotionConfig reducedMotion="user"><main className={scene.page}>
    <section ref={hero} aria-labelledby="day-title" className={scene.hero}>
      <CompetitionBackdrop />
      <motion.div {...entrance} className={container+" "+scene.heroInner+" grid items-center gap-8 py-10 lg:grid-cols-12 lg:gap-14"}>
        <div className="lg:col-span-5">
          <Link href="/#competitions" className="mb-8 inline-flex min-h-11 items-center gap-2 text-fluid-body text-slate-200 hover:text-white"><ArrowLeft size="1em"/>{t("กลับไปยังการแข่งขัน")}</Link>
          <motion.h1 variants={variant} id="day-title" className="mt-2 text-fluid-title font-black">{t(service.name)}</motion.h1>
          <motion.p variants={variant} className="mt-5 max-w-xl text-fluid-lead text-slate-200">{t(service.summary)}</motion.p>
          <motion.div variants={variant} className="mt-7 flex flex-wrap gap-3"><a href="#inquiry" onClick={jump} className={primary}>{t("คุยกับเราเรื่องจัดการแข่งขัน")}<ArrowRight size="1em"/></a><a href="#gallery" onClick={jump} className={secondary}>{t("ดูภาพกิจกรรม")}</a></motion.div>
        </div>
        <motion.div onPointerMove={tilt} onPointerLeave={()=>{rx.set(0);ry.set(0);}} style={reduce?undefined:{rotateX:rx,rotateY:ry,transformPerspective:1000}}
          variants={reduce?undefined:{hidden:{clipPath:"inset(0 100% 0 0 round 1rem)"},show:{clipPath:"inset(0 0% 0 0 round 1rem)",transition:{duration:.8}}}}
          className={scene.frame+" aspect-[4/3] overflow-hidden lg:col-span-7"}>
          <Image priority unoptimized fill src={photo("14.jpg")} alt={t("แสงไฟสองข้างสนาม")} className="object-cover"/>
        </motion.div>
      </motion.div>
    </section>

    <div className={scene.area}>
      <nav aria-label={t("เราจะให้อะไรกับคุณ")} className={scene.rail+" border-y border-white/10"}>
        <div ref={rail} className={container+" "+scene.track}>
          {offerings.map((s,i)=><a href={"#stage-"+number(i)} onClick={jump} key={s.label} aria-current={active===i?"step":undefined}
            className={"inline-flex items-center justify-center gap-2 px-3 text-fluid-body "+(active===i?"text-white":"text-slate-400")}><span className={label}>{number(i)}</span>{t(s.label)}</a>)}
        </div>
        <motion.div aria-hidden style={{scaleX:scrollYProgress}} className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-[#b89af8]"/>
      </nav>
      <section aria-labelledby="offerings-heading" className={container+" py-14 lg:py-20"}>
        <h2 id="offerings-heading" className="mb-8 text-fluid-h2 font-black">{t("เราจะให้อะไรกับคุณ")}</h2>
        <div ref={timeline} className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="space-y-8 lg:col-span-5 lg:space-y-0">{offerings.map((s,i)=><article key={s.label} id={"stage-"+number(i)} data-stage={i} className={scene.step+" overflow-hidden rounded-2xl border border-white/10 bg-white/[.04] lg:rounded-none lg:border-0 lg:bg-transparent"}>
            <div className="relative aspect-[4/3] lg:hidden"><Image unoptimized fill src={s.image} alt={t(s.alt)} className={"showFullImage" in s ? "object-contain" : "object-cover"}/><span hidden={"showFullImage" in s} className={label+" absolute left-3 top-3 rounded bg-[rgb(10,4,24)] px-2 py-1"}>{number(i)}</span></div>
            <motion.div {...entrance} className={(active!==i?scene.quiet:"")+" p-6 transition-opacity duration-300 lg:p-0"}>
              <motion.span aria-hidden variants={variant} className={hud.className+" "+scene.number+" text-fluid-display font-bold"}>{number(i)}</motion.span>
              <motion.h3 variants={variant} className="mt-2 text-fluid-h3 font-black">{t(s.title)}</motion.h3><motion.p variants={variant} className="mt-4 text-fluid-body-lg text-slate-200">{t(s.text)}</motion.p>
            </motion.div>
          </article>)}</div>
          <div className={scene.panel+" "+scene.frame+" hidden overflow-hidden lg:col-span-7 lg:block"}>
            <AnimatePresence initial={false}><motion.div key={active} initial={reduce?false:{opacity:0,scale:1.04}} animate={{opacity:1,scale:1}} exit={{opacity:0}} transition={{duration:reduce?0:.5}} className="absolute inset-0 bottom-14">
              <Image unoptimized fill src={stage.image} alt={t(stage.alt)} className={"showFullImage" in stage ? "object-contain" : "object-cover"}/>
            </motion.div></AnimatePresence>
            <div className="absolute inset-x-0 bottom-0 flex h-14 items-center justify-between px-5"><span className={label}>{number(active)} / 06</span><div className="flex">{offerings.map((s,i)=><a key={s.label} href={"#stage-"+number(i)} onClick={jump} aria-label={t(s.title)} aria-current={i===active?"step":undefined} className="grid size-11 place-items-center"><span className={"h-1 rounded-full "+(active===i?"w-6 bg-[#b89af8]":"w-2 bg-white/30")}/></a>)}</div></div>
          </div>
        </div>
      </section>
    </div>
    <Divider/>
    <section id="gallery" aria-labelledby="gallery-heading" className={container+" py-14 lg:py-20"}>
      <h2 id="gallery-heading" className="mb-8 text-fluid-h2 font-black">{t("ภาพกิจกรรม")}</h2>
      <div data-expanded={expanded} className={scene.tiles+" grid-cols-2 gap-3 md:grid-cols-4 xl:grid-cols-6"}>
        {gallery.slice(0,expanded?gallery.length:12).map((p,i)=><motion.button key={p.image} type="button" aria-label={t("ดูภาพขยาย")+" · "+t(p.alt)} initial={reduce?false:{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={viewport} transition={{duration:reduce?0:.8,delay:reduce?0:i%3*.1}}
          onClick={e=>{trigger.current=e.currentTarget;setSlide(i);}} className={"group relative overflow-hidden rounded-xl ring-1 ring-white/10 hover:ring-[#b89af8] focus-visible:ring-[#b89af8] "+(i===0?"col-span-2 row-span-2":p.width/p.height>=1.4?"col-span-2":"")}>
          <Image unoptimized src={p.image} fill alt={t(p.alt)} sizes="(min-width:1280px) 26rem, (min-width:768px) 50vw, 100vw" className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105 motion-safe:group-focus-visible:scale-105"/>
          <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-t from-[rgb(10,4,24)] to-transparent px-4 pt-10 pb-3 text-left text-fluid-body opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">{t(p.alt)}<Maximize2 size="1em"/></span>
        </motion.button>)}
      </div>
      {!expanded && <button type="button" onClick={()=>setExpanded(true)} className={secondary+" mt-6"}>{t("ดูภาพเพิ่มเติม")}<ArrowDown size="1em"/></button>}
    </section>

    <Divider/>
    <section id="inquiry" ref={inquiry} className={copyWidth+" py-14 lg:py-20"}>
      <motion.div {...entrance} className={scene.inquiry+" rounded-2xl p-6 md:p-12"}>
        <motion.h2 variants={variant} className="text-fluid-h2 font-black">{t("คุยกับเราเรื่องจัดการแข่งขัน")}</motion.h2>
        <p className="mt-4 max-w-2xl text-fluid-body-lg text-slate-200">{t(service.inquiry)}</p>
        <ul className="my-6 flex flex-wrap gap-2">{chips.map(([name,Icon])=><li key={name} className="flex items-center gap-2 rounded-md border border-white/10 px-3 py-2 text-fluid-body"><Icon size="1em" color="#b89af8"/>{t(name)}</li>)}</ul>
        <div className="flex flex-wrap gap-3"><a className={primary} href={contact.line}><MessageCircle size="1em"/>LINE</a><a className={secondary} href={"mailto:"+contact.email}><Mail size="1em"/>{t("อีเมล")}</a><button type="button" onClick={copy} className={secondary}><Copy size="1em"/>{t("คัดลอกข้อความสอบถาม")}</button>{phone&&<a href={"tel:"+phone} className={secondary}><Phone size="1em"/>{phone}</a>}</div>
        {manual&&<textarea className="mt-4 w-full rounded border border-white/20 p-3" aria-label={t("ข้อความสอบถาม")} readOnly rows={5} value={template} onFocus={e=>e.currentTarget.select()}/>}
        <span role="status" className={notice?"mt-3 block text-fluid-body text-[#b89af8]":"sr-only"}>{notice?t(notice):""}</span>
      </motion.div>
    </section>
    {pastHero&&!inInquiry&&slide===null&&<div className={scene.float}><a href="#inquiry" onClick={jump} className={primary}>{t("คุยกับเราเรื่องจัดการแข่งขัน")}<ArrowRight size="1em"/></a></div>}
    <CompetitionLightbox unoptimized photos={gallery} index={slide} select={setSlide} trigger={trigger} label="ภาพกิจกรรม"/>
  </main></MotionConfig>;
}
