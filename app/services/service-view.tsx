"use client";

import { useLanguage } from "@/app/components/language";

import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, ClipboardList, Flag,
  Gamepad2, Users, Wrench, Timer, type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { services, type Service } from "@/src/data/services";

const MotionLink = motion.create(Link);

const detailIcons = {
  "โจทย์และกติกา": ClipboardList,
  "สนามและรอบแข่งขัน": Flag,
  "ตัวอย่างกิจกรรม": Gamepad2,
  "เลือกระดับของกลุ่ม": Users,
  "ลงมือสร้างและทดลอง": Wrench,
  "เลือกโจทย์ให้พอดีกับเวลา": Timer,
} satisfies Record<Service["details"][number][0], LucideIcon>;

export function Services() {
  const { locale, t } = useLanguage();
  const reduce = useReducedMotion();
  return (
    <MotionConfig reducedMotion="user">
      <section id="services" aria-labelledby="services-heading" className="scroll-mt-24 bg-white px-4 py-20">
        <motion.header initial={reduce ? false : {opacity: 0, y: 20}} whileInView={{opacity: 1, y: 0}} viewport={{once: true}} className="mb-16 space-y-4 text-center">
          <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">{t("สำหรับโรงเรียนและองค์กร")}</span>
          <h2 id="services-heading" className="text-4xl md:text-5xl font-black text-slate-800">
            {locale === "th" ? "การแข่งขัน" : "COMPETITIONS "}
            <span className="text-[#78bcaa]">{locale === "th" ? "และอบรม" : "& WORKSHOPS"}</span>
          </h2>
          <div aria-hidden="true" className="mx-auto h-1.5 w-24 rounded-full bg-[#78bcaa]" />
          <p className="mx-auto max-w-2xl text-base leading-7 text-slate-600">{t("การแข่งขันและการอบรมหุ่นยนต์สำหรับโรงเรียนและองค์กร")}</p>
        </motion.header>
        <div className="max-w-5xl mx-auto grid gap-8 md:grid-cols-2">
          {services.map((service, idx) => (
            <MotionLink initial={reduce ? false : {opacity: 0, y: 24}} whileInView={{opacity: 1, y: 0, transition: {delay: idx * 0.1, duration: 0.35}}} viewport={{once: true}} whileHover={reduce ? undefined : { y: -12 }} transition={{ duration: 0.3, ease: "easeOut" }}
                key={service.slug} href={'/services/' + service.slug} aria-label={t("ดูรายละเอียด") + " " + t(service.name)}
                style={{ "--service-band": `color-mix(in srgb, ${service.accent} 60%, #0f172a)` } as React.CSSProperties}
                className="flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl hover:shadow-2xl transition-shadow duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600">
                <div className="relative aspect-video overflow-hidden">
                  <Image fill sizes="(min-width: 1024px) 496px, (min-width: 768px) 50vw, 100vw" src={service.image} alt={t(service.alt)}
                    className="object-cover" />
                  <h3 className="absolute inset-x-0 bottom-0 bg-(--service-band) px-5 py-2 text-xl font-black text-white">{t(service.name)}</h3>
                </div>
                <div className="grow p-6 md:p-8">
                  {locale === "th" && <p lang="en" className="text-lg font-bold" style={{color: `color-mix(in srgb, ${service.accent} 57%, #0f172a)`}}>{service.english}</p>}
                  <p className="mt-3 leading-7 text-slate-600">{t(service.summary)}</p>
                  <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5">
                    {service.details.slice(0, 3).map(([title]) => (
                      <li key={title} className="flex items-center gap-3 text-slate-700">
                        <CheckCircle2 aria-hidden size={18} className="shrink-0" style={{ color: service.accent }} />{t(title)}
                      </li>
                    ))}
                    </ul>
                  </div>
                  <span className="flex w-full items-center justify-center gap-2 bg-(--service-band) py-4 text-lg font-bold text-white">
                    {locale === "th" ? "รายละเอียดเพิ่มเติม" : t("ดูรายละเอียด")} <ArrowRight aria-hidden size={18} />
                  </span>
            </MotionLink>
          ))}
        </div>
      </section>
    </MotionConfig>
  );
}

export function ServiceDetail({service}:{service:Service}) {
  const { locale, t } = useLanguage();
  const reduce = useReducedMotion();
  return <MotionConfig reducedMotion="user"><main className="bg-white text-slate-900">
    <div className="bg-slate-900 px-5 pb-12 pt-28 text-white md:pb-16 md:pt-36">
      <div className="mx-auto max-w-6xl">
        <Link href="/#services" className="mb-7 inline-flex items-center gap-2 text-sm text-slate-200 hover:underline"><ArrowLeft size={16}/> {t("กลับไปยังบริการสำหรับโรงเรียนและองค์กร")}</Link>
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <motion.div initial={{x:reduce?0:-16}} animate={{x:0}} transition={{duration:0.45}}>
            {locale === "th" && <p lang="en" className="mb-4 text-sm font-bold uppercase tracking-[0.12em]" style={{color:service.accent}}>{service.english}</p>}
            <h1 className="text-4xl font-black leading-tight md:text-5xl">{t(service.name)}</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-slate-200">{t(service.summary)}</p>
          </motion.div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border-b-4" style={{borderColor:service.accent}}>
            <Image priority fill sizes="(min-width:768px) 50vw, 100vw" src={service.image} alt={t(service.alt)} className="object-cover"/>
          </div>
        </div>
      </div>
    </div>
    <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
      <h2 className="mb-8 text-3xl font-black">{t(service.heading)}</h2>
      <div className="grid gap-7 md:grid-cols-3">
        {service.details.map(([title, text], i) => {
          const Icon = detailIcons[title];
          return (
            <motion.article key={title} initial={{ y: reduce ? 0 : 12 }} whileInView={{ y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              className="border-t-2 pt-5" style={{ borderColor: service.accent }}>
              <Icon aria-hidden="true" size={28} color={service.accent} className="mb-3" />
              <h3 className="mb-2 text-xl font-bold">{t(title)}</h3>
              <p className="leading-7 text-slate-600">{t(text)}</p>
            </motion.article>
          );
        })}
      </div>
      <section aria-labelledby="service-gallery" className="mt-12">
        <h2 id="service-gallery" className="mb-4 text-2xl font-black">{t("ภาพกิจกรรม")}</h2>
        <div className="grid min-h-36 place-items-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 text-sm text-slate-600">{t("พื้นที่สำหรับภาพกิจกรรม")}</div>
      </section>
      <aside className="mt-12 flex flex-col gap-6 rounded-3xl border-l-4 bg-slate-50 p-6 text-slate-800 md:flex-row md:items-center md:justify-between md:p-8" style={{borderColor:service.accent}}>
        <p className="max-w-xl leading-7">{t(service.inquiry)}</p><Link href="/#contact" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md px-6 py-3 font-bold text-slate-900 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4" style={{backgroundColor:service.accent}}>{t(service.cta)}<ArrowUpRight size={18}/></Link>
      </aside>
    </div>
  </main></MotionConfig>;
}
