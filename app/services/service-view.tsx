"use client";

import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Bot, CheckCircle2, Flag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { services, type Service } from "@/src/data/services";

export function Services() {
  const reduce = useReducedMotion();
  return (
    <MotionConfig reducedMotion="user">
      <section id="services" aria-labelledby="services-heading" className="relative isolate overflow-hidden scroll-mt-24 bg-white px-4 py-20">
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 top-10 -z-10 h-80 w-80 rounded-full bg-[#78bcaa18] blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -left-12 bottom-12 -z-10 h-80 w-80 rounded-full bg-[#878cf614] blur-3xl" />
        <header className="text-center mb-16 space-y-4">
          <span className="inline-block rounded-full border border-[#78bcaa55] bg-[#78bcaa18] px-4 py-1.5 text-sm font-bold text-teal-800">สำหรับโรงเรียนและองค์กร</span>
          <h2 id="services-heading" className="text-4xl md:text-5xl font-black text-slate-800">กิจกรรม<span className="text-[#78bcaa]">หุ่นยนต์</span></h2>
          <div aria-hidden="true" className="w-24 h-1.5 mx-auto rounded-full bg-[#78bcaa]" />
        </header>
        <div className="max-w-5xl mx-auto grid gap-8 md:grid-cols-2">
          {services.map((service, i) => {
            const Icon = service.slug === "competitions" ? Flag : Bot;
            return (
              <motion.div key={service.slug} initial={{ y: reduce ? 0 : 20 }} whileInView={{ y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.35, delay: i * 0.06 }}
                whileHover={reduce ? undefined : { y: -12 }}>
                <Link href={'/services/' + service.slug} aria-label={'ดูรายละเอียด ' + service.name}
                  className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl transition-shadow hover:shadow-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
                  <div className="relative aspect-video overflow-hidden">
                    <Image fill sizes="(min-width: 1024px) 496px, (min-width: 768px) 50vw, 100vw" src={service.image} alt={service.alt}
                      className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-105" />
                    <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black/40 via-transparent to-transparent" />
                    <span lang="en" className="absolute bottom-4 left-5 rounded-full bg-slate-900/80 px-3 py-1 text-xs font-bold tracking-wide text-white">{service.english}</span>
                    <span className="absolute right-4 top-4 grid size-11 place-items-center rounded-2xl text-slate-900 shadow-md" style={{ backgroundColor: service.accent }}><Icon aria-hidden size={22} /></span>
                  </div>
                  <div className="flex-1 p-6 md:p-8">
                    <h3 className="text-2xl font-black text-slate-800">{service.name}</h3>
                    <p className="mt-3 leading-7 text-slate-600">{service.summary}</p>
                    <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5">
                      {service.details.slice(0, 3).map(([title]) => (
                        <li key={title} className="flex items-center gap-3 text-slate-700">
                          <CheckCircle2 aria-hidden size={18} className="shrink-0" style={{ color: service.accent }} />{title}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <span className="flex w-full items-center justify-center gap-2 py-4 text-lg font-bold text-white" style={{ backgroundColor: service.accent, textShadow: "0 1px 3px #0009" }}>
                    ดูรายละเอียดกิจกรรม <ArrowRight aria-hidden size={18} />
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>
    </MotionConfig>
  );
}

export function ServiceDetail({service}:{service:Service}) {
  const reduce = useReducedMotion();
  return <MotionConfig reducedMotion="user"><main className="bg-white text-slate-900">
    <div className="bg-slate-900 px-5 pb-12 pt-28 text-white md:pb-16 md:pt-36">
      <div className="mx-auto max-w-6xl">
        <Link href="/#services" className="mb-7 inline-flex items-center gap-2 text-sm text-slate-200 hover:underline"><ArrowLeft size={16}/> กลับไปดูบริการ</Link>
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <motion.div initial={{x:reduce?0:-16}} animate={{x:0}} transition={{duration:0.45}}>
            <p lang="en" className="mb-4 text-sm font-bold uppercase tracking-[0.12em]" style={{color:service.accent}}>{service.english}</p>
            <h1 className="text-4xl font-black leading-tight md:text-5xl">{service.name}</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-200">{service.summary}</p>
          </motion.div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border-b-4" style={{borderColor:service.accent}}>
            <Image priority fill sizes="(min-width:768px) 50vw, 100vw" src={service.image} alt={service.alt} className="object-cover"/>
          </div>
        </div>
      </div>
    </div>
    <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
      <h2 className="mb-8 text-3xl font-bold">{service.heading}</h2>
      <div className="grid gap-7 md:grid-cols-3">{service.details.map(([title,text],i)=><motion.article key={title} initial={{y:reduce?0:12}} whileInView={{y:0}} viewport={{once:true}} transition={{delay:i*0.06}} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md">
        <span className="mb-4 inline-grid size-11 place-items-center rounded-xl bg-slate-900 text-lg font-black tabular-nums" style={{color:service.accent}}>{String(i + 1).padStart(2, "0")}</span>
        <h3 className="mb-2 text-xl font-bold">{title}</h3><p className="leading-7 text-slate-600">{text}</p>
      </motion.article>)}</div>
      <aside className="mt-12 flex flex-col gap-6 rounded-3xl border-l-4 bg-slate-900 p-6 text-white shadow-xl md:flex-row md:items-center md:justify-between md:p-8" style={{borderColor:service.accent}}>
        <p className="max-w-xl leading-7">{service.inquiry}</p><Link href="/#contact" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-6 py-3 font-bold text-slate-900 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4" style={{backgroundColor:service.accent}}>{service.cta}<ArrowUpRight size={18}/></Link>
      </aside>
    </div>
  </main></MotionConfig>;
}
