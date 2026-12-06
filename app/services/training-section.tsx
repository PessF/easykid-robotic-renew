"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/app/components/language";
import type { Service } from "@/src/data/services";
import { CompetitionLightbox } from "./competition-lightbox";
import styles from "./training-section.module.css";

import { photos } from "./training-photos";
import { TrainingTrails } from "./training-trails";

const tiles = [
  { index: 0, layout: "col-span-2 aspect-[4/3] lg:col-span-8 lg:col-start-1 lg:row-start-1 lg:aspect-square", sizes: "(min-width:1152px) 400px, (min-width:1024px) 36vw, calc(100vw - 3rem)" },
  { index: 3, layout: "aspect-[4/3] lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:mt-8 lg:aspect-[3/4]", sizes: "(min-width:1152px) 196px, (min-width:1024px) 18vw, 44vw" },
  { index: 4, layout: "aspect-square lg:col-span-3 lg:col-start-2 lg:row-start-2 lg:mt-5 lg:aspect-[3/4]", sizes: "(min-width:1152px) 145px, (min-width:1024px) 14vw, 44vw" },
  { index: 5, layout: "aspect-square lg:col-span-5 lg:col-start-5 lg:row-start-2 lg:aspect-square", sizes: "(min-width:1152px) 250px, (min-width:1024px) 23vw, 44vw" },
  { index: 6, layout: "aspect-[4/3] lg:col-span-3 lg:col-start-10 lg:row-start-2 lg:mt-8 lg:aspect-square", sizes: "(min-width:1152px) 145px, (min-width:1024px) 14vw, 44vw" },
] as const;

const ease = [0.22, 1, 0.36, 1] as const;

export default function TrainingSection({ service }: { service: Service }) {
  const { locale, t } = useLanguage();
  const section = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const inView = useInView(section);
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [finePointer, setFinePointer] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [index, select] = useState<number | null>(null);
  const [frame, setFrame] = useState(0);
  const playing = inView && visible && !reduced && index === null;
  const hoverEnabled = finePointer && !reduced;
  useEffect(() => {
    const query = window.matchMedia("(hover:hover) and (pointer:fine)");
    const sync = () => {
      setVisible(!document.hidden);
      setFinePointer(query.matches);
    };
    sync();
    document.addEventListener("visibilitychange", sync);
    query.addEventListener("change", sync);
    return () => {
      document.removeEventListener("visibilitychange", sync);
      query.removeEventListener("change", sync);
    };
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setFrame(value => (value + 1) % 3), 5000);
    return () => window.clearInterval(timer);
  }, [playing]);

  const heading = service.slug + "-heading";
  return (
    <section ref={section} id={service.slug} aria-labelledby={heading} className="relative isolate scroll-mt-24 bg-[#eff6f3] text-slate-900">
      <TrainingTrails paused={index !== null} />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:py-24 lg:min-h-[60rem] lg:grid-cols-12 lg:gap-10">
        <motion.div initial={reduced ? false : { opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: .55, ease }} className="lg:col-span-4">
          <p lang="en" className="text-fluid-label font-bold uppercase tracking-[.12em] text-teal-800">{service.english}</p>
          <h3 id={heading} className="mt-2 text-balance text-fluid-title font-black">{t(service.name)}</h3>
          <p className="mt-5 max-w-xl text-pretty text-fluid-body text-slate-700">{t(service.summary)}</p>
          <Link href={`/services/${service.slug}`} aria-labelledby={`workshop-link ${heading}`}
            className="mt-7 inline-flex min-h-12 items-center justify-center gap-3 rounded-md bg-teal-800 px-6 py-3 font-bold text-white transition-colors hover:bg-teal-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-800">
            <span id="workshop-link">{locale === "th" ? t("รายละเอียดเพิ่มเติม") : t("ดูรายละเอียด")}</span><ArrowRight size="1.125em" aria-hidden />
          </Link>
          <ol className="mt-7 max-w-xl">
            {service.details.map(([title], i) => (
              <li key={title} className="relative flex items-baseline gap-4 py-3">
                <motion.span aria-hidden initial={reduced ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }} transition={{ duration: .5, delay: i * .08, ease }}
                  className="absolute inset-x-0 top-0 origin-left border-t border-slate-300" />
                <span aria-hidden className="text-fluid-label font-bold tabular-nums text-teal-800">0{i + 1}</span>
                <span className="text-fluid-body font-semibold">{t(title)}</span>
              </li>
            ))}
          </ol>
        </motion.div>
        <div className="relative isolate grid grid-cols-2 items-start gap-3 lg:col-span-8 lg:grid-cols-12">
          {tiles.map((tile, i) => {
            const lead = i === 0;
            const photoIndex = lead && !reduced ? frame : tile.index;
            const photo = photos[photoIndex];
            const hovered = hoverEnabled && hoveredIndex === i;
            return (
              <motion.div key={tile.index} initial={reduced ? false : { opacity: 0, y: 24, scale: .97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true }}
                transition={{ duration: .55, delay: i * .08, ease }}
                className={`relative ${tile.layout} ${hovered ? "z-10" : ""}`}>
                <motion.button type="button" aria-haspopup="dialog" aria-label={t("ดูภาพขยาย") + " · " + t(photo.alt)}
                  onPointerEnter={() => { if (hoverEnabled) setHoveredIndex(i); }} onPointerLeave={() => setHoveredIndex(null)}
                  onClick={event => { trigger.current = event.currentTarget; setHoveredIndex(null); select(photoIndex); }}
                  animate={{ y: hovered ? -6 : 0, opacity: hoverEnabled && hoveredIndex !== null && !hovered ? .75 : 1 }}
                  transition={{ duration: reduced ? 0 : .25, ease }}
                  className={`relative block size-full min-h-11 cursor-zoom-in overflow-hidden rounded-3xl bg-slate-200 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-800 ${hovered ? "shadow-xl" : "shadow-md"}`}>
                  <motion.span className="absolute inset-0" animate={{ scale: hovered ? 1.05 : 1 }} transition={{ duration: reduced ? 0 : .7, ease }}>
                    <AnimatePresence initial={false}>
                      <motion.span key={photo.image} className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        transition={{ duration: reduced ? 0 : .7 }}>
                        <Image unoptimized fill src={photo.image} alt={t(photo.alt)} sizes={tile.sizes}
                          className={`object-cover ${lead ? styles.living : ""}`} style={{ animationPlayState: playing ? "running" : "paused" }} />
                      </motion.span>
                    </AnimatePresence>
                  </motion.span>
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </div>
      <CompetitionLightbox unoptimized showCaption={false} photos={photos} index={index} select={select} trigger={trigger} label={service.name} />
    </section>
  );
}
