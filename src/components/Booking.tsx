"use client";
import { createContext, useContext, useState, ReactNode } from "react";
import { X, CalendarCheck, Clock, CheckCircle2, Loader2, Leaf } from "lucide-react";

const Ctx = createContext<{ open: (type?: string) => void }>({ open: () => {} });
export const useBooking = () => useContext(Ctx);

const times = ["10:00 AM","11:30 AM","2:00 PM","3:30 PM","5:00 PM"];
const topics = ["AI & Automation","Computer Vision / CCTV AI","Chatbot / WhatsApp Assistant","Custom Software / App","Document AI","Not sure — help me scope it"];

export function BookingProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [type, setType] = useState("consultation");
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name:"", email:"", phone:"", company:"", topic: topics[0], date:"", time: times[0], details:"" });

  const open = (t = "consultation") => {
    setType(t);
    setStep(1);
    setLoading(false);
    setForm({ name:"", email:"", phone:"", company:"", topic: topics[0], date:"", time: times[0], details:"" });
    setOpen(true);
  };
  const close = () => {
    setOpen(false);
    setStep(1);
    setLoading(false);
    setForm({ name:"", email:"", phone:"", company:"", topic: topics[0], date:"", time: times[0], details:"" });
  };

  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }));

  async function submit() {
    setLoading(true);
    try {
      await fetch("/api/leads", { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify({ ...form, type, problems:[form.topic], details: form.details || `Discovery call request — ${form.topic}` }) });
    } catch {}
    setLoading(false); setStep(3);
  }

  // next 7 days
  const days = Array.from({length:7},(_,i)=>{ const d=new Date(); d.setDate(d.getDate()+i+1); return d; });

  return (
    <Ctx.Provider value={{ open }}>
      {children}
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm" onClick={close} />
          <div className="relative bg-white w-full sm:max-w-lg sm:rounded-3xl rounded-t-3xl shadow-2xl max-h-[92vh] overflow-y-auto">
            <div className="bg-[#0b1e3a] px-6 py-5 sm:rounded-t-3xl flex items-start justify-between">
              <div>
                <p className="text-emerald-400 text-[11px] font-bold tracking-[0.2em]">FREE • 30 MINUTES • NO OBLIGATION</p>
                <h3 className="text-white font-display font-bold text-xl mt-1">{type=== "pilot" ? "Request a 48-Hour CCTV Pilot" : "Book a Discovery Call"}</h3>
                <p className="text-slate-300 text-sm mt-1">Tell us the problem. We&apos;ll map a focused first phase.</p>
              </div>
              <button onClick={close} className="text-slate-300 hover:text-white bg-white/10 rounded-full p-1.5"><X size={18}/></button>
            </div>

            {step===3 ? (
              <div className="p-8 text-center">
                <CheckCircle2 className="mx-auto text-emerald-500" size={56}/>
                <h4 className="font-display font-bold text-2xl mt-4">You&apos;re booked in, {form.name.split(" ")[0] || "friend"}!</h4>
                <p className="text-slate-600 text-sm mt-2 leading-relaxed">We&apos;ve saved your request{form.date ? <> for <b>{form.date}</b> at <b>{form.time}</b></> : null}. A CleanSphere consultant will confirm shortly on <b>{form.email}</b>{form.phone ? <> and WhatsApp <b>{form.phone}</b></> : null}.</p>
                <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 mt-5 text-left flex gap-3"><Leaf className="text-emerald-600 shrink-0 mt-0.5" size={18}/><p className="text-sm text-emerald-900">To make the call count, keep one example handy: a task repeated daily, a pile of documents, or a camera location you wish could alert you.</p></div>
                <button onClick={close} className="mt-6 w-full bg-slate-900 text-white font-semibold py-3 rounded-xl">Done</button>
              </div>
            ) : (
              <div className="p-6">
                <div className="flex gap-2 mb-6">{[1,2].map(s=><div key={s} className={`h-1.5 flex-1 rounded-full ${step>=s?"bg-gradient-to-r from-sky-500 to-emerald-500":"bg-slate-200"}`}/>)}</div>
                {step===1 && (
                  <div className="space-y-4">
                    <div><label className="text-xs font-bold text-slate-700 tracking-wide">WHAT SHOULD WE DISCUSS?</label>
                      <div className="flex flex-wrap gap-2 mt-2">{topics.map(t=><button key={t} onClick={()=>set("topic",t)} className={`text-[13px] px-3 py-2 rounded-full border font-medium transition ${form.topic===t?"bg-sky-600 text-white border-sky-600":"bg-white border-slate-200 hover:border-sky-400"}`}>{t}</button>)}</div></div>
                    <div className="grid grid-cols-2 gap-3">
                      <div><label className="text-xs font-bold text-slate-700">YOUR NAME *</label><input required value={form.name} onChange={e=>set("name",e.target.value)} placeholder="Priya Sharma" className="mt-1.5 w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"/></div>
                      <div><label className="text-xs font-bold text-slate-700">COMPANY</label><input value={form.company} onChange={e=>set("company",e.target.value)} placeholder="Acme Logistics" className="mt-1.5 w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"/></div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div><label className="text-xs font-bold text-slate-700">WORK EMAIL *</label><input type="email" value={form.email} onChange={e=>set("email",e.target.value)} placeholder="you@company.in" className="mt-1.5 w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"/></div>
                      <div><label className="text-xs font-bold text-slate-700">WHATSAPP / PHONE</label><input value={form.phone} onChange={e=>set("phone",e.target.value)} placeholder="+91 …" className="mt-1.5 w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-100"/></div>
                    </div>
                    <button disabled={!form.name || !form.email.includes("@")} onClick={()=>setStep(2)} className="w-full bg-gradient-to-r from-sky-600 to-emerald-600 text-white font-semibold py-3.5 rounded-xl disabled:opacity-40 hover:opacity-95 transition flex items-center justify-center gap-2">Pick a time <CalendarCheck size={17}/></button>
                  </div>
                )}
                {step===2 && (
                  <div className="space-y-5">
                    <div><label className="text-xs font-bold text-slate-700 flex items-center gap-1.5"><CalendarCheck size={14}/> PICK A DAY</label>
                      <div className="grid grid-cols-4 sm:grid-cols-7 gap-2 mt-2">{days.map(d=>{ const label=d.toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short"}); return <button key={label} onClick={()=>set("date",label)} className={`py-2.5 px-1 rounded-xl border text-center transition ${form.date===label?"bg-slate-900 text-white border-slate-900":"border-slate-200 hover:border-sky-400"}`}><span className="block text-[10px] font-bold opacity-70">{d.toLocaleDateString("en-IN",{weekday:"short"})}</span><span className="block text-sm font-bold">{d.getDate()}</span></button>})}</div></div>
                    <div><label className="text-xs font-bold text-slate-700 flex items-center gap-1.5"><Clock size={14}/> PICK A TIME (IST)</label>
                      <div className="flex flex-wrap gap-2 mt-2">{times.map(t=><button key={t} onClick={()=>set("time",t)} className={`px-4 py-2 rounded-full border text-sm font-medium ${form.time===t?"bg-sky-600 text-white border-sky-600":"border-slate-200"}`}>{t}</button>)}</div></div>
                    <div><label className="text-xs font-bold text-slate-700">ANYTHING WE SHOULD KNOW? (OPTIONAL)</label><textarea value={form.details} onChange={e=>set("details",e.target.value)} rows={3} placeholder="e.g. We have 14 CCTV cameras across 2 warehouses and leads pile up on WhatsApp…" className="mt-1.5 w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-sky-500"/></div>
                    <div className="flex gap-3"><button onClick={()=>setStep(1)} className="px-5 py-3 rounded-xl border border-slate-200 font-semibold text-sm">Back</button>
                    <button disabled={!form.date || loading} onClick={submit} className="flex-1 bg-gradient-to-r from-sky-600 to-emerald-600 text-white font-semibold py-3 rounded-xl disabled:opacity-40 flex items-center justify-center gap-2">{loading ? <><Loader2 className="animate-spin" size={17}/> Confirming…</> : "Confirm Discovery Call"}</button></div>
                  </div>
                )}
                <p className="text-[11px] text-slate-400 text-center mt-4">No spam, no obligation. Prefer talking now? WhatsApp us at +91 97947 95946.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </Ctx.Provider>
  );
}
