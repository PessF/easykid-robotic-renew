import { cookies } from 'next/headers';
import { randomUUID } from 'node:crypto';
import { open, rename, rm } from 'node:fs/promises';
import path from 'node:path';
import { activeUser, db, localAdminEnabled, uploadDir } from '@/src/server/admin-store.mjs';

function extension(bytes: Buffer, video: boolean) {
  if (video) return bytes.toString('ascii', 4, 8) === 'ftyp' && /^(isom|iso[2-9]|mp4[12]|avc1|M4V )$/.test(bytes.toString('ascii', 8, 12)) ? 'mp4' : null;
  if (bytes.subarray(0, 3).equals(Buffer.from([255,216,255]))) return 'jpg';
  if (bytes.subarray(0, 8).equals(Buffer.from('89504e470d0a1a0a', 'hex'))) return 'png';
  if (bytes.toString('ascii',0,4) === 'RIFF' && bytes.toString('ascii',8,12) === 'WEBP') return 'webp';
  return null;
}
export async function POST(request: Request) {
  if (!localAdminEnabled) return new Response(null, { status: 404 });
  const url = new URL(request.url);
  const origin = request.headers.get('origin');
  if (!origin || !URL.canParse(origin) || new URL(origin).host !== request.headers.get('host')) return new Response(null, {status:403});
  const token = (await cookies()).get('ek_session')?.value;
  if (!activeUser(token)) return new Response(null, {status:401});
  const kind = url.searchParams.get('kind') ?? '';
  const title = url.searchParams.get('title')?.trim() ?? '';
  const video = kind === 'banner';
  if (!['event','rewards','banner','photo'].includes(kind) || (!video && kind !== 'photo' && !title) || title.length > 120 || !request.body) return new Response(null, {status:400});
  const limit = (video ? 100 : 10)*1024*1024;
  if (Number(request.headers.get('content-length')) > limit) return new Response(null, {status:413});
  const id = randomUUID();
  const temporary = path.join(uploadDir, id + '.part');
  const file = await open(temporary, 'wx', 0o600);
  let size = 0;
  let prefix = Buffer.alloc(0);
  try {
    try {
      const reader = request.body.getReader();
      while (true) {
        const {done, value} = await reader.read();
        if (done) break;
        size += value.length;
        if (size > limit) { await reader.cancel(); return new Response(null, {status:413}); }
        if (prefix.length < 16) prefix = Buffer.concat([prefix, value.subarray(0,16-prefix.length)]);
        await file.writeFile(value);
      }
    } finally { await file.close(); }
    const ext = extension(prefix, video);
    if (!ext || size < 16) return new Response(null, {status:415});
    if (!activeUser(token)) return new Response(null, {status:401});
    const filename = id + '.' + ext;
    const destination = path.join(uploadDir, filename);
    await rename(temporary, destination);
    try { db().prepare('INSERT INTO media(filename,kind,title) VALUES(?,?,?)').run(filename,kind,title); }
    catch (error) { await rm(destination, {force:true}); throw error; }
    return Response.json({ok:true,url:'/media?file='+filename}, {status:201});
  } finally { await rm(temporary, {force:true}); }
}
