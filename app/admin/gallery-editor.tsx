'use client';
import { useState } from 'react';
import type { Album, SubActivity } from '@/src/data/gallery';
import type { Catalog, Entry } from '@/src/server/gallery';
import type { Heading } from '@/src/server/gallery-headings';
import { saveEntry, saveHeading } from './edit-gallery';
import Publisher from './publisher';
import PhotoList from './photo-list';

const labels = {class:'คลาส',robot:'หุ่นยนต์',station:'สถานที่เรียน',event:'กิจกรรม',rewards:'รางวัล',banner:'วิดีโอแบนเนอร์'};
const input = 'mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900';
const blank = (): Entry => ({id:0,revision:0,title:'',text:'',images:[],thumbnail:''});

function TextField({label,value,change,long=false,required=false,limit=500}: {
  label:string;value?:string;change:(value:string)=>void;long?:boolean;required?:boolean;limit?:number;
}) {
  const props = {value:value ?? '',maxLength:limit,required,className:input,onChange:(e:React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement>)=>change(e.target.value)};
  return <label className="block">{label}{long ? <textarea {...props} rows={3} /> : <input {...props} />}</label>;
}

export default function GalleryEditor({initial,headings}: {initial:Catalog; headings:Heading[]}) {
  const [names,setNames] = useState(headings);
  const [catalog,setCatalog] = useState(initial);
  const [section,setSection] = useState<keyof typeof labels>('class');
  const [draft,setDraft] = useState<Entry>(()=>initial.class[0] ?? blank());
  const [dirty,setDirty] = useState(false);
  const [busy,setBusy] = useState(false);
  const [status,setStatus] = useState('');
  const heading = names.find(h=>h.key===section);
  const singleton = section === 'robot' || section === 'station';
  const detailed = section === 'event' || section === 'rewards';
  const list = section === 'banner' ? [] : catalog[section];
  const photos = [...new Set([draft.thumbnail,...draft.images].filter(Boolean))];
  function choose(next: keyof typeof labels,item?: Entry) {
    if (dirty && !window.confirm('ออกจากรายการนี้โดยทิ้งการแก้ไขที่ยังไม่ได้บันทึก?')) return;
    setSection(next);setDraft(item ?? blank());setDirty(false);setStatus('');
  }
  function update(values: Partial<Album>) {
    setDraft(prev=>({...prev,...values}));setDirty(true);setStatus('');
  }
  function changeSub(i:number,values:Partial<SubActivity>) {
    update({subActivities:draft.subActivities?.map((sub,n)=>n === i ? {...sub,...values} : sub)});
  }
  async function persist(remove=false) {
    if (section === 'banner' || busy) return;
    if (remove && !window.confirm('ลบ “'+draft.title+'” ออกจากหน้าเว็บ?')) return;
    if (!remove && !draft.thumbnail) {setStatus('กรุณาเพิ่มรูปปกก่อนบันทึก');return;}
    setBusy(true);
    try {
      const result = await saveEntry(section, draft.id || null, draft.revision, remove ? null : draft);
      if ('error' in result) {setStatus(result.error || 'บันทึกไม่สำเร็จ');return;}
      const saved = {...draft,id:result.id,revision:result.revision};
      const items = remove ? list.filter(e=>e.id!==draft.id) : draft.id ? list.map(e=>e.id===draft.id?saved:e) : [saved,...list];
      setCatalog({...catalog,[section]:items});setDraft(remove ? items[0] ?? blank() : saved);
      setDirty(false);setStatus(remove ? 'ลบรายการแล้ว' : 'บันทึกและเผยแพร่แล้ว');
    } catch {setStatus('บันทึกไม่สำเร็จ กรุณาลองอีกครั้ง');}
    finally {setBusy(false);}
  }
  return <div>
    <nav aria-label="หมวดที่จัดการ" className="mb-6 flex flex-wrap gap-2">
      {(Object.keys(labels) as (keyof typeof labels)[]).map(key=><button key={key} disabled={busy} aria-pressed={section===key}
        className={'rounded-full border px-4 py-2 text-sm '+(section===key?'border-blue-700 bg-blue-700 text-white':'border-slate-300 bg-white')}
        onClick={()=>{if(key!==section) choose(key,key==='banner'?undefined:catalog[key][0]);}}>{labels[key]}</button>)}
    </nav>
    {heading && <details key={heading.key} className="mb-5 rounded-lg border p-3">
      <summary className="cursor-pointer">แก้ชื่อแท็บและหัวข้อหน้าเว็บ</summary>
      <form className="mt-4 grid gap-3" onSubmit={async e=>{
        e.preventDefault();
        const fields=new FormData(e.currentTarget);
        const th=String(fields.get('th')).trim(), en=String(fields.get('en')).trim(), title=String(fields.get('title')).trim();
        setBusy(true);
        try {
          const result=await saveHeading(heading.key,heading.revision,th,en,title);
          if (result.error) setStatus(result.error);
          else {setNames(names.map(h=>h.key===heading.key?{...h,th,en,title,revision:heading.revision+1}:h));setStatus('บันทึกชื่อหมวดแล้ว');}
        } catch {setStatus('บันทึกชื่อหมวดไม่สำเร็จ');}
        finally {setBusy(false);}
      }}>
        {([['th','ชื่อแท็บภาษาไทย'],['en','ชื่อแท็บภาษาอังกฤษ'],['title','หัวข้อหน้าเว็บ']] as const).map(([key,label])=><label key={key}>{label}<input className={input} required maxLength={100} name={key} defaultValue={heading[key]} /></label>)}
        <button disabled={busy} className="justify-self-start rounded-lg border px-4 py-2">บันทึกชื่อหมวด</button>
      </form></details>}
    {section==='banner' ? <Publisher onBusy={setBusy} /> : <form onSubmit={e=>{e.preventDefault();void persist();}}>
      <fieldset disabled={busy} className="space-y-4">
        {!singleton && <div className="flex items-end gap-3"><label className="min-w-0 flex-1">เลือกรายการ
          <select className={input} value={draft.id} onChange={e=>choose(section,list.find(item=>item.id===Number(e.target.value)))}>
            {!draft.id && <option value={0}>รายการใหม่</option>}
            {list.map(item=><option key={item.id} value={item.id}>{item.title}</option>)}
          </select></label><button type="button" className="rounded-lg border px-3 py-2" onClick={()=>choose(section)}>+ เพิ่มรายการ</button></div>}
        <TextField label="ชื่อ" value={draft.title} required limit={240} change={title=>update({title})} />
        <TextField label="รายละเอียด" value={draft.text} long limit={10000} change={text=>update({text})} />
        {detailed && <>
          <div className="grid gap-3 sm:grid-cols-2"><TextField label="วันที่" value={draft.date} change={date=>update({date})} />
          <TextField label="สถานที่" value={draft.location} change={location=>update({location})} /></div>
          <TextField label="ชื่อรางวัล" value={draft.awardTitle} change={awardTitle=>update({awardTitle})} />
          <TextField label="รายชื่อผู้ได้รับรางวัล (คนละบรรทัด)" long limit={10000} value={draft.winners?.join('\n')} change={v=>update({winners:v.split('\n')})} />
        </>}
        <PhotoList key={section+':'+draft.id} images={photos} cover onBusy={setBusy} onChange={images=>update({images,thumbnail:images[0] ?? ''})} />
        {detailed && <details className="rounded-lg border p-3" key={section+draft.id}><summary className="cursor-pointer font-semibold">กิจกรรมย่อย ({draft.subActivities?.length ?? 0})</summary>
          {draft.subActivities?.map((sub,i)=><div key={sub.id} className="my-4 space-y-3 border-t pt-3">
            <TextField label={'ชื่อกิจกรรมย่อย '+(i+1)} value={sub.title} limit={240} change={title=>changeSub(i,{title})} />
            <TextField label="คำอธิบาย" long value={sub.description} limit={10000} change={description=>changeSub(i,{description})} />
            <TextField label="วันที่กิจกรรมย่อย" value={sub.date} change={date=>changeSub(i,{date})} />
            <PhotoList images={sub.images} onBusy={setBusy} onChange={images=>changeSub(i,{images})} />
            <button type="button" className="text-red-700" onClick={()=>update({subActivities:draft.subActivities?.filter((_,n)=>n!==i)})}>เอากิจกรรมย่อยออก</button>
          </div>)}
          <button className="mt-3 text-blue-800" type="button" onClick={()=>update({subActivities:[...(draft.subActivities ?? []),{id:Math.max(0,...(draft.subActivities ?? []).map(s=>s.id))+1,title:'',images:[]}]})}>+ เพิ่มกิจกรรมย่อย</button>
        </details>}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
          <button className="rounded-lg bg-blue-700 px-5 py-2 text-white disabled:opacity-50" disabled={!dirty}>บันทึกและเผยแพร่</button>
          {draft.id!==0 && !singleton && <button type="button" className="text-sm text-red-700" onClick={()=>void persist(true)}>ลบรายการ</button>}
        </div>
      </fieldset>
      <p role="status" className="mt-3">{busy ? 'กำลังดำเนินการ…' : status}</p>
      <a className="mt-2 inline-block text-blue-800 underline" href={'/moments-and-achievements?tab='+section} target="_blank" rel="noreferrer">ดูหมวด{labels[section]}บนเว็บไซต์ ↗</a>
    </form>}
  </div>;
}
