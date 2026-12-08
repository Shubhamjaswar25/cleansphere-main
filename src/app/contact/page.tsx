"use client";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2, Loader2, MessageCircle, Mail, Phone, MapPin, Clock3, Repeat2, Hourglass, Camera, Files, AppWindow, Sparkles } from "lucide-react";
import { WHATSAPP, EMAIL } from "@/lib/data";
import { Eyebrow } from "@/components/Shared";
import { useBooking } from "@/components/Booking";

const problemOptions = [
  { id:"manual", icon: Repeat2, label:"Repetitive Manual Tasks", hint:"Data entry, follow-ups, reporting done by hand", rec:"AI-Powered Business Automation" },
  { id:"leads", icon: Hourglass, label:"Slow Lead Follow-ups", hint:"Enquiries wait hours — or get missed entirely", rec:"AI Chatbots & WhatsApp Assistants" },
  { id:"cctv", icon: Camera, label:"Passive CCTV Cameras", hint:"Cameras record, but nobody gets alerted", rec:"Computer Vision & Smart CCTV (48-hr pilot)" },
  { id:"docs", icon: Files, label:"Document Overload", hint:"Invoices, PDFs & forms re-typed by hand", rec:"Document AI & OCR Automation" },
  { id:"app", icon: AppWindow, label:"Need Custom Web / App", hint:"Spreadsheets & off-the-shelf tools don't fit", rec:"Custom Business Software & Applications" },
];

const discoveryQs = [
  "What task is repeated every day in your business?",
  "Where do enquiries pile up — WhatsApp, email, calls?",
  "Do you already have CCTV cameras installed?",
];

