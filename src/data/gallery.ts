import { Reward_data } from './reward';

// --- Types ---
export interface SubActivity {
  id: number;
  title: string;
  images: string[];
  description?: string;
  date?: string;
}

export interface Album {
  id: number;
  title: string;
  thumbnail: string;
  text: string;
  images: string[];
  date?: string;
  location?: string;
  awardTitle?: string;
  winners?: string[];
  subActivities?: SubActivity[]; // สำหรับ Event ที่มีกิจกรรมย่อย
}

interface GalleryDataType {
  activities: Album[];
  rewards: Album[];
  events: Album[];
}

const sortRewardsByDate = (rewards: Album[]) => {
  if (!rewards || !Array.isArray(rewards)) {
    return [];
  }

  return [...rewards].sort((a, b) => {
    const getYear = (dateStr: string | undefined) => {
      if (!dateStr) return 0;
      const yearMatch = dateStr.match(/\b(20\d{2})\b/);
      return yearMatch ? parseInt(yearMatch[1]) : 0;
    };
    
    const yearA = getYear(a.date);
    const yearB = getYear(b.date);
    return yearB - yearA; 
  });
};

// --- Data ---
export const galleryData: GalleryDataType = {
  activities: [
    {
      id: 2,
      title: "คลาส Kids",
      thumbnail: "/pictures/moment-and-reward/kids/IMG_0001.jpg",
      text: "กิจกรรมการเรียนรู้สำหรับน้องๆ อายุ 5-7 ปี",
      images: [
        "/pictures/moment-and-reward/kids/IMG_0001.jpg",
        "/pictures/moment-and-reward/kids/IMG_0006-scaled.jpg",
        "/pictures/moment-and-reward/kids/IMG_0009-1-scaled.jpg",
        "/pictures/moment-and-reward/kids/IMG_0010-scaled.jpg",
        "/pictures/moment-and-reward/kids/IMG_0012.jpg",
        "/pictures/moment-and-reward/kids/IMG_0017.jpg",
        "/pictures/moment-and-reward/kids/IMG_0019-scaled.jpg",
        "/pictures/moment-and-reward/kids/IMG_0350-1.jpg",
        "/pictures/moment-and-reward/kids/IMG_0500-1-scaled.jpg",
      ],
    },
    {
      id: 3,
      title: "คลาส Juniors",
      thumbnail: "/pictures/moment-and-reward/juniors/IMG_0001-scaled.jpg",
      text: "กิจกรรมการเรียนรู้สำหรับน้องๆ อายุ 8-12 ปี",
      images: [
        "/pictures/moment-and-reward/juniors/IMG_0001-scaled.jpg",
        "/pictures/moment-and-reward/juniors/IMG_0010-scaled.jpg",
        "/pictures/moment-and-reward/juniors/IMG_0676-scaled.jpg",
        "/pictures/moment-and-reward/juniors/IMG_0718-scaled.jpg",
        "/pictures/moment-and-reward/juniors/IMG_0863-scaled.jpg",
        "/pictures/moment-and-reward/juniors/IMG_0975-scaled.jpg",
        "/pictures/moment-and-reward/juniors/IMG_0986-scaled.jpg",
        "/pictures/moment-and-reward/juniors/IMG_1142-scaled.jpg",
        "/pictures/moment-and-reward/juniors/IMG_1182-scaled.jpg",
      ],
    },
    {
      id: 4,
      title: "คลาส Seniors",
      thumbnail: "/pictures/moment-and-reward/seniors/IMG_0001-1.jpg",
      text: "กิจกรรมการเรียนรู้สำหรับน้องๆ อายุ 12 ปีขึ้นไป",
      images: [
        "/pictures/moment-and-reward/seniors/IMG_0001-1.jpg",
        "/pictures/moment-and-reward/seniors/IMG_0002-scaled.jpg",
        "/pictures/moment-and-reward/seniors/IMG_0003.jpg",
        "/pictures/moment-and-reward/seniors/IMG_0004-scaled.jpg",
        "/pictures/moment-and-reward/seniors/IMG_0005.jpg",
        "/pictures/moment-and-reward/seniors/IMG_0006-scaled.jpg",
        "/pictures/moment-and-reward/seniors/IMG_0007.jpg",
        "/pictures/moment-and-reward/seniors/IMG_0010-1.jpg",
        "/pictures/moment-and-reward/seniors/IMG_0011.jpg",
        "/pictures/moment-and-reward/seniors/IMG_0012.jpg",
        "/pictures/moment-and-reward/seniors/IMG_0015-scaled.jpg",
        "/pictures/moment-and-reward/seniors/IMG_0017.jpg",
        "/pictures/moment-and-reward/seniors/IMG_0328.jpg",
        "/pictures/moment-and-reward/seniors/IMG_0410-scaled.jpg",
        "/pictures/moment-and-reward/seniors/IMG_0638-scaled.jpg",
        "/pictures/moment-and-reward/seniors/IMG_0715.jpg",
        "/pictures/moment-and-reward/seniors/IMG_0719.jpg",
        "/pictures/moment-and-reward/seniors/IMG_0720.jpg",
        "/pictures/moment-and-reward/seniors/IMG_0725.jpg",
        "/pictures/moment-and-reward/seniors/IMG_0730.jpg",
        "/pictures/moment-and-reward/seniors/0011.jpg",
      ],
    },
    {
      id: 5,
      title: "คลาส Projects",
      thumbnail: "/pictures/moment-and-reward/projects/0001.jpg",
      text: "กิจกรรมออกแบบและประดิษฐ์หุ่นยนต์สำหรับน้องๆ อายุ 12 ปีขึ้นไป",
      images: [
        "/pictures/moment-and-reward/projects/0001.jpg",
        "/pictures/moment-and-reward/projects/0002-scaled.jpg",
        "/pictures/moment-and-reward/projects/0003-scaled.jpg",
        "/pictures/moment-and-reward/projects/0004-scaled.jpg",
        "/pictures/moment-and-reward/projects/0005-scaled.jpg",
        "/pictures/moment-and-reward/projects/0006-scaled.jpg",
        "/pictures/moment-and-reward/projects/0008.jpg",
        "/pictures/moment-and-reward/projects/Copy-of-IMG_0412-scaled.jpg",
        "/pictures/moment-and-reward/projects/Copy-of-IMG_2696-scaled.jpg",
        "/pictures/moment-and-reward/projects/Copy-of-IMG_2768-scaled.jpg",
        "/pictures/moment-and-reward/projects/Copy-of-IMG_2962-scaled.jpg",
        "/pictures/moment-and-reward/projects/Copy-of-IMG_4379-scaled.jpg",
        "/pictures/moment-and-reward/projects/Copy-of-IMG_4557-scaled.jpg",
        "/pictures/moment-and-reward/projects/Copy-of-IMG_4652-scaled.jpg",
        "/pictures/moment-and-reward/projects/Copy-of-IMG_5682-scaled.jpg",
        "/pictures/moment-and-reward/projects/Copy-of-IMG_6362.jpg",
        "/pictures/moment-and-reward/projects/Copy-of-IMG_6552.jpg",
        "/pictures/moment-and-reward/projects/Copy-of-IMG_6559.jpg",
        "/pictures/moment-and-reward/projects/Copy-of-IMG_7329-2-scaled.jpg",
        "/pictures/moment-and-reward/projects/Copy-of-IMG_7477.jpg",
        "/pictures/moment-and-reward/projects/Copy-of-IMG_7581-scaled.jpg",
        "/pictures/moment-and-reward/projects/Copy-of-IMG_8228.jpg",
        "/pictures/moment-and-reward/projects/Copy-of-IMG_8240.jpg",
        "/pictures/moment-and-reward/projects/Copy-of-IMG_8278.jpg",
      ],
    },
    {
      id: 6,
      title: "หุ่นยนต์และอุปกรณ์",
      thumbnail: "/pictures/moment-and-reward/robot/robot_01.jpg",
      text: "หุ่นยนต์และอุปกรณ์เพื่อการเรียนรู้",
      images: [
        "/pictures/moment-and-reward/robot/robot_01.jpg",
        "/pictures/moment-and-reward/robot/robot_02.jpg",
        "/pictures/moment-and-reward/robot/robot_03.jpg",
      ],
    },
    {
      id: 7,
      title: "สถานที่เรียน",
      thumbnail: "/pictures/moment-and-reward/place/mainPic.jpg",
      text: "EasyKids Robotics Coding & Robotics Learning Center",
      images: [
        "/pictures/moment-and-reward/place/mainPic.jpg",
        "/pictures/moment-and-reward/place/481084915_1143877667539566_439416908184743542_n.jpg",
        "/pictures/moment-and-reward/place/481173357_1143877610872905_2519315971267816348_n.jpg",
        "/pictures/moment-and-reward/place/481245019_1143877597539573_2125364573608562566_n.jpg",
        "/pictures/moment-and-reward/place/481262284_1143877637539569_8566909507504069389_n.jpg",
        "/pictures/moment-and-reward/place/481279245_1143877404206259_9107694821029795168_n.jpg",
        "/pictures/moment-and-reward/place/481288537_1143877634206236_7779569237147723270_n.jpg",
        "/pictures/moment-and-reward/place/481302233_1143877654206234_8417139135951192365_n.jpg",
        "/pictures/moment-and-reward/place/481319711_1143877600872906_2656197402790455492_n.jpg",
        "/pictures/moment-and-reward/place/481356759_1143877644206235_1299823932753315439_n.jpg",
        "/pictures/moment-and-reward/place/481899986_1143877630872903_4323169250270140444_n.jpg",
        "/pictures/moment-and-reward/place/481903974_1143877650872901_5630430244745879696_n.jpg",
        "/pictures/moment-and-reward/place/481908097_1143877670872899_7752487471213289100_n.jpg",
        "/pictures/moment-and-reward/place/481910353_1143877607539572_2898674926291834674_n.jpg",
        "/pictures/moment-and-reward/place/482025778_1143877594206240_7040841758028588803_n.jpg",
        "/pictures/moment-and-reward/place/482026391_1143877604206239_2705486079763349491_n.jpg",
      ],
    },
  ],
  rewards: sortRewardsByDate(Reward_data),
  events: [
    {
      id: 104,
      title: "TKB SMT Techno Robotics & Coding",
      thumbnail: "/pictures/moment-and-reward/activities/โรงเรียนธีรกานท์บ้านโฮ่ง จังหวัดลำพูน.jpg",
      text: "เด็กๆ ได้ลงมือเรียนรู้ผ่านการสร้างหุ่นยนต์ การเขียนโปรแกรม และการควบคุมหุ่นยนต์เพื่อทำภารกิจ รวมถึงการแก้ปัญหาจริงกับ 3in1 EasyKids Robot Kit ตั้งแต่พื้นฐานการทำงานของหุ่นยนต์ การเชื่อมต่ออุปกรณ์ ไปจนถึงการคิดวิเคราะห์และทำงานเป็นทีม",
      date: "14 มิถุนายน 2569",
      location: "โรงเรียนธีรกานท์บ้านโฮ่ง จังหวัดลำพูน",
      images: ["/pictures/moment-and-reward/activities/โรงเรียนธีรกานท์บ้านโฮ่ง จังหวัดลำพูน.jpg"],
      subActivities: [
        { id: 1, title: "การสร้างหุ่นยนต์", images: [] },
        { id: 2, title: "การเขียนโปรแกรม", images: [] },
        { id: 3, title: "การควบคุมหุ่นยนต์เพื่อทำภารกิจ", images: [] },
      ],
    },
    {
      id: 103,
      title: "EasyKids Drone Inspiration Workshop",
      thumbnail: "/pictures/moment-and-reward/activities/drone-workshop.jpg",
      text: "Workshop Drone สำหรับนักเรียนมัธยมศึกษา ณ โรงเรียนดอยเต่าวิทยาคม เรียนรู้ทั้งภาคทฤษฎีและภาคปฏิบัติ ตั้งแต่พื้นฐานการบินไปจนถึงฝึกบินจริงผ่านภารกิจต่าง ๆ",
      date: "9 มิถุนายน 2569",
      location: "โรงเรียนดอยเต่าวิทยาคม จ.เชียงใหม่",
      images: ["/pictures/moment-and-reward/activities/drone-workshop.jpg"],
    },
    {
      id: 102,
      title: "EasyKids RingMaster Challenge @ MRC 2026",
      thumbnail: "/pictures/moment-and-reward/activities/ringmaster-challenge.jpg",
      text: "การแข่งขันหุ่นยนต์ EasyKids RingMaster Challenge รวมเยาวชนจากหลากหลายสถาบัน ประชันทักษะการเขียนโปรแกรม การออกแบบกลไก และการควบคุมหุ่นยนต์เพื่อพิชิตภารกิจ Ring",
      date: "26 พฤษภาคม 2569",
      location: "",
      images: ["/pictures/moment-and-reward/activities/ringmaster-challenge.jpg"],
    },
    {
      id: 101,
      title: "REAI Showcase – Robotics Engineering & AI",
      thumbnail: "/pictures/moment-and-reward/activities/reai-showcase.jpg",
      text: "EasyKids Robotics ร่วมงาน REAI Showcase คณะวิศวกรรมศาสตร์ มหาวิทยาลัยเชียงใหม่ ชมผลงานหุ่นยนต์และ AI ฝีมือนักศึกษาปี 4 พร้อมรับการประเมินจากภาคอุตสาหกรรมกว่า 40 หน่วยงาน",
      date: "6 มีนาคม 2569",
      location: "SMC Hall 2 คณะวิศวกรรมศาสตร์ มช.",
      images: ["/pictures/moment-and-reward/activities/reai-showcase.jpg"],
    },
  ],
};

export const galleryCatalog = {
  class: galleryData.activities.filter(album => album.id < 6),
  robot: galleryData.activities.filter(album => album.id === 6),
  station: galleryData.activities.filter(album => album.id === 7),
  event: galleryData.events,
  rewards: galleryData.rewards,
};

export const galleryHeadings = [
  { key: "class", th: "คลาส", en: "Class", title: "CLASS", hex: "#c87df5" },
  { key: "robot", th: "หุ่นยนต์", en: "Robots", title: "ROBOTS", hex: "#878cf6" },
  { key: "station", th: "สถานที่เรียน", en: "Place", title: "PLACE", hex: "#6eb7e5" },
  { key: "event", th: "กิจกรรม", en: "Activities", title: "ACTIVITIES", hex: "#78bcaa" },
  { key: "rewards", th: "รางวัล", en: "Achievements", title: "ACHIEVEMENTS", hex: "#e4b82a" },
] as const;
