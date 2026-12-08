"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Search, Target, Hammer, Users, TrendingUp, ShieldCheck, Eye, Handshake, MapPin, ChevronRight } from "lucide-react";
import { useBooking } from "@/components/Booking";
import { Eyebrow, SectionHead, CTABand, CheckList } from "@/components/Shared";

const steps = [
  { icon: Search, t:"Understand the Process", d:"We shadow how work actually flows — the WhatsApp threads, spreadsheets, camera rooms and inboxes where it really happens. No assumptions, no slideware.", out:"A mapped current-state process & a clear problem statement", dur:"Week 1" },
  { icon: Target, t:"Define a Useful Outcome", d:"Together we pick one measurable outcome for phase one: response time cut, hours saved, incidents caught. If we can't measure it, we don't build it yet.", out:"One agreed success metric + a focused first-phase scope", dur:"Week 1–2" },
  { icon: Hammer, t:"Build a Focused Solution", d:"We build the smallest system that delivers that outcome, connected to the tools you already use — CRM, WhatsApp, ERP, your existing cameras.", out:"A working system in your real environment", dur:"Weeks 2–6" },
  { icon: Users, t:"Test With Real Users", d:"Your team runs it on real work. We observe, measure against the agreed metric, and remove every friction point we find.", out:"Validated results, measured against the target", dur:"Weeks 4–8" },
  { icon: TrendingUp, t:"Improve & Support", d:"Only with evidence in hand do we scale — more workflows, more sites, more users. Ongoing support, tuning and reporting keep it improving.", out:"A scaling roadmap backed by real numbers", dur:"Ongoing" },
];

const values = [
  { icon: Eye, t:"Problem before technology", d:"If a spreadsheet fix solves it, we'll tell you. We sell outcomes, not algorithms." },
  { icon: ShieldCheck, t:"Human-in-the-loop, always", d:"AI flags, drafts and suggests. People approve what matters. Every action is logged." },
  { icon: Handshake, t:"Honest feasibility first", d:"Pilots before promises — especially for CCTV AI, where your camera quality decides what's possible." },
];

