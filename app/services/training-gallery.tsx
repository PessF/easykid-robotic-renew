"use client";

import { useRef, useState } from "react";
import Image from "@/app/components/loading-image";
import { useLanguage } from "@/app/components/language";
import { CompetitionLightbox } from "./competition-lightbox";
import { photos } from "./training-photos";

export function TrainingGallery() {
  const { t } = useLanguage();
  const [index, select] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <section aria-labelledby="service-gallery" className="mt-12">
      <h2 id="service-gallery" className="mb-5 text-fluid-h4 font-black">{t("ภาพกิจกรรม")}</h2>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {photos.slice(0, expanded ? photos.length : 5).map((photo, i) => (
          <button key={photo.image} type="button" aria-haspopup="dialog" aria-label={t("ดูภาพขยาย") + " · " + t(photo.alt)}
            onClick={event => { trigger.current = event.currentTarget; select(i); }}
            className={`relative overflow-hidden rounded-2xl bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-800 ${i === 0 ? "col-span-2 aspect-[4/3] md:row-span-2 md:aspect-auto" : "aspect-[4/3]"}`}>
            <Image unoptimized fill src={photo.image} alt={t(photo.alt)} sizes={i === 0 ? "(min-width:768px) 50vw, 100vw" : "(min-width:768px) 25vw, 50vw"} className="object-cover" />
          </button>
        ))}
      </div>
      {!expanded && <button type="button" onClick={() => setExpanded(true)}
        className="mt-5 min-h-11 rounded-md border border-teal-800 px-5 py-2 font-bold text-teal-800 hover:bg-teal-50 focus-visible:outline-2">{t("ดูภาพเพิ่มเติม")}</button>}
      <CompetitionLightbox photos={photos} index={index} select={select} trigger={trigger} label="ภาพกิจกรรม" unoptimized showCaption={false} />
    </section>
  );
}
