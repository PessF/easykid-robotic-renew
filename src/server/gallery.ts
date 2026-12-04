import { galleryData, type Album } from '@/src/data/gallery';
import { db, hasPublishedStore, publishedPhotos } from './admin-store.mjs';

export type Category = 'class' | 'robot' | 'station' | 'event' | 'rewards';
export type Entry = Album & { revision: number };
export type Catalog = Record<Category, Entry[]>;
export const categories: Category[] = ['class','robot','station','event','rewards'];

function entries(items: Album[]): Entry[] {
  return items.map(item => ({...item, revision: 0}));
}

export function readCatalog(): Catalog {
  const photos: (Album & {kind:string})[] = publishedPhotos();
  const catalog: Catalog = {
    class: entries(galleryData.activities.filter(item => item.id < 6)),
    robot: entries(galleryData.activities.filter(item => item.id === 6)),
    station: entries(galleryData.activities.filter(item => item.id === 7)),
    event: entries([...photos.filter(item => item.kind === 'event'), ...galleryData.events]),
    rewards: entries([...photos.filter(item => item.kind === 'rewards'), ...galleryData.rewards]),
  };
  if (!hasPublishedStore()) return catalog;
  const conn = db();
  conn.exec('CREATE TABLE IF NOT EXISTS gallery_edits(category TEXT NOT NULL, id INTEGER NOT NULL, revision INTEGER NOT NULL, content TEXT, PRIMARY KEY(category,id))');
  for (const row of conn.prepare('SELECT * FROM gallery_edits ORDER BY rowid').all()) {
    const list = catalog[row.category as Category];
    const index = list.findIndex(item => item.id === row.id);
    if (!row.content) {
      if (index >= 0) list.splice(index,1);
      continue;
    }
    const entry: Entry = {...JSON.parse(String(row.content)), id: Number(row.id), revision: Number(row.revision)};
    if (index >= 0) list[index] = entry;
    else list.unshift(entry);
  }
  return catalog;
}

const shortText = (v: unknown, limit: number) => typeof v === 'string' && v.length <= limit;
function photo(v: unknown) {
  return typeof v === 'string' && v.length <= 1024 && (
    (v.startsWith('/pictures/') && !/[?#\\]/.test(v) && !v.includes('..')) ||
    /^\/media\?file=[a-f0-9-]{36}\.(jpg|png|webp)$/.test(v));
}
function images(v: unknown) { return Array.isArray(v) && v.length <= 500 && v.every(photo); }

export function validAlbum(item: Album) {
  return item && shortText(item.title,240) && item.title.trim() && shortText(item.text,10000) &&
    photo(item.thumbnail) && images(item.images) &&
    [item.date,item.location,item.awardTitle].every(v => v === undefined || shortText(v,500)) &&
    (item.winners === undefined || (Array.isArray(item.winners) && item.winners.length <= 150 && item.winners.every(v=>shortText(v,500)))) &&
    (item.subActivities === undefined || (Array.isArray(item.subActivities) && item.subActivities.length <= 100 &&
      new Set(item.subActivities.map(s=>s?.id)).size === item.subActivities.length &&
      item.subActivities.every(s => s && Number.isSafeInteger(s.id) && shortText(s.title,240) && s.title.trim() &&
        (s.description === undefined || shortText(s.description,10000)) && (s.date === undefined || shortText(s.date,500)) && images(s.images))));
}

