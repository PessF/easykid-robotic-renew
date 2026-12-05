"use client";

import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Bot, Flag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { services, type Service } from "@/src/data/services";

export function Services() {
  const reduce = useReducedMotion();
  return <MotionConfig reducedMotion="user"><section id="services" aria-labelledby="services-heading" className="scroll-mt-24 bg-white px-5 py-20 md:py-24">
    <div className="mx-auto max-w-6xl">
      <div className="mb-9 flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
        <h2 id="services-heading" className="text-4xl font-black leading-tight text-slate-800 md:text-5xl">กิจกรรม<span className="text-[#488874]">หุ่นยนต์</span></h2>
        <span className="text-sm font-bold tracking-wide text-slate-600">สำหรับโรงเรียนและองค์กร</span>
      </div>
      <div className="grid gap-6 md:grid-cols-2">{services.map((service,i)=>{
        const Icon = i === 0 ? Flag : Bot;
        return <motion.div key={service.slug} initial={{ y: reduce ? 0 : 14 }} whileInView={{ y: 0 }} viewport={{once:true}} transition={{duration:0.45,delay:i*0.08}} whileHover={reduce ? undefined : {y:-4}}>
          <Link href={'/services/'+service.slug} className="group block h-full overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm outline-offset-4 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-blue-600">
            <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
              <Image fill sizes="(min-width: 768px) 50vw, 100vw" src={service.image} alt={service.alt} className="object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.035]" />
            </div>
            <div className="relative p-6 md:p-8">
              <div className="absolute -top-6 right-6 grid h-12 w-12 place-items-center rounded-2xl border-4 border-white text-slate-900" style={{background:service.accent}}><Icon aria-hidden size={20}/></div>
              <p lang="en" className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-slate-500">{service.english}</p>
              <h3 className="text-2xl font-bold text-slate-900 md:text-3xl">{service.name}</h3>
              <p className="mt-3 leading-7 text-slate-600">{service.summary}</p>
              <span className="mt-5 inline-flex items-center gap-2 font-bold text-slate-800">ดูรายละเอียด <ArrowRight aria-hidden size={17}/></span>
            </div>
          </Link></motion.div>;
      })}</div>
    </div>
  </section></MotionConfig>;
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
      <div className="grid gap-7 md:grid-cols-3">{service.details.map(([title,text],i)=><motion.article key={title} initial={{y:reduce?0:12}} whileInView={{y:0}} viewport={{once:true}} transition={{delay:i*0.06}} className="border-t-2 pt-4" style={{borderColor:service.accent}}>
        <h3 className="mb-2 text-xl font-bold">{title}</h3><p className="leading-7 text-slate-600">{text}</p>
      </motion.article>)}</div>
      <aside className="mt-12 flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-slate-50 p-6 md:p-8">
        <p className="max-w-xl leading-7">{service.inquiry}</p><Link href="/#contact" className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 font-bold text-white hover:bg-slate-700">{service.cta}<ArrowUpRight size={18}/></Link>
      </aside>
    </div>
  </main></MotionConfig>;
}
