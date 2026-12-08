"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, AlertCircle, CheckCircle2, TrendingUp } from "lucide-react";
import { industries } from "@/lib/data";
import { useBooking } from "@/components/Booking";
import { Eyebrow, CTABand } from "@/components/Shared";

export default function IndustriesPage(){
  const { open } = useBooking();
  const [active,setActive]=useState(industries[0]);
  const Icon = active.icon;
  return (
    <div>
      <section className="bg-white border-b border-slate-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(800px_360px_at_85%_-10%,rgba(14,165,233,.13),transparent)]"/>
        <div className="relative max-w-7xl mx-auto px-4 py-16 text-center">
          <Eyebrow>INDUSTRIES WE SERVE</Eyebrow>
          <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight mt-4 text-slate-900">Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-emerald-500">your kind of operation</span></h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto mt-4">Select your sector to see the exact bottleneck we usually fix first — and the tailored solution stack behind it.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex gap-2 overflow-x-auto pb-3 -mx-4 px-4 lg:flex-wrap lg:justify-center">
          {industries.map(ind=>{ const I=ind.icon; const on=active.id===ind.id; return (
            <button key={ind.id} onClick={()=>setActive(ind)} className={`shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-full border text-sm font-bold transition ${on?"bg-slate-900 text-white border-slate-900 shadow-lg":"bg-white border-slate-200 hover:border-sky-400 text-slate-700"}`}><I size={16} className={on?"text-emerald-400":"text-sky-600"}/>{ind.name}</button>)})}
        </div>

        <div key={active.id} className="mt-6 bg-white border border-slate-200 rounded-[28px] overflow-hidden grid lg:grid-cols-2 shadow-sm">
          <div className="relative min-h-[280px] lg:min-h-full">
            <img src={active.img} alt={active.name} className="absolute inset-0 w-full h-full object-cover"/>
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b1e3a]/85 via-[#0b1e3a]/20 to-transparent"/>
            <div className="absolute bottom-0 p-7">
              <span className="w-12 h-12 bg-white text-slate-900 rounded-2xl flex items-center justify-center shadow-lg"><Icon size={22}/></span>
              <h2 className="font-display text-white font-bold text-3xl mt-4">{active.name}</h2>
              <p className="inline-flex items-center gap-2 bg-emerald-500 text-white text-sm font-bold px-3.5 py-1.5 rounded-full mt-3"><TrendingUp size={15}/> {active.metric}</p>
            </div>
          </div>
          <div className="p-7 sm:p-10">
            <div className="bg-red-50 border border-red-100 rounded-2xl p-5 flex gap-3">
              <AlertCircle className="text-red-500 shrink-0 mt-0.5" size={19}/>
              <div><p className="text-[11px] font-bold tracking-widest text-red-600">THE USUAL BOTTLENECK</p><p className="font-semibold text-slate-800 mt-1 leading-relaxed">{active.pain}</p></div>
            </div>
            <p className="text-[11px] font-bold tracking-[0.2em] text-slate-400 mt-7 mb-3">TAILORED SOLUTION STACK</p>
            <ul className="space-y-3">
              {active.solutions.map(s=><li key={s} className="flex gap-3 items-start bg-slate-50 hover:bg-sky-50 border border-slate-100 rounded-2xl px-4 py-3.5 transition"><CheckCircle2 size={18} className="text-emerald-500 shrink-0 mt-0.5"/><span className="font-medium text-slate-800 text-[15px]">{s}</span></li>)}
            </ul>
            <div className="flex flex-wrap gap-3 mt-8">
              <button onClick={()=>open()} className="bg-gradient-to-r from-sky-600 to-emerald-600 text-white font-bold px-6 py-3.5 rounded-full flex items-center gap-2 shadow-lg shadow-sky-600/20">Discuss {active.name.split(" &")[0]} <ArrowRight size={16}/></button>
              <Link href="/solutions" className="font-bold px-6 py-3.5 rounded-full border border-slate-300 hover:border-sky-400">Browse Solutions</Link>
            </div>
          </div>
        </div>

        {/* Grid overview */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-10">
          {industries.map(ind=>{ const I=ind.icon; return (
            <button key={ind.id} onClick={()=>{ setActive(ind); window.scrollTo({top:240,behavior:"smooth"}); }} className={`text-left bg-white border rounded-3xl p-5 transition hover:-translate-y-0.5 hover:shadow-lg ${active.id===ind.id?"border-sky-400 ring-2 ring-sky-100":"border-slate-200"}`}>
              <I size={21} className="text-sky-600"/><h3 className="font-bold text-sm mt-3 leading-snug text-slate-900">{ind.name}</h3><p className="text-[12px] text-slate-500 mt-1.5 leading-relaxed line-clamp-2">{ind.metric}</p>
            </button>)})}
        </div>
      </section>

      <CTABand title="Your industry, your first win" sub="Every sector above started with a single workflow or a single camera feed. Tell us where work piles up in yours."/>
    </div>
  );
}
