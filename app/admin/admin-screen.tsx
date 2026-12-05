import { readHeadings } from '@/src/server/gallery-headings';
import { cookies } from 'next/headers';
import { activeUser, localAdminEnabled } from '@/src/server/admin-store.mjs';
import { signIn, signOut } from './actions';
import GalleryEditor from './gallery-editor';
import { readCatalog } from '@/src/server/gallery';

export default async function Admin({searchParams}: {searchParams: Promise<{error?: string}>}) {
  if (!localAdminEnabled) return <main className="mx-auto max-w-xl p-8">
    <h1 className="text-xl font-bold">ระบบจัดการสื่อ</h1>
    <p className="my-4">เว็บไซต์บน Vercel แสดงเนื้อหาที่มากับโปรเจกต์ การแก้ไขสื่อต้องใช้ระบบผู้ดูแลบนโฮสต์ที่มีพื้นที่จัดเก็บถาวร</p>
    <a href="/" className="underline">กลับหน้าแรก</a>
  </main>;
  const name = activeUser((await cookies()).get('ek_session')?.value);
  const {error} = await searchParams;
  return <main className="min-h-screen bg-slate-50 px-5 py-16 text-slate-900">
    <section className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
      <h1 className="text-2xl font-bold">{name ? 'จัดการสื่อเว็บไซต์' : 'เข้าสู่ระบบผู้ดูแล'}</h1>
      {name ? <>
        <div className="mt-3 mb-7 flex items-center justify-between text-sm">
          <span>ผู้ดูแล · {String(name)}</span>
          <form action={signOut}><button className="underline">ออกจากระบบ</button></form>
        </div>
        <GalleryEditor initial={readCatalog()} headings={readHeadings()} />
      </> : <form action={signIn} className="mt-6 grid gap-4">
        <label>ชื่อผู้ใช้<input name="name" required maxLength={40} autoComplete="username" className="mt-1 w-full rounded border p-2" /></label>
        <label>รหัสผ่าน<input type="password" name="password" required maxLength={128} autoComplete="current-password" className="mt-1 w-full rounded border p-2" /></label>
        {error && <p role="alert" className="text-red-700">เข้าสู่ระบบไม่สำเร็จ โปรดตรวจสอบข้อมูล หากลองหลายครั้งแล้วให้รอ 15 นาที</p>}
        <button className="rounded bg-blue-700 px-4 py-2 text-white">เข้าสู่ระบบ</button>
      </form>}
    </section>
  </main>;
}
