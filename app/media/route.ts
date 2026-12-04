import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { Readable } from 'node:stream';
import path from 'node:path';
import { db, hasPublishedStore, uploadDir } from '@/src/server/admin-store.mjs';

const mime = { mp4:'video/mp4', jpg:'image/jpeg', png:'image/png', webp:'image/webp' };
export async function GET(request: Request) {
  const filename = new URL(request.url).searchParams.get('file') ?? '';
  if (!/^[a-f0-9-]{36}\.(mp4|jpg|png|webp)$/.test(filename) || !hasPublishedStore() || !db().prepare('SELECT 1 FROM media WHERE filename=?').get(filename)) return new Response(null,{status:404});
  const target = path.join(uploadDir, filename);
  const {size} = await stat(target);
  const headers = new Headers({'Content-Type':mime[filename.split('.')[1] as keyof typeof mime], 'Accept-Ranges':'bytes', 'Cache-Control':'public, max-age=31536000, immutable', 'X-Content-Type-Options':'nosniff'});
  let start = 0, end = size-1;
  const range = request.headers.get('range');
  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (!match || (!match[1] && !match[2])) return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
    start = match[1] ? Number(match[1]) : Math.max(0, size-Number(match[2]));
    end = match[1] && match[2] ? Math.min(size-1,Number(match[2])) : size-1;
    if (start > end || start >= size) return new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
    headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
  }
  headers.set('Content-Length',String(end-start+1));
  const stream = request.method === 'HEAD' ? null : Readable.toWeb(createReadStream(target,{start,end})) as ReadableStream<Uint8Array>;
  return new Response(stream,{headers,status:range ? 206 : 200});
}
export const HEAD = GET;