function ContactInner(){
  const params = useSearchParams();
  const { open } = useBooking();
  const [selected,setSelected]=useState<string[]>([]);
  const [form,setForm]=useState({ name:"", email:"", phone:"", company:"", tools:"", details:"", budget:"" });
  const [loading,setLoading]=useState(false);
  const [done,setDone]=useState(false);
  const [leadId,setLeadId]=useState<number|null>(null);

  useEffect(()=>{ const q=params.get("q"); if(q!==null && discoveryQs[Number(q)]) setForm(f=>({...f, details: discoveryQs[Number(q)] + " "})); },[params]);

  const toggle = (id:string)=> setSelected(s=> s.includes(id) ? s.filter(x=>x!==id) : [...s, id]);
  const recommendations = useMemo(()=> problemOptions.filter(p=>selected.includes(p.id)), [selected]);
  const set = (k:string,v:string)=> setForm(f=>({...f,[k]:v}));

  async function submit(e: React.FormEvent){
    e.preventDefault(); setLoading(true);
    try {
      const res = await fetch("/api/leads",{ method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify({ ...form, type:"scoping", problems: selected.map(id=>problemOptions.find(p=>p.id===id)?.label||id) }) });
      const data = await res.json(); if(data.id) setLeadId(data.id);
    } catch {}
    setLoading(false); setDone(true); window.scrollTo({top:0,behavior:"smooth"});
  }

  const reset = () => {
    setSelected([]);
    setForm({ name:"", email:"", phone:"", company:"", tools:"", details:"", budget:"" });
    setLeadId(null);
    setDone(false);
  };

  if(done) return (
    <div className="max-w-3xl mx-auto px-4 py-20 text-center">
      <span className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto"><CheckCircle2 size={40}/></span>
      <h1 className="font-display font-bold text-4xl mt-6 text-slate-900">Thank you, {form.name.split(" ")[0]||"friend"} — request received{leadId?` (#${leadId})`:""}!</h1>
      <p className="text-slate-600 mt-3 leading-relaxed max-w-xl mx-auto">We&apos;ve saved your project scoping request. A CleanSphere consultant will reply to <b>{form.email}</b> within one business day with a suggested first phase{recommendations.length?<> — likely starting with <b>{recommendations[0].rec}</b></>:""}.</p>
      <div className="flex flex-wrap justify-center gap-3 mt-8">
        <a href={WHATSAPP} target="_blank" rel="noreferrer" className="bg-[#25D366] text-white font-bold px-6 py-3.5 rounded-full flex items-center gap-2"><MessageCircle size={17}/> Continue on WhatsApp</a>
        <button onClick={()=>{reset(); open();}} className="bg-slate-900 text-white font-bold px-6 py-3.5 rounded-full">Book a Discovery Call Instead</button>
        <button onClick={reset} className="bg-white border border-slate-300 text-slate-900 font-bold px-6 py-3.5 rounded-full">Submit Another Request</button>
      </div>
    </div>
  );

  return (
    <div>
      <section className="bg-white border-b border-slate-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(800px_360px_at_85%_-10%,rgba(14,165,233,.13),transparent)]"/>
        <div className="relative max-w-7xl mx-auto px-4 py-14">
          <Eyebrow>CONTACT & PROJECT SCOPING</Eyebrow>
          <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight mt-4 text-slate-900">Start Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-emerald-500">First Phase</span></h1>
          <p className="text-slate-600 text-lg max-w-2xl mt-4 leading-relaxed">Tick the problems that sound familiar. We&apos;ll instantly suggest a starting solution — then confirm the scope together on a free call.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12 grid lg:grid-cols-[1fr_380px] gap-8 items-start">
        <form onSubmit={submit} className="bg-white border border-slate-200 rounded-[28px] p-6 sm:p-9 shadow-sm">
          <p className="flex items-center gap-2 font-display font-bold text-xl text-slate-900"><span className="w-7 h-7 bg-gradient-to-br from-sky-500 to-emerald-500 text-white text-sm rounded-full flex items-center justify-center">1</span> What&apos;s slowing you down?</p>
          <p className="text-sm text-slate-500 mt-1.5 ml-9">Select all that apply — your recommendation updates live.</p>
          <div className="grid sm:grid-cols-2 gap-3 mt-5">
            {problemOptions.map(p=>{ const Icon=p.icon; const on=selected.includes(p.id); return (
              <button type="button" key={p.id} onClick={()=>toggle(p.id)} className={`text-left border rounded-2xl p-4.5 p-4 transition-all flex gap-3.5 ${on?"border-sky-500 bg-sky-50 ring-2 ring-sky-100 shadow":"border-slate-200 hover:border-sky-300 bg-white"}`}>
                <span className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${on?"bg-gradient-to-br from-sky-500 to-emerald-500 text-white":"bg-slate-100 text-slate-600"}`}><Icon size={19}/></span>
                <span className="flex-1"><span className="flex items-center justify-between gap-2"><span className="font-bold text-[14.5px] text-slate-900">{p.label}</span><span className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${on?"bg-sky-600 border-sky-600 text-white":"border-slate-300 text-transparent"}`}><CheckCircle2 size={13}/></span></span><span className="block text-[12.5px] text-slate-500 mt-0.5 leading-snug">{p.hint}</span></span>
              </button>)})}
            <div className="border border-dashed border-slate-300 rounded-2xl p-4 flex items-center gap-3 text-slate-500 bg-slate-50/60"><Sparkles size={18} className="text-amber-500 shrink-0"/><p className="text-[13px] leading-snug">Something else? Describe it in the details below — we&apos;ll map it.</p></div>
          </div>

          {recommendations.length>0 && (
            <div className="mt-5 bg-gradient-to-r from-sky-600 to-emerald-600 rounded-2xl p-5 text-white">
              <p className="text-[11px] font-bold tracking-[0.18em] text-sky-100">OUR SUGGESTED STARTING POINT</p>
              <p className="font-display font-bold text-lg mt-1.5">{recommendations.map(r=>r.rec).join("  +  ")}</p>
              <p className="text-sky-100 text-sm mt-1">We&apos;ll confirm feasibility, timeline and pricing on your free discovery call.</p>
            </div>
          )}

          <p className="flex items-center gap-2 font-display font-bold text-xl text-slate-900 mt-9"><span className="w-7 h-7 bg-gradient-to-br from-sky-500 to-emerald-500 text-white text-sm rounded-full flex items-center justify-center">2</span> Your current tools & details</p>
          <div className="mt-5 space-y-4">
            <div><label className="text-xs font-bold text-slate-700 tracking-wide">WHAT TOOLS DO YOU USE TODAY?</label>
              <input value={form.tools} onChange={e=>set("tools",e.target.value)} placeholder="e.g. WhatsApp Business, Tally, Excel, Zoho CRM, 14 Hikvision cameras…" className="mt-1.5 w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"/></div>
            <div><label className="text-xs font-bold text-slate-700 tracking-wide">TELL US ABOUT THE PROJECT</label>
              <textarea required value={form.details} onChange={e=>set("details",e.target.value)} rows={4} placeholder="What happens today, what does it cost you, and what would 'fixed' look like?" className="mt-1.5 w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"/></div>
            <div><label className="text-xs font-bold text-slate-700 tracking-wide">INDICATIVE BUDGET (OPTIONAL)</label>
              <div className="flex flex-wrap gap-2 mt-2">{["Under ₹1L","₹1–3L","₹3–10L","₹10L+","Not sure yet"].map(b=><button type="button" key={b} onClick={()=>set("budget",b)} className={`px-4 py-2 rounded-full border text-sm font-semibold transition ${form.budget===b?"bg-slate-900 text-white border-slate-900":"border-slate-200 hover:border-sky-400"}`}>{b}</button>)}</div></div>
          </div>

          <p className="flex items-center gap-2 font-display font-bold text-xl text-slate-900 mt-9"><span className="w-7 h-7 bg-gradient-to-br from-sky-500 to-emerald-500 text-white text-sm rounded-full flex items-center justify-center">3</span> Where should we reply?</p>
          <div className="grid sm:grid-cols-2 gap-4 mt-5">
            <div><label className="text-xs font-bold text-slate-700">YOUR NAME *</label><input required value={form.name} onChange={e=>set("name",e.target.value)} placeholder="Full name" className="mt-1.5 w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"/></div>
            <div><label className="text-xs font-bold text-slate-700">COMPANY</label><input value={form.company} onChange={e=>set("company",e.target.value)} placeholder="Company / organisation" className="mt-1.5 w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"/></div>
            <div><label className="text-xs font-bold text-slate-700">WORK EMAIL *</label><input required type="email" value={form.email} onChange={e=>set("email",e.target.value)} placeholder="you@company.in" className="mt-1.5 w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"/></div>
            <div><label className="text-xs font-bold text-slate-700">WHATSAPP / PHONE</label><input value={form.phone} onChange={e=>set("phone",e.target.value)} placeholder="+91 …" className="mt-1.5 w-full border border-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"/></div>
          </div>

          <button disabled={loading || selected.length===0} className="mt-8 w-full bg-gradient-to-r from-sky-600 to-emerald-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 disabled:opacity-40 hover:brightness-110 shadow-lg shadow-sky-600/20 text-[15px]">
            {loading ? <><Loader2 className="animate-spin" size={18}/> Sending…</> : <>Get My Scoped First Phase <ArrowRight size={18}/></>}
          </button>
          {selected.length===0 && <p className="text-center text-[12px] text-amber-600 font-semibold mt-2.5">↑ Select at least one problem area so we can suggest the right starting solution.</p>}
          <p className="text-center text-[11.5px] text-slate-400 mt-3">Free, no obligation. We reply within one business day. Your details are never shared.</p>
        </form>

        {/* Sidebar */}
        <aside className="space-y-5 lg:sticky lg:top-32">
          <div className="bg-[#0b1e3a] rounded-[24px] p-7 text-white">
            <p className="text-[11px] font-bold tracking-[0.2em] text-emerald-400">TALK TO US DIRECTLY</p>
            <h3 className="font-display font-bold text-2xl mt-2">CleanSphere Innovations Private Limited</h3>
            <div className="space-y-3.5 mt-5 text-sm">
              <p className="flex gap-3"><MapPin size={17} className="text-emerald-400 shrink-0 mt-0.5"/> Greater Noida, Uttar Pradesh, India</p>
              <a href="tel:+919794795946" className="flex gap-3 hover:text-emerald-300"><Phone size={17} className="text-emerald-400 shrink-0"/> +91 97947 95946</a>
              <a href={`mailto:${EMAIL}`} className="flex gap-3 hover:text-emerald-300 break-all"><Mail size={17} className="text-emerald-400 shrink-0"/> {EMAIL}</a>
              <p className="flex gap-3"><Clock3 size={17} className="text-emerald-400 shrink-0"/> Mon–Sat · Replies within 1 business day</p>
            </div>
            <a href={WHATSAPP} target="_blank" rel="noreferrer" className="mt-6 w-full bg-[#25D366] text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 hover:brightness-110"><MessageCircle size={18}/> Chat on WhatsApp</a>
            <button onClick={()=>open("pilot")} className="mt-2.5 w-full border border-white/25 font-bold py-3.5 rounded-xl hover:bg-white/10">Request a 48-Hour CCTV Pilot</button>
          </div>
          <div className="bg-white border border-slate-200 rounded-[24px] p-6">
            <p className="text-[11px] font-bold tracking-[0.18em] text-slate-400">BEFORE YOU WRITE — PONDER THESE</p>
            <div className="space-y-2.5 mt-3.5">
              {discoveryQs.map((q,i)=><button key={q} onClick={()=>set("details", q+" ")} className="w-full text-left flex gap-3 bg-slate-50 hover:bg-sky-50 border border-slate-100 rounded-2xl px-4 py-3 transition"><span className="w-6 h-6 rounded-full bg-gradient-to-br from-sky-500 to-emerald-500 text-white text-[11px] font-bold flex items-center justify-center shrink-0">{i+1}</span><span className="text-sm font-medium text-slate-700">{q}</span></button>)}
            </div>
            <p className="text-[11.5px] text-slate-400 mt-3">Click one to pre-fill your project details, then answer it in your own words.</p>
          </div>
        </aside>
      </section>
    </div>
  );
}

export default function ContactPage(){ return <Suspense fallback={<div className="py-24 text-center text-slate-500">Loading…</div>}><ContactInner/></Suspense>; }
