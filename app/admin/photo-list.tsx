'use client';
import { useState } from 'react';

type Props = {
  images: string[];
  cover?: boolean;
  onChange: (images: string[]) => void;
  onBusy: (busy: boolean) => void;
};
export default function PhotoList({images,cover,onChange,onBusy}: Props) {
  const [status,setStatus] = useState('');
  async function upload(files: File[], replace?: number) {
    if (!files.length) return;
    onBusy(true);
    try {
      if (files.some(file => file.size > 10*1024*1024)) throw Error('แต่ละรูปต้องมีขนาดไม่เกิน 10 MB');
      const urls = [];
      for (const [i,file] of files.entries()) {
        setStatus('กำลังอัปโหลดรูป '+(i+1)+' / '+files.length);
        const res = await fetch('/api/admin/media?kind=photo',{method:'POST',body:file});
        if (!res.ok) throw Error(res.status === 401 ? 'เซสชันหมดอายุ กรุณาเข้าสู่ระบบอีกครั้ง' : 'อัปโหลดไม่ได้ กรุณาใช้รูป JPEG, PNG หรือ WebP');
        urls.push((await res.json()).url as string);
      }
      const next = [...images];
      next.splice(replace ?? next.length, replace === undefined ? 0 : 1, ...urls);
      onChange(next);
      setStatus('');
    } catch (e) { setStatus(e instanceof Error ? e.message : 'อัปโหลดไม่สำเร็จ'); }
    finally {onBusy(false);}
  }
  const accept = 'image/jpeg,image/png,image/webp';
  return <div className="space-y-3">
    <label className="block">เพิ่มรูป <span className="text-sm text-slate-600">(เลือกได้หลายรูป สูงสุดรูปละ 10 MB)</span>
      <input className="mt-1 block w-full rounded border p-2" type="file" multiple accept={accept} onChange={e=>{void upload(Array.from(e.target.files ?? [])); e.target.value='';}} />
    </label>
    {status && <p role="status">{status}</p>}
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
      {images.map((src,i)=><div key={i} className="overflow-hidden rounded-lg border border-slate-200">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img loading="lazy" src={src} alt={'รูปที่ '+(i+1)} className="aspect-video w-full object-cover" />
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 p-2 text-sm">
          {cover && (i === 0 ? <strong>รูปปก</strong> : <button type="button" onClick={()=>onChange([src,...images.filter((_,n)=>n!==i)])}>ใช้เป็นปก</button>)}
          <label className="cursor-pointer text-blue-800">เปลี่ยนรูป<input aria-label={'เปลี่ยนรูปที่ '+(i+1)} type="file" accept={accept} className="sr-only" onChange={e=>{void upload(Array.from(e.target.files ?? []),i);e.target.value='';}} /></label>
          <button type="button" className="text-red-700" onClick={()=>onChange(images.filter((_,n)=>n!==i))}>เอาออก</button>
        </div>
      </div>)}
    </div>
  </div>;
}