export default function AboutPage(){
  const { open } = useBooking();
  const [step,setStep]=useState(0);
  const SIcon = steps[step].icon;
  return (
    <div>
      <section className="bg-white border-b border-slate-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(800px_360px_at_85%_-10%,rgba(14,165,233,.13),transparent)]"/>
        <div className="relative max-w-7xl mx-auto px-4 py-16 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <Eyebrow>ABOUT & PROCESS</Eyebrow>
            <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight mt-4 text-slate-900 leading-[1.05]">We start with the problem. <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-emerald-500">The technology follows.</span></h1>
            <p className="text-slate-600 text-lg leading-relaxed mt-5">CleanSphere Innovations Private Limited is a Greater Noida-based technology team building AI, automation, computer vision and custom software for startups, SMEs and established enterprises across India.</p>
            <p className="flex items-center gap-2 text-sm font-semibold text-slate-700 mt-4"><MapPin size={16} className="text-emerald-600"/> Greater Noida, Uttar Pradesh · Serving clients across India, remotely & on-site</p>
            <div className="flex flex-wrap gap-3 mt-7">
              <button onClick={()=>open()} className="bg-gradient-to-r from-sky-600 to-emerald-600 text-white font-bold px-6 py-3.5 rounded-full flex items-center gap-2 shadow-lg">Book a Discovery Call <ArrowRight size={16}/></button>
              <Link href="/work" className="font-bold px-6 py-3.5 rounded-full border border-slate-300 hover:border-sky-400">See Our Work</Link>
            </div>
          </div>
          <img src="https://images.pexels.com/photos/8102000/pexels-photo-8102000.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="Team at work" className="rounded-[28px] w-full h-[360px] object-cover shadow-xl"/>
        </div>
      </section>

      {/* VALUES */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <SectionHead eyebrow="HOW WE THINK" title="Three commitments on every engagement"/>
        <div className="grid md:grid-cols-3 gap-5 mt-10">
          {values.map(v=>{ const Icon=v.icon; return (
            <div key={v.t} className="bg-white border border-slate-200 rounded-3xl p-7 hover:shadow-xl hover:shadow-sky-100 hover:-translate-y-1 transition">
              <span className="w-12 h-12 bg-gradient-to-br from-sky-500 to-emerald-500 text-white rounded-2xl flex items-center justify-center shadow"><Icon size={22}/></span>
              <h3 className="font-display font-bold text-lg mt-4 text-slate-900">{v.t}</h3><p className="text-slate-600 text-sm leading-relaxed mt-2">{v.d}</p>
            </div>)})}
        </div>
      </section>

      {/* INTERACTIVE PROCESS */}
      <section className="bg-[#0b1e3a] py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(700px_300px_at_10%_0%,rgba(14,165,233,.2),transparent)]"/>
        <div className="relative max-w-7xl mx-auto px-4">
          <SectionHead light eyebrow="OUR 5-STEP PROCESS" title="Click through a typical engagement" sub="Timelines are indicative for a focused first phase — larger platforms run the same loop per milestone."/>
          <div className="grid lg:grid-cols-[340px_1fr] gap-6 mt-12">
            <div className="space-y-2">
              {steps.map((s,i)=>{ const Icon=s.icon; return (
                <button key={s.t} onClick={()=>setStep(i)} className={`w-full flex items-center gap-3.5 p-4 rounded-2xl border text-left transition ${step===i?"bg-white border-white shadow-xl":"bg-white/5 border-white/10 hover:bg-white/10"}`}>
                  <span className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${step===i?"bg-gradient-to-br from-sky-500 to-emerald-500 text-white":"bg-white/10 text-slate-300"}`}><Icon size={18}/></span>
                  <span className="flex-1"><span className={`block text-[10px] font-bold tracking-widest ${step===i?"text-sky-600":"text-slate-400"}`}>STEP {i+1} · {s.dur.toUpperCase()}</span><span className={`block font-bold text-[15px] ${step===i?"text-slate-900":"text-white"}`}>{s.t}</span></span>
                  <ChevronRight size={16} className={step===i?"text-sky-600":"text-slate-500"}/>
                </button>)})}
            </div>
            <div className="bg-white rounded-[24px] p-8 sm:p-10 shadow-2xl">
              <span className="w-14 h-14 bg-gradient-to-br from-sky-500 to-emerald-500 text-white rounded-2xl flex items-center justify-center shadow-lg"><SIcon size={26}/></span>
              <p className="text-[11px] font-bold tracking-[0.2em] text-sky-600 mt-6">STEP {step+1} OF 5 · TYPICALLY {steps[step].dur.toUpperCase()}</p>
              <h3 className="font-display font-bold text-3xl mt-2 text-slate-900">{steps[step].t}</h3>
              <p className="text-slate-600 text-lg leading-relaxed mt-3 max-w-2xl">{steps[step].d}</p>
              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5 mt-7 flex gap-3">
                <ShieldCheck className="text-emerald-600 shrink-0 mt-0.5" size={20}/>
                <div><p className="text-[11px] font-bold tracking-widest text-emerald-600">WHAT YOU RECEIVE</p><p className="font-bold text-emerald-950 mt-1">{steps[step].out}</p></div>
              </div>
              <div className="flex gap-2 mt-7">{steps.map((_,i)=><button key={i} onClick={()=>setStep(i)} className={`h-2 rounded-full transition-all ${step===i?"w-10 bg-gradient-to-r from-sky-500 to-emerald-500":"w-2.5 bg-slate-200"}`}/>)}</div>
            </div>
          </div>
        </div>
      </section>

      {/* WHO WE SERVE */}
      <section className="max-w-7xl mx-auto px-4 py-16 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <Eyebrow>WHO WE SERVE</Eyebrow>
          <h2 className="font-display font-bold text-3xl sm:text-4xl mt-4 text-slate-900 leading-tight">From a 5-person startup to a multi-site enterprise</h2>
          <p className="text-slate-600 leading-relaxed mt-4">The bottlenecks rhyme at every size: enquiries that wait, admin that repeats, documents that pile up, cameras that only record. The scale changes — the method doesn&apos;t.</p>
          <Link href="/industries" className="inline-flex items-center gap-2 font-bold text-sky-700 mt-5 hover:gap-3 transition-all">Explore industries we serve <ArrowRight size={16}/></Link>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          {[["Startups","AI-enabled MVPs, shipped fast"],["SMEs","Automation leverage without enterprise bloat"],["Enterprises","RAG, agents & vision at site scale"],["Institutions","Campuses, clinics, public-area monitoring"]].map(([t,d])=>(
            <div key={t} className="bg-white border border-slate-200 rounded-3xl p-6 hover:shadow-lg transition"><h3 className="font-display font-bold text-slate-900">{t}</h3><p className="text-sm text-slate-500 mt-1.5 leading-relaxed">{d}</p></div>
          ))}
        </div>
      </section>

      <CTABand/>
    </div>
  );
}
