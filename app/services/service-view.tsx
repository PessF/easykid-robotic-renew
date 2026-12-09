"use client";

import { TrainingGallery } from "./training-gallery";
import { TrainingTrails } from "./training-trails";
import { photos as trainingPhotos } from "./training-photos";
import trainingStyles from "./training-section.module.css";
import TrainingSection from "./training-section";
import CompetitionSection from "./competition-section";
import { useLanguage } from "@/app/components/language";

import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, ClipboardList, Flag,
  Gamepad2, Users, Wrench, Timer, type LucideIcon,
} from "lucide-react";
import Image from "@/app/components/loading-image";
import Link from "next/link";
import { services, type Service } from "@/src/data/services";

const detailIcons = {
  "โจทย์และกติกา": ClipboardList,
  "สนามและรอบแข่งขัน": Flag,
  "ตัวอย่างกิจกรรม": Gamepad2,
  "เลือกระดับของกลุ่ม": Users,
  "ลงมือสร้างและทดลอง": Wrench,
  "เลือกโจทย์ให้พอดีกับเวลา": Timer,
} satisfies Record<Service["details"][number][0], LucideIcon>;

export function CompetitionBackdrop() {
  return (
    <div aria-hidden="true" className="absolute inset-0 bg-black">
      <Image src="/pictures/services/eskc2026.webp" alt="" fill sizes="100vw"
        className="object-cover object-[50%_72%]" />
      <div className="absolute inset-0 bg-black/70" />
    </div>
  );
}

export function Services() {
  const { locale, t } = useLanguage();
  const reduce = useReducedMotion();
  const detailsLabel = locale === "th" ? "รายละเอียดเพิ่มเติม" : t("ดูรายละเอียด");
  const linkStyle = "inline-flex min-h-12 items-center justify-center gap-3 rounded-md px-6 py-3 font-bold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-4";
  return (
    <MotionConfig reducedMotion="user">
      <section id="services" aria-label={locale === "th" ? "บริการ" : "Services"} className="scroll-mt-24 bg-white">

        {services.map(service => {
          const competition = service.slug === "competitions";
          if (competition) return <CompetitionSection key={service.slug} service={service} />;
          if (String(service.slug) === "workshops") return <TrainingSection key={service.slug} service={service} />;
          const headingId = service.slug + "-heading";
          return (
            <section key={service.slug} id={service.slug} aria-labelledby={headingId}
              className={competition ? "relative isolate overflow-hidden bg-black text-white" : "bg-[#eff6f3] text-slate-900"}>
              {competition && <CompetitionBackdrop />}
              <div className={competition
                ? "relative mx-auto flex min-h-[26rem] max-w-6xl items-center justify-center px-6 py-20 text-center md:min-h-[32rem]"
                : "mx-auto grid max-w-6xl items-center gap-8 px-6 py-12 md:grid-cols-2 md:gap-16 md:py-20"}>
                <motion.div initial={false} whileInView={reduce ? undefined : { y: [10, 0] }}
                  viewport={{ once: true }} transition={{ duration: 0.35 }}
                  className={competition ? "mx-auto max-w-2xl" : "max-w-xl"}>
                  <h3 id={headingId} className="text-balance text-fluid-title font-black">
                    {t(service.name)}
                  </h3>
                  <p className={competition ? "mx-auto mt-5 max-w-xl text-fluid-body text-white text-pretty" : "mt-5 text-fluid-body text-slate-700 text-pretty"}>
                    {t(service.summary)}
                  </p>
                  <Link href={`/services/${service.slug}`} aria-labelledby={`${service.slug}-cta ${headingId}`}
                    className={`${linkStyle} mt-7 ${competition ? "bg-violet-700 hover:bg-violet-600" : "bg-teal-800 hover:bg-teal-900"}`}>
                    <span id={service.slug + "-cta"}>{detailsLabel}</span><ArrowRight aria-hidden size="1.125em" />
                  </Link>
                </motion.div>
                {!competition && (
                  <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                    <Image src={service.image} alt={t(service.alt)} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </section>
    </MotionConfig>
  );
}

export function ServiceDetail({service}:{service:Service}) {
  const { locale, t } = useLanguage();
  const reduce = useReducedMotion();
  return <MotionConfig reducedMotion="user"><main className="bg-white text-slate-900">
    <div className="relative isolate overflow-hidden bg-slate-900 px-5 pb-12 pt-28 text-white md:pb-16 md:pt-36">
      {service.slug === "competitions" && <CompetitionBackdrop />}
      {service.slug === "workshops" && <TrainingTrails dark />}
      <div className="relative mx-auto max-w-6xl">
        <Link href="/#services" className="mb-7 inline-flex items-center gap-2 text-fluid-body text-slate-200 hover:underline"><ArrowLeft size="1em"/> {t("กลับไปยังบริการสำหรับโรงเรียนและองค์กร")}</Link>
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <motion.div initial={{x:reduce?0:-16}} animate={{x:0}} transition={{duration:0.45}}>
            {locale === "th" && <p lang="en" className="mb-4 text-fluid-label font-bold uppercase tracking-[0.12em] text-pretty" style={{color:service.accent}}>{service.english}</p>}
            <h1 className="text-fluid-title font-black text-balance">{t(service.name)}</h1>
            <p className="mt-5 max-w-xl text-fluid-lead text-slate-200 text-pretty">{t(service.summary)}</p>
          </motion.div>
          {service.slug === "workshops" ? (
            <div className={trainingStyles.deck}>
              {[trainingPhotos[0], trainingPhotos[3], service].map((card, i) => (
                <div key={card.image} className={trainingStyles.photoCard}>
                  <Image fill priority={i === 2} unoptimized src={card.image} alt={t(card.alt)}
                    sizes="(min-width: 1152px) 300px, (min-width: 768px) 26vw, 52vw"
                    className="rounded-xl object-cover" />
                </div>
              ))}
            </div>
          ) : (
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border-b-4" style={{borderColor:service.accent}}>
            <Image priority fill sizes="(min-width:768px) 50vw, 100vw" src={service.image} alt={t(service.alt)} className="object-cover"/>
          </div>
          )}
        </div>
      </div>
    </div>
    <div className="mx-auto max-w-6xl px-5 py-14 md:py-20">
      <h2 className="mb-8 text-fluid-h4 font-black text-balance">{t(service.heading)}</h2>
      <div className="grid gap-7 md:grid-cols-3">
        {service.details.map(([title, text], i) => {
          const Icon = detailIcons[title];
          return (
            <motion.article key={title} initial={{ y: reduce ? 0 : 12 }} whileInView={{ y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              className="border-t-2 pt-5" style={{ borderColor: service.accent }}>
              <Icon aria-hidden="true" size={28} color={service.accent} className="mb-3" />
              <h3 className="mb-2 text-fluid-card font-bold text-balance">{t(title)}</h3>
              <p className="text-fluid-body text-slate-600">{t(text)}</p>
            </motion.article>
          );
        })}
      </div>
      {service.slug === "workshops" && <TrainingGallery />}
      <aside className="mt-12 flex flex-col gap-6 rounded-3xl border-l-4 bg-slate-50 p-6 text-slate-800 md:flex-row md:items-center md:justify-between md:p-8" style={{borderColor:service.accent}}>
        <p className="max-w-xl text-fluid-body">{t(service.inquiry)}</p><Link href="/#contact" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md px-6 py-3 font-bold text-slate-900 hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-4" style={{backgroundColor:service.accent}}>{t(service.cta)}<ArrowUpRight size="1.125em"/></Link>
      </aside>
    </div>
  </main></MotionConfig>;
}
