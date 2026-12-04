'use server';
import { cookies } from 'next/headers';
import { readHeadings } from '@/src/server/gallery-headings';
import { randomInt } from 'node:crypto';
import { activeUser, db } from '@/src/server/admin-store.mjs';
import { categories, readCatalog, validAlbum, type Category } from '@/src/server/gallery';
import type { Album } from '@/src/data/gallery';

export async function saveEntry(category: Category, id: number | null, revision: number, content: Album | null) {
  if (!activeUser((await cookies()).get('ek_session')?.value)) return {error:'เซสชันหมดอายุ กรุณาเข้าสู่ระบบอีกครั้ง'};
  if (!categories.includes(category) || !Number.isSafeInteger(revision) ||
      (id !== null && !Number.isSafeInteger(id)) || (!content && id === null)) return {error:'ข้อมูลไม่ถูกต้อง'};
  if (content && !validAlbum(content)) return {error:'กรุณาตรวจชื่อ รูปปก และข้อมูลกิจกรรมย่อย'};
  if ((category === 'robot' || category === 'station') && (id === null || !content || !content.images.length))
    return {error:'กรุณาเก็บอัลบั้มและรูปอย่างน้อยหนึ่งรูปในหมวดนี้'};
  const conn = db();
  conn.exec('BEGIN IMMEDIATE');
  try {
    const list = readCatalog()[category];
    const current = list.find(item => item.id === id);
    if (id !== null && (!current || current.revision !== revision)) {
      conn.exec('ROLLBACK');
      return {error:'รายการนี้ถูกแก้ไขแล้ว กรุณาโหลดหน้าใหม่ก่อนแก้ไขอีกครั้ง'};
    }
    const key = id ?? randomInt(1_000_000_000, 100_000_000_000);
    const next = (current?.revision ?? 0) + 1;
    conn.prepare('INSERT INTO gallery_edits(category,id,revision,content) VALUES(?,?,?,?) ON CONFLICT(category,id) DO UPDATE SET revision=excluded.revision,content=excluded.content').run(category,key,next,content ? JSON.stringify({...content,id:key}) : null);
    conn.exec('COMMIT');
    return {id:key,revision:next};
  } catch (error) {conn.exec('ROLLBACK'); throw error;}
}

export async function saveHeading(key: Category, revision: number, th: string, en: string, title: string) {
  if (!activeUser((await cookies()).get('ek_session')?.value)) return {error:'กรุณาเข้าสู่ระบบอีกครั้ง'};
  if (!categories.includes(key) || ![th,en,title].every(v=>typeof v==='string' && v.trim() && v.length<=100)) return {error:'กรุณากรอกชื่อให้ครบ'};
  const conn=db();
  conn.exec('BEGIN IMMEDIATE');
  try {
    const current=readHeadings().find(h=>h.key===key);
    if (!current || current.revision!==revision) {
      conn.exec('ROLLBACK');
      return {error:'ชื่อหมวดถูกแก้ไขแล้ว กรุณาโหลดหน้าใหม่'};
    }
    conn.prepare('INSERT OR REPLACE INTO gallery_headings VALUES(?,?,?,?,?)').run(key,th.trim(),en.trim(),title.trim(),revision+1);
    conn.exec('COMMIT');
    return {revision:revision+1};
  } catch(error) {conn.exec('ROLLBACK');throw error;}
}