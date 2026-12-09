"use client";

import { useLanguage } from "@/app/components/language";
import { motion } from "framer-motion";
import Image from "@/app/components/loading-image";
import { Calendar, MapPin, Award } from "lucide-react";

interface SubActivity {
  id: number;
  title: string;
  images: string[];
  description?: string;
  date?: string;
}

export interface EventAlbum {
  id: number;
  title: string;
  thumbnail: string;
  text: string;
  images: string[];
  date?: string;
  location?: string;
  awardTitle?: string;
  winners?: string[];
  subActivities?: SubActivity[];
}

interface Props {
  onOpen: (item: EventAlbum) => void;
  events: EventAlbum[];
}

export function ActivitiesTab({ events, onOpen }: Props) {
  const { t } = useLanguage();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {events.map((item, idx) => (
        <motion.div
          key={item.id}
            role="button" tabIndex={0} onClick={() => onOpen(item)}
            onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') {e.preventDefault(); onOpen(item);} }}
          className="group cursor-pointer bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: idx * 0.04 }}
        >
          <div className="relative aspect-[4/3] overflow-hidden">
            <Image src={item.thumbnail} alt={t(item.title)} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />
            {item.date && (
              <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white text-fluid-label font-semibold px-2.5 py-1 rounded-full">
                <Calendar size="1em" /> {t(item.date)}
              </div>
            )}
            {item.location && (
              <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white text-fluid-label px-2.5 py-1 rounded-full">
                <MapPin size="1em" /> {t(item.location)}
              </div>
            )}
          </div>
          <div className="p-5">
            <h3 className="text-fluid-card font-black text-gray-900 mb-1 group-hover:text-amber-600 transition-colors duration-200 text-balance">{t(item.title)}</h3>
            {item.text && <p className="text-gray-500 text-fluid-body mb-3 text-pretty">{t(item.text)}</p>}
            {(item.awardTitle || item.winners?.some(name => name.trim())) && (
              <div className="flex items-start gap-2 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2.5 mb-3">
                <Award size="1em" className="text-amber-500 mt-0.5 shrink-0" />
                <div>
                  <p className="text-amber-700 font-bold text-fluid-label text-pretty">{t(item.awardTitle)}</p>
                  {item.winners && <p className="text-amber-600 text-fluid-label mt-0.5 text-pretty">{item.winners.map(name => t(name)).join(' · ')}</p>}
                </div>
              </div>
            )}
            {item.subActivities && item.subActivities.length > 0 && (
              <div className="border-t border-gray-100 pt-3 mt-1 space-y-1.5">
                {item.subActivities.map((sub) => (
                  <div key={sub.id} className="flex items-start gap-2">
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                    <div>
                      <p className="text-fluid-label font-semibold text-gray-700 text-pretty">{t(sub.title)}</p>
                      {sub.description && <p className="text-fluid-body text-gray-400 mt-0.5 text-pretty">{t(sub.description)}</p>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      ))}
      {events.length === 0 && (
        <p className="col-span-3 text-center text-gray-400 py-16 text-fluid-body text-pretty">{t("กำลังเพิ่มข้อมูลกิจกรรม — Coming Soon")}</p>
      )}
    </div>
  );
}
