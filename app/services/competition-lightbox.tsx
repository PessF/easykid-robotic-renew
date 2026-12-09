"use client";

import { useEffect, useRef, type RefObject } from "react";
import Image from "@/app/components/loading-image";
import { getImageProps } from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useLanguage } from "@/app/components/language";

type Photo = { image: string; alt: string; title?: string };
function warmImage(src: string, sizes: string, unoptimized: boolean) {
  const { props } = getImageProps({ src, alt: "", fill: true, sizes, unoptimized });
  const image = new window.Image();
  image.sizes = sizes;
  image.srcset = props.srcSet ?? "";
  image.src = props.src;
}

export function CompetitionLightbox({ photos, index, select, trigger, label, unoptimized = false, showCaption = true }: {
  photos: readonly Photo[]; index: number | null; select: (index: number | null) => void;
  trigger: RefObject<HTMLButtonElement | null>; label: string; unoptimized?: boolean; showCaption?: boolean;
}) {
  const { t } = useLanguage();
  const ref = useRef<HTMLDialogElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const opened = index !== null;
  const sizes = "(min-width:1024px) 90vh, 100vw";
  useEffect(() => {
    if (!opened || !ref.current) return;
    const dialog = ref.current, previous = document.body.style.overflow, button = trigger.current;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => { dialog.close(); document.body.style.overflow = previous; button?.focus({preventScroll:true}); };
  }, [opened, trigger]);
  useEffect(() => {
    if (index === null) return;
    for (const delta of [-1, 1]) warmImage(photos[(index + delta + photos.length) % photos.length].image, sizes, unoptimized);
  }, [index, photos, unoptimized]);
  const turn = (by: number) => select(((index ?? 0) + by + photos.length) % photos.length);
  const current = index === null ? null : photos[index];
  const control = "inline-grid size-11 place-items-center rounded-md focus-visible:outline-2";
  return <dialog ref={ref} aria-label={t(label)} onCancel={()=>select(null)} onClick={e=>{if(e.target===e.currentTarget) select(null);}}
    onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();turn(e.key==="ArrowLeft"?-1:1);}}}
    className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-3 text-white open:flex open:flex-col open:items-center open:justify-center backdrop:bg-black/90">
    {current && <><div className="flex w-full max-w-4xl items-center justify-between gap-2"><span className="text-fluid-body">{(index ?? 0)+1} / {photos.length}{showCaption && (" · " + t(current.title ?? current.alt))}</span>
      <div className="flex"><button className={control} onClick={()=>turn(-1)} aria-label={t("ภาพก่อนหน้า")}><ChevronLeft /></button><button className={control} onClick={()=>turn(1)} aria-label={t("ภาพถัดไป")}><ChevronRight /></button><button className={control} onClick={()=>select(null)} aria-label={t("ปิด")}><X /></button></div></div>
      <Image unoptimized={unoptimized} src={current.image} alt={t(current.alt)} width={2048} height={2048} sizes={sizes} draggable={false}
        onPointerDown={e=>{if(e.pointerType==="touch"){start.current={x:e.clientX,y:e.clientY};e.currentTarget.setPointerCapture(e.pointerId);}}}
        onPointerCancel={()=>{start.current=null;}} onPointerUp={e=>{const p=start.current;start.current=null;if(!p)return;const dx=e.clientX-p.x;if(Math.abs(dx)>50 && Math.abs(dx)>Math.abs(e.clientY-p.y))turn(dx<0?1:-1);}}
        className="max-h-[min(85dvh,calc(100dvh-5rem))] w-auto touch-pan-y object-contain" /></>}
  </dialog>;
}
