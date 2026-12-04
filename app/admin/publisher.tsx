'use client';
import { useEffect, useState, type FormEvent } from 'react';

export default function Publisher({onBusy}: {onBusy: (value:boolean)=>void}) {
  const kind = 'banner';
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState('');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  useEffect(() => () => { if (preview) URL.revokeObjectURL(preview); }, [preview]);
  function selectFile(next: File | null) {
    setFile(next);
    setPreview(next ? URL.createObjectURL(next) : '');
    setMessage('');
  }

  async function publish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file || busy) return;
    const form = event.currentTarget;
    const title = String(new FormData(form).get('title') ?? '').trim();
    setBusy(true); onBusy(true);
    setMessage('กำลังอัปโหลด…');
    try {
      const query = new URLSearchParams({kind, title});
      const response = await fetch('/api/admin/media?' + query, {method: 'POST', body: file});
      if (!response.ok) {
        setMessage(response.status === 401 ? 'เซสชันหมดอายุ กรุณาเข้าสู่ระบบอีกครั้ง' :
          response.status === 413 ? 'ไฟล์ใหญ่เกินกำหนด' : 'เผยแพร่ไม่สำเร็จ กรุณาตรวจสอบชนิดไฟล์แล้วลองอีกครั้ง');
        return;
      }
      form.reset();
      selectFile(null);

      setMessage('เผยแพร่เรียบร้อยแล้ว');
    } catch { setMessage('เชื่อมต่อไม่ได้ กรุณาลองอีกครั้ง'); }
    finally { setBusy(false); onBusy(false); }
  }
  return <form onSubmit={publish}>
    <fieldset disabled={busy} className="grid gap-4">
      <label>เลือกวิดีโอ MP4 (สูงสุด 100 MB)
        <input key={kind} required type="file" accept="video/mp4" onChange={e => {selectFile(e.target.files?.[0] ?? null);}} className="mt-1 block w-full rounded border p-2" />
      </label>
      {file && preview && <video src={preview} controls className="max-h-64 w-full" />}
      <button className="rounded bg-blue-700 px-4 py-2 text-white disabled:opacity-50" disabled={!file}>เผยแพร่</button>
    </fieldset>
    <p role="status" className="mt-3">{message}</p>
  </form>;
}
