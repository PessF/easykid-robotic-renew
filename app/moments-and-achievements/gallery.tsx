"use client";

import { useLanguage } from "@/app/components/language";
// เพิ่มการนำเข้า Suspense จาก react
import { useState, useEffect, Suspense } from "react";
import Image from "@/app/components/loading-image";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import type { Album, SubActivity, galleryCatalog, galleryHeadings } from '@/src/data/gallery';
import { Clock, ChevronRight, X } from "lucide-react";
import { ClassTab } from "./class";
import { RobotsTab } from "./robots";
import { PlaceTab } from "./place";
import { ActivitiesTab } from "./activities";
import { AchievementsTab } from "./achievements";

type TabType = keyof typeof galleryCatalog;

// 1. แยกโค้ดเดิมที่ใช้ useSearchParams มาไว้ในคอมโพเนนต์ย่อยนี้
type GalleryProps = { catalog: typeof galleryCatalog; headings: typeof galleryHeadings };

function MomentsContent({ catalog, headings }: GalleryProps) {
  const { locale, t } = useLanguage();
  const rewards = catalog.rewards;
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeTab, setActiveTab] = useState<TabType>(() => {
    const tab = searchParams.get("tab");
    return (["class", "robot", "station", "event", "rewards"].includes(tab ?? "") ? tab : "class") as TabType;
  });

  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab && ["class", "robot", "station", "event", "rewards"].includes(tab)) {
      setActiveTab(tab as TabType);
    }
  }, [searchParams]);
  const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null);
  const [selectedSub, setSelectedSub] = useState<SubActivity | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isExiting, setIsExiting] = useState(false);
  const [visibleRewardsCount, setVisibleRewardsCount] = useState(6);
  const [isMobileOpen, setIsMobileOpen] = useState(false);


  const handleBack = async () => {
    if (isExiting) return;
    setIsExiting(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    router.back();
  };

  const loadMoreRewards = () => {
    setVisibleRewardsCount((prev) => prev + 6);
  };

  const visibleRewards = rewards.slice(0, visibleRewardsCount);
  const hasMoreRewards = visibleRewardsCount < rewards.length;

  return (
    <div
      className={`bg-gray-50 min-h-screen pb-20 transition-opacity duration-500 ${isExiting ? "opacity-0" : "opacity-100"}`}
    >
      {/* Header & Navigation */}
      <div className="sticky top-0 z-30 bg-black/70 backdrop-blur-md border-b border-white/10">
        <div className="w-full px-4 lg:px-6 flex items-center justify-between h-20 md:h-24">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-white font-bold text-fluid-body hover:text-gray-300 transition-colors group shrink-0"
          >
            <ChevronRight className="rotate-180 size-[1.25em] group-hover:-translate-x-0.5 transition-transform" />
            {t("กลับหน้าหลัก")}
          </button>

          <div className="hidden md:flex items-center gap-0 lg:gap-1">
            {headings.map(({ key, en, th, hex }) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className="px-3 lg:px-4 py-2 whitespace-nowrap flex flex-col items-center"
              >
                <span
                  style={{ color: hex }}
                  className="text-fluid-body font-black tracking-wide"
                >
                  {locale === "th" ? th : en}
                </span>
              </button>
            ))}
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="p-2 rounded-md text-gray-300 hover:text-white hover:bg-white/10 transition-all"
              aria-label={t("Toggle menu")}
            >
              <motion.svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                animate={{ rotate: isMobileOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {isMobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </motion.svg>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileOpen && (
            <motion.div
              className="md:hidden bg-black/90 backdrop-blur-md border-b border-white/10 shadow-lg absolute top-full left-0 right-0 overflow-y-auto overscroll-contain max-h-[calc(100vh-5rem)]"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto", transition: { duration: 0.3, ease: "easeOut" } }}
              exit={{ opacity: 0, height: 0, transition: { duration: 0.25, ease: "easeIn" } }}
            >
              <div className="px-4 sm:px-6 lg:px-8 pb-8">
                {headings.map(({ key, en, th, hex }, index) => (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0, transition: { delay: index * 0.05, duration: 0.3 } }}
                  >
                    <button
                      onClick={() => { setActiveTab(key); setIsMobileOpen(false); }}
                      className="block px-4 py-3 rounded-md w-full text-left"
                    >
                      <span
                        style={{ color: hex }}
                        className="font-black text-fluid-body tracking-wide block"
                      >
                        {locale === "th" ? th : en}
                      </span>
                    </button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <main className="px-4 mt-6">
        <h1 className="text-fluid-title font-black mb-4 text-center text-gray-900 tracking-tight text-balance">
          {t(headings.find(h=>h.key===activeTab)?.title)}
        </h1>

        {(activeTab === 'robot' || activeTab === 'station') && <header className="mx-auto mb-5 max-w-4xl"><h2 className="text-fluid-h4 font-bold text-balance text-pretty">{t(catalog[activeTab][0]?.title)}</h2><p>{t(catalog[activeTab][0]?.text)}</p></header>}
        {activeTab === 'class' && (
          <ClassTab activities={catalog.class} setSelectedAlbum={setSelectedAlbum} />
        )}

        {activeTab === 'robot' && (
          <RobotsTab
            images={catalog.robot[0]?.images ?? []}
            setSelectedImage={setSelectedImage}
          />
        )}

        {activeTab === 'station' && (
          <PlaceTab
            images={catalog.station[0]?.images ?? []}
            setSelectedImage={setSelectedImage}
          />
        )}

        {activeTab === 'event' && (
          <ActivitiesTab onOpen={setSelectedAlbum} events={catalog.event} />
        )}

        {activeTab === 'rewards' && (
          <AchievementsTab
            onOpen={setSelectedAlbum} visibleRewards={visibleRewards}
            hasMoreRewards={hasMoreRewards}
            loadMoreRewards={loadMoreRewards}
            remaining={Math.min(6, rewards.length - visibleRewardsCount)}
          />
        )}
      </main>

      {/* Modal Layer */}
      <AnimatePresence>
        {selectedAlbum && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-white overflow-y-auto"
          >
            <div className="sticky top-0 z-50 bg-white/90 backdrop-blur-md px-6 py-4 border-b flex justify-between items-center">
              <div className="flex items-center gap-4">
                <button
                  onClick={() =>
                    selectedSub ? setSelectedSub(null) : setSelectedAlbum(null)
                  }
                  className="flex items-center gap-2 px-3 py-1.5 hover:bg-gray-100 rounded-lg transition-colors text-gray-600 font-bold"
                >
                  <ChevronRight className="rotate-180 size-[1.25em]" />
                  {t(selectedSub ? "กลับไปหน้าอัลบั้ม" : "ปิด")}
                </button>

                <div className="h-6 w-px bg-gray-200 mx-2" />

                <div>
                  <h2 className="text-fluid-h4 font-black text-gray-900 text-balance">
                    {t(selectedSub ? selectedSub.title : selectedAlbum.title)}
                  </h2>
                  <p className="text-fluid-label text-gray-500 mt-1 text-pretty">
                    {selectedSub
                      ? `${t("ในอัลบั้ม")}: ${t(selectedAlbum.title)}`
                      : t(selectedAlbum.text)}
                  </p>
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedSub(null);
                  setSelectedAlbum(null);
                }}
                aria-label={t("ปิด")}
                className="p-2 bg-gray-100 rounded-full hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors"
              >
                <X aria-hidden="true" className="w-6 h-6" />
              </button>
            </div>

            <div className="max-w-7xl mx-auto p-6">
              {selectedAlbum.subActivities && !selectedSub && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {selectedAlbum.subActivities.map((sub) => (
                    <motion.div
                      key={sub.id}
                      whileHover={{ y: -5 }}
                      onClick={() => setSelectedSub(sub)}
                      className="cursor-pointer group bg-gray-50 rounded-2xl p-4 border border-transparent hover:border-blue-200 hover:bg-white hover:shadow-xl transition-all"
                    >
                      <div className="relative aspect-video rounded-xl overflow-hidden mb-4">
                        <Image
                          src={sub.images[0] || selectedAlbum.thumbnail}
                          alt={t(sub.title)}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent" />
                      </div>
                      <h3 className="text-fluid-card font-bold text-gray-800 flex items-center justify-between text-balance">
                        {t(sub.title)}
                        <ChevronRight className="size-[1.25em] text-blue-500 opacity-0 group-hover:opacity-100 transition-all transform group-hover:translate-x-1" />
                      </h3>
                      <p className="text-fluid-body text-gray-500 mt-1 line-clamp-2 text-pretty">
                        {t(sub.description)}
                      </p>
                      <div className="flex items-center gap-2 mt-4 text-fluid-label font-bold text-blue-600 uppercase tracking-wider">
                        <Clock className="size-[1em]" /> {t(sub.date)}
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {(
                <div className="columns-2 md:columns-4 gap-3 space-y-3">
                  {(selectedSub
                    ? selectedSub.images
                    : selectedAlbum.images
                  ).map((img, idx) => (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      key={idx}
                      onClick={() => setSelectedImage(img)} className="relative break-inside-avoid rounded-xl overflow-hidden shadow-sm group cursor-zoom-in"
                    >
                      <Image
                        src={img}
                        alt={t("Activity photo")}
                        width={800}
                        height={1200}
                        className="w-full h-auto object-cover hover:brightness-110 transition-all"
                      />
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightbox สำหรับรูปเดี่ยว */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              aria-label={t("ปิด")}
              className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-full text-white transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X aria-hidden="true" className="w-6 h-6" />
            </button>
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="max-w-4xl max-h-[90vh] w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedImage}
                alt={t("Photo preview")}
                width={1200}
                height={1200}
                className="w-full h-auto max-h-[90vh] object-contain rounded-xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// 2. ตัวหลักของหน้าจะทำการ export default โดยห่อหุ้มคอมโพเนนต์ MomentsContent ไว้ข้างใน Suspense 
export default function MomentsPage({ catalog, headings }: GalleryProps) {
  const { t } = useLanguage();
  return (
    <Suspense 
      fallback={
        <div className="min-h-screen bg-gray-50 flex items-center justify-center text-gray-500 font-bold">
          {t("กำลังโหลด...")}
        </div>
      }
    >
      <MomentsContent catalog={catalog} headings={headings} />
    </Suspense>
  );
}