import { db, hasPublishedStore } from './admin-store.mjs';
import type { Category } from './gallery';

export interface Heading {key:Category; th:string; en:string; title:string; hex:string; revision:number}
const defaults: Heading[] = [
  {key:'class',th:'คลาส',en:'Class',title:'CLASS',hex:'#c87df5',revision:0},
  {key:'robot',th:'หุ่นยนต์',en:'Robots',title:'ROBOTS',hex:'#878cf6',revision:0},
  {key:'station',th:'สถานที่เรียน',en:'Place',title:'PLACE',hex:'#6eb7e5',revision:0},
  {key:'event',th:'กิจกรรม',en:'Activities',title:'ACTIVITIES',hex:'#78bcaa',revision:0},
  {key:'rewards',th:'รางวัล',en:'Achievements',title:'ACHIEVEMENTS',hex:'#e4b82a',revision:0},
];
export function readHeadings():Heading[] {
  if (!hasPublishedStore()) return defaults;
  const conn = db();
  conn.exec('CREATE TABLE IF NOT EXISTS gallery_headings(category TEXT PRIMARY KEY, th TEXT, en TEXT, title TEXT, revision INTEGER NOT NULL)');
  const query = conn.prepare('SELECT th,en,title,revision FROM gallery_headings WHERE category=?');
  return defaults.map(h=>({...h,...query.get(h.key)}));
}
