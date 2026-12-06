"use client";

import { useLanguage } from "@/app/components/language";
import { motion } from "framer-motion";
import Image from "next/image";
import { ChevronRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";
const courses = [
  {
    title: "KIDS",
    age: "Ages 5-7",
    desc: "ไม่จำเป็นต้องมีพื้นฐาน",
    href: "/course/kids",
    hex: "#6eb7e5",
    image: "/pictures/course/kids-course/IMG_8257-768x575.jpg",
    features: [
      { label: "Computer Skills", items: [] },
      { label: "Unplugged Coding", items: [] },
      {
        label: "Basic Block-Based Coding",
        items: ["MakeCode", "mBlock5", "ScratchJR", "PictoBlox (AI)"],
      },
      { label: "Basic Robotics", items: [] },
    ],
  },
  {
    title: "JUNIORS",
    age: "Ages 8-12",
    desc: "ไม่จำเป็นต้องมีพื้นฐาน",
    href: "/course/juniors",
    hex: "#78bcaa",
    image: "/pictures/course/juniors-course/IMG_0718-scaled.jpg",
    features: [
      {
        label: "Programming Language",
        items: ["Block-Based", "Python", "C/C++"],
      },
      {
        label: "Robotics",
        items: ["BBC micro:bit", "micro:bit Robot", "mBot", "Arduino Robot"],
      },
    ],
  },
  {
    title: "SENIORS",
    age: "Ages 12+",
    desc: "ไม่จำเป็นต้องมีพื้นฐาน",
    href: "/course/seniors",
    hex: "#e08754",
    image: "/pictures/course/seniors-course/IMG_0720-768x576.jpg",
    features: [
      {
        label: "Advanced Languages",
        items: ["Python", "C/C++", "Linux", "HTML", "Swift"],
      },
      {
        label: "Engineering Design",
        items: ["Fusion 360", "Arduino IDE", "ROS", "Engineering Design"],
      },
      {
        label: "Advanced Robotics",
        items: ["K210 AI", "ESP32", "Raspberry Pi", "Robot Arm", "และอื่น ๆ อีกมากมาย"],
      },
    ],
  },
];

export const Courses = () => {
  const { locale, t } = useLanguage();
  return (
    <section className="py-20 bg-slate-50" id="courses">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-fluid-h2 font-black text-slate-800"
            viewport={{ once: true }}
          >
            {locale === "th" ? "คอร์สเขียนโปรแกรมและ" : "CODING & "}<span style={{ color: "#6eb7e5" }}>{locale === "th" ? "หุ่นยนต์" : "ROBOTICS"}</span>{locale === "en" && " COURSES"}
          </motion.h2>
          <div className="w-24 h-1.5 mx-auto rounded-full" style={{ backgroundColor: "#6eb7e5" }} />
        </div>

        {/* Course Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {courses.map((course, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -12 }}
              viewport={{ once: true }}
              className="flex flex-col bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-xl hover:shadow-2xl transition-all duration-300 ease-out cursor-pointer"
            >
              {/* Course Image */}
              <div className="relative h-48 w-full">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover"
                />
                <div
                  style={{ backgroundColor: course.hex }}
                  className="absolute bottom-0 left-0 right-0 py-3 text-center text-white font-bold tracking-widest"
                >
                  {course.title}
                </div>
              </div>

              {/* Content */}
              <div className="p-6 grow space-y-4">
                <div className="text-center">
                  <h3 style={{ color: course.hex }} className="text-fluid-card font-bold text-balance">
                    {t(course.age)}
                  </h3>
                  <p className="text-fluid-body text-slate-400 italic text-pretty">{t(course.desc)}</p>
                </div>

                <div className="space-y-4 pt-4">
                  {course.features.map((f, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex items-center gap-2 text-slate-700 font-semibold text-fluid-body">
                        <CheckCircle2
                          style={{ color: course.hex }}
                          className="size-[1em]"
                        />
                        {t(f.label)}
                      </div>
                      {f.items.length > 0 && (
                        <ul className="pl-6 space-y-0.5">
                          {f.items.map((item, j) => (
                            <li
                              key={j}
                              className="text-fluid-label text-slate-500 flex items-center gap-1"
                            >
                              <span className="w-1 h-1 bg-slate-300 rounded-full" />
                              {t(item)}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer Button */}
              <Link
                href={course.href}
                style={{ backgroundColor: course.hex }}
                className="w-full py-4 flex items-center justify-center gap-2 text-white font-bold transition-opacity hover:opacity-90"
              >
                {t("รายละเอียดเพิ่มเติม")}
                <ChevronRight className="size-[1.25em]" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
