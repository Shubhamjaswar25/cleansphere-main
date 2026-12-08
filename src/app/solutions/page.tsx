"use client";
import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Clock3, Target, Info, ChevronDown, Zap, Building2, LayoutGrid } from "lucide-react";
import { solutions } from "@/lib/data";
import { useBooking } from "@/components/Booking";
import { Eyebrow, SectionHead, CTABand, CheckList } from "@/components/Shared";

function SolutionsInner(){
  const { open } = useBooking();
  const params = useSearchParams();
  const focus = params.get("focus");
  const [filter,setFilter]=useState<"all"|"quick"|"enterprise">("all");
  const [expanded,setExpanded]=useState<string|null>(focus);
  const refs = useRef<Record<string, HTMLDivElement|null>>({});

  useEffect(()=>{ if(focus){ setExpanded(focus); setTimeout(()=>refs.current[focus]?.scrollIntoView({behavior:"smooth",block:"center"}),350); } },[focus]);

  const shown = solutions.filter(s=>filter==="all"||s.category===filter);

  return (
    <div>
      <section className="bg-white border-b border-slate-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(800px_360px_at_80%_-10%,rgba(14,165,233,.13),transparent),radial-gradient(600px_300px_at_0%_20%,rgba(16,185,129,.1),transparent)]"/>
        <div className="relative max-w-7xl mx-auto px-4 py-16 text-center">
          <Eyebrow>SOLUTIONS</Eyebrow>
          <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight mt-4 text-slate-900">8 solutions. <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-emerald-500">One starting point: yours.</span></h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto mt-4 leading-relaxed">Filter by how fast you want to start. Every solution names the problem it solves, what&apos;s included, and how long a focused first phase takes.</p>
          <div className="flex justify-center gap-2 mt-8 flex-wrap">
            {[{v:"all",l:"All 8 Solutions",icon:LayoutGrid},{v:"quick",l:"Quicker-Entry Wins",icon:Zap},{v:"enterprise",l:"Enterprise & Custom AI",icon:Building2}].map(f=>{ const Icon=f.icon; return (
              <button key={f.v} onClick={()=>setFilter(f.v as any)} className={`px-5 py-3 rounded-full text-sm font-bold border flex items-center gap-2 transition ${filter===f.v?"bg-slate-900 text-white border-slate-900 shadow-lg":"bg-white border-slate-200 hover:border-sky-400"}`}><Icon size={16}/>{f.l}<span className={`text-[11px] px-2 py-0.5 rounded-full ${filter===f.v?"bg-white/20":"bg-slate-100"}`}>{f.v==="all"?8:solutions.filter(s=>s.category===f.v).length}</span></button>)})}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-14 space-y-5">
        {shown.map(s=>{ const Icon=s.icon; const isOpen=expanded===s.id; return (
          <div key={s.id} ref={el=>{refs.current[s.id]=el}} className={`bg-white border rounded-[24px] overflow-hidden transition-all duration-300 ${isOpen?"border-sky-300 shadow-xl shadow-sky-100":"border-slate-200 hover:border-sky-200 hover:shadow-lg"}`}>
            <button onClick={()=>setExpanded(isOpen?null:s.id)} className="w-full text-left p-6 sm:p-7 flex gap-5 items-start">
              <span className={`w-13 h-13 sm:w-14 sm:h-14 w-[52px] h-[52px] rounded-2xl flex items-center justify-center text-white shadow shrink-0 ${s.flagship?"bg-[#0b1e3a] text-emerald-400":"bg-gradient-to-br from-sky-500 to-emerald-500"}`}><Icon size={24}/></span>
              <span className="flex-1 min-w-0">
                <span className="flex flex-wrap items-center gap-2">
                  <span className="text-slate-300 font-display font-bold text-sm">{s.num}</span>
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full tracking-wide ${s.category==="quick"?"bg-amber-50 text-amber-700 border border-amber-200":"bg-sky-50 text-sky-700 border border-sky-200"}`}>{s.tag.toUpperCase()}</span>
                  {s.flagship && <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-emerald-600 text-white tracking-wide">★ FLAGSHIP DIFFERENTIATOR</span>}
                </span>
                <span className="block font-display font-bold text-xl sm:text-2xl text-slate-900 mt-1.5">{s.title}</span>
                <span className="flex items-center gap-1.5 text-sm mt-1.5"><Target size={15} className="text-red-500 shrink-0"/><span className="text-slate-600"><b className="text-slate-800">Solves:</b> {s.solves}</span></span>
              </span>
              <span className={`w-9 h-9 rounded-full border flex items-center justify-center shrink-0 transition ${isOpen?"rotate-180 bg-slate-900 text-white border-slate-900":"border-slate-200 text-slate-500"}`}><ChevronDown size={17}/></span>
            </button>
            {isOpen && (
              <div className="px-6 sm:px-7 pb-7 pt-1 grid lg:grid-cols-[1.4fr_1fr] gap-7 border-t border-slate-100">
                <div>
                  <p className="text-slate-600 leading-relaxed mt-4">{s.desc}</p>
                  <p className="text-[11px] font-bold tracking-widest text-slate-400 mt-6 mb-3">WHAT&apos;S INCLUDED</p>
                  <div className="grid sm:grid-cols-2 gap-x-5"><CheckList items={s.features}/></div>
                </div>
                <div className="space-y-3 lg:pt-4">
                  <div className="bg-gradient-to-br from-sky-50 to-emerald-50 border border-sky-100 rounded-2xl p-5">
                    <p className="text-[11px] font-bold tracking-widest text-sky-700">EXPECTED OUTCOME</p>
                    <p className="font-display font-bold text-lg text-slate-900 mt-1">{s.outcome}</p>
                    <p className="flex items-center gap-1.5 text-sm text-slate-600 mt-2"><Clock3 size={15} className="text-emerald-600"/> {s.timeline}</p>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={()=>open(s.id==="vision"?"pilot":"consultation")} className="flex-1 bg-gradient-to-r from-sky-600 to-emerald-600 text-white font-bold py-3 rounded-xl text-sm flex items-center justify-center gap-1.5 hover:brightness-110">{s.id==="vision"?"Request 48-Hr Pilot":"Start With This"} <ArrowRight size={15}/></button>
                    <Link href="/contact" className="px-4 py-3 rounded-xl border border-slate-200 font-bold text-sm hover:border-sky-400 flex items-center">Scope It</Link>
                  </div>
                </div>
              </div>
            )}
          </div>)})}
        {shown.length===0 && <p className="text-center text-slate-500 py-10">No solutions in this filter.</p>}
      </section>

      {/* GOOD TO KNOW */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="bg-amber-50 border border-amber-200/80 rounded-[24px] p-7 sm:p-9 grid md:grid-cols-[auto_1fr_1fr] gap-7">
          <span className="w-12 h-12 bg-amber-400 text-white rounded-2xl flex items-center justify-center shadow"><Info size={22}/></span>
          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] text-amber-700">GOOD TO KNOW — CCTV AI</p>
            <h3 className="font-display font-bold text-xl text-slate-900 mt-2">We pilot before we promise</h3>
            <p className="text-slate-600 text-sm leading-relaxed mt-2">Detection quality depends on your existing camera resolution, placement, lighting and network. That&apos;s why every vision engagement starts with a <b>pilot / feasibility check</b> on your real feeds — we show you what your cameras can actually detect before any larger rollout is scoped.</p>
          </div>
          <div>
            <p className="text-[11px] font-bold tracking-[0.2em] text-amber-700">GOOD TO KNOW — AI SYSTEMS</p>
            <h3 className="font-display font-bold text-xl text-slate-900 mt-2">Scoped, grounded & human-in-the-loop</h3>
            <p className="text-slate-600 text-sm leading-relaxed mt-2">Our assistants answer only from your approved documents and act only through approved tools. Sensitive steps require <b>human review and approval</b>, every action is logged, and your data is never used to train public models.</p>
          </div>
        </div>
      </section>

      <CTABand title="Not sure which solution fits?" sub="That's normal — most clients start with a symptom, not a solution. Book a free discovery call and we'll map your bottleneck to the right first phase."/>
    </div>
  );
}

export default function SolutionsPage(){ return <Suspense fallback={<div className="py-24 text-center text-slate-500">Loading solutions…</div>}><SolutionsInner/></Suspense>; }
