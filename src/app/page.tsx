"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Bot, Camera, Code2, FileText, Play, Zap, ShieldCheck, Clock3, MousePointerClick, Sparkles, MessageCircle, UserCheck, Trash2, Car, PackageCheck, ChevronRight, Star } from "lucide-react";
import { solutions } from "@/lib/data";
import { useBooking } from "@/components/Booking";
import { Eyebrow, SectionHead, CTABand, CheckList } from "@/components/Shared";

const pillars = [
  { icon: Bot, color:"from-sky-500 to-blue-600", title:"AI & Automation", desc:"Reduce manual work by automating lead follow-ups, data entry, reporting, and document handling.", stat:"Hours back, every week" },
  { icon: Camera, color:"from-emerald-500 to-teal-600", title:"Computer Vision", desc:"Turn compatible existing CCTV/IP feeds into real-time alerts and insights — with zero camera replacement.", stat:"No new hardware needed" },
  { icon: Code2, color:"from-violet-500 to-purple-600", title:"Custom Software", desc:"Build websites, dashboards, and web/mobile apps engineered around your real workflows.", stat:"Fits your process, exactly" },
  { icon: FileText, color:"from-amber-500 to-orange-600", title:"Document AI", desc:"Extract, classify, and process data from invoices, forms, and PDFs automatically.", stat:"No more re-typing" },
];

const process = [
  { t:"Understand the Process", d:"We sit with your team and map how work actually flows today — where it stalls, piles up, or gets re-typed.", out:"A clear problem statement" },
  { t:"Define a Useful Outcome", d:"Together we agree one measurable outcome for phase one: response time, hours saved, alerts that matter.", out:"Success metric, agreed upfront" },
  { t:"Build a Focused Solution", d:"We build the smallest version that delivers that outcome — connected to the tools you already use.", out:"A working first version" },
  { t:"Test With Real Users", d:"Your team uses it on real work. We watch, measure against the agreed outcome, and fix what friction remains.", out:"Validated with your team" },
  { t:"Improve & Support", d:"Scale to more workflows, sites, or users — only when the numbers say it makes sense. We stay on support.", out:"Scale with evidence" },
];

const feedEvents = [
  { icon: UserCheck, label:"Person detected", sub:"Gate A · Track #12", color:"bg-sky-500", time:"now" },
  { icon: Trash2, label:"Littering event flagged", sub:"Near dustbin · Zone 3", color:"bg-red-500", time:"12s" },
  { icon: Car, label:"Vehicle ANPR matched", sub:"DL-8C-**** · Whitelisted", color:"bg-emerald-500", time:"31s" },
  { icon: PackageCheck, label:"Packet counted", sub:"Conveyor Line 2 · #1,204", color:"bg-violet-500", time:"48s" },
];

function HeroVisual(){
  return (
    <div className="relative">
      <div className="absolute -inset-4 bg-gradient-to-br from-sky-400/20 via-transparent to-emerald-400/25 rounded-[32px] blur-xl"/>
      <div className="relative overflow-hidden rounded-[24px] border border-slate-700/70 bg-[#0B192C] shadow-2xl shadow-slate-900/30">
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <span className="text-white font-display font-bold text-[12px] sm:text-[14px] tracking-wide">LIVE CCTV AI • ZERO HARDWARE</span>
          </div>
          <div className="hidden sm:flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-400/10 px-2.5 py-1">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-70 animate-ping"/>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"/>
            </span>
            <span className="text-[9px] font-bold tracking-widest text-emerald-300">ACTIVE STREAM</span>
          </div>
        </div>

        <div className="p-3 sm:p-4">
          <div className="relative h-[220px] sm:h-[260px] overflow-hidden rounded-[12px] border border-sky-200/20 bg-[linear-gradient(145deg,#8da3a7_0%,#5f777e_38%,#a4af9d_68%,#718678_100%)] shadow-inner">
            <div className="absolute inset-0 opacity-30" style={{backgroundImage:"linear-gradient(rgba(255,255,255,.14) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,.12) 1px, transparent 1px)",backgroundSize:"38px 38px"}}/>

            {/* Stylized modern building frame */}
            <div className="absolute left-[4%] top-[10%] h-[66%] w-[46%] rounded-t-sm border border-slate-900/25 bg-slate-200/55">
              <div className="absolute inset-x-0 top-[18%] h-[3px] bg-slate-800/55"/><div className="absolute inset-x-0 top-[44%] h-[3px] bg-slate-800/45"/><div className="absolute left-[14%] top-0 h-full w-[3px] bg-slate-800/35"/><div className="absolute left-[48%] top-0 h-full w-[3px] bg-slate-800/35"/><div className="absolute left-[82%] top-0 h-full w-[3px] bg-slate-800/35"/>
            </div>
            <div className="absolute right-[2%] top-[7%] h-[72%] w-[48%] rounded-t-sm border border-slate-900/30 bg-slate-100/45">
              {[18,42,66].map((left)=><div key={left} className="absolute top-0 h-full w-[3px] bg-slate-800/30" style={{left:`${left}%`}}/>)}
              {[24,50,74].map((top)=><div key={top} className="absolute inset-x-0 h-[3px] bg-slate-800/35" style={{top:`${top}%`}}/>)}
            </div>

            {/* plaza and planted strip */}
            <div className="absolute inset-x-0 bottom-0 h-[34%] bg-[linear-gradient(155deg,#b7bdb5_0%,#d1d2c9_55%,#9ba69b_100%)]"/>
            <div className="absolute bottom-[24%] left-[3%] h-[8%] w-[50%] rounded-[50%] border-y border-emerald-900/20 bg-emerald-700/35"/>
            <div className="absolute bottom-[18%] right-[2%] h-[18%] w-[28%] rounded-t-full bg-emerald-900/35"><div className="absolute bottom-0 left-[12%] h-[75%] w-[8%] rotate-[18deg] bg-emerald-700/70"/><div className="absolute bottom-0 right-[22%] h-[85%] w-[8%] -rotate-[12deg] bg-emerald-700/70"/></div>

            {/* person detection */}
            <div className="absolute left-[31%] top-[31%] h-[52%] w-[13%]">
              <div className="absolute inset-0 border-2 border-sky-400 bg-sky-400/10 shadow-[0_0_16px_rgba(56,189,248,.25)]">
                <span className="absolute -top-[22px] left-0 whitespace-nowrap rounded-sm bg-sky-500 px-2 py-1 text-[9px] font-bold text-white shadow-lg">PERSON • 98%</span>
                <div className="absolute left-1/2 top-[8%] h-[20%] w-[42%] -translate-x-1/2 rounded-full bg-sky-300/75"/>
                <div className="absolute left-1/2 top-[25%] h-[38%] w-[70%] -translate-x-1/2 rounded-t-xl bg-sky-400/55"/>
                <div className="absolute bottom-[3%] left-[18%] h-[40%] w-[18%] -skew-x-[8deg] bg-sky-400/55"/><div className="absolute bottom-[3%] right-[18%] h-[40%] w-[18%] skew-x-[8deg] bg-sky-400/55"/>
              </div>
            </div>

            {/* dustbin zone */}
            <div className="absolute right-[15%] bottom-[13%] h-[31%] w-[16%]">
              <div className="absolute inset-0 border-2 border-emerald-400 bg-emerald-400/10 shadow-[0_0_18px_rgba(52,211,153,.28)]">
                <span className="absolute -top-[22px] right-0 whitespace-nowrap rounded-sm bg-emerald-400 px-2 py-1 text-[8px] font-extrabold text-[#092016] shadow-lg">DUSTBIN ZONE • MONITORED</span>
                <div className="absolute left-1/2 top-[12%] h-[72%] w-[58%] -translate-x-1/2 rounded-t-[3px] border border-emerald-200/50 bg-slate-700/65">
                  <div className="absolute left-1/2 top-[20%] h-[8%] w-[62%] -translate-x-1/2 rounded-sm bg-slate-300"/><div className="absolute left-1/2 top-[42%] h-[18%] w-[18%] -translate-x-1/2 rounded-full bg-slate-400"/>
                </div>
              </div>
            </div>

            <div className="absolute left-3 bottom-3 rounded-md border border-white/15 bg-slate-950/70 px-2.5 py-1.5 text-[8px] font-bold text-white/90 backdrop-blur">1080p • 30 FPS</div>
            <div className="absolute bottom-3 right-3 rounded-md border border-white/15 bg-slate-950/70 px-2.5 py-1.5 text-[8px] font-bold text-sky-300">AI DETECT ON</div>
          </div>

          <div className="mt-3 space-y-2">
            <div className="flex items-center gap-3 rounded-lg border border-sky-200/10 bg-sky-950/25 px-3 py-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-amber-300/30 bg-amber-400/10 text-amber-300"><ShieldCheck size={14}/></span>
              <span className="text-[11px] font-bold text-white sm:block hidden">Littering / Safety Alert Flagged</span>
              <span className="ml-auto whitespace-nowrap rounded-md bg-emerald-500/15 px-2 py-1 text-[8px] font-semibold text-emerald-300 sm:text-[9px]">Sent to Ops Dashboard • 12s ago</span>
            </div>
            <div className="flex items-center gap-3 rounded-lg border border-sky-200/10 bg-sky-950/25 px-3 py-2.5">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-sky-300/30 bg-sky-400/10 text-sky-300"><Zap size={14}/></span>
              <span className="text-[11px] font-bold text-white sm:block hidden">Lead & CRM Workflow Synced</span>
              <span className="ml-auto whitespace-nowrap rounded-md bg-sky-500/15 px-2 py-1 text-[8px] font-semibold text-sky-300 sm:text-[9px]">WhatsApp + Sheet Updated • Just now</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 border-t border-white/10 bg-[#081523]">
          {[
            ["₹0","New Hardware"],
            ["24/7","Monitoring"],
            ["Human-in-the-Loop",""],
          ].map(([v,l])=>(
            <div key={v} className="flex min-h-[58px] items-center justify-center gap-1.5 px-2 text-center border-r border-white/10 last:border-r-0">
              {v === "Human-in-the-Loop" ? (
                <span className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-300"><UserCheck size={14} className="text-sky-300"/> {v}</span>
              ) : (
                <span className="text-[11px] sm:text-[12px] text-slate-300"><b className="mr-1 text-white">{v}</b>{l}</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Home(){
  const { open } = useBooking();
  const [step,setStep]=useState(0);
  const [filter,setFilter]=useState<"all"|"quick"|"enterprise">("all");
  const shown = solutions.filter(s=>filter==="all"||s.category===filter);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(900px_420px_at_85%_-10%,rgba(14,165,233,.14),transparent),radial-gradient(700px_380px_at_0%_10%,rgba(16,185,129,.12),transparent)]"/>
        <div className="relative max-w-7xl mx-auto px-4 pt-12 pb-20 lg:pt-16 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <Eyebrow>AI • AUTOMATION • COMPUTER VISION • DIGITAL ENGINEERING</Eyebrow>
            <h1 className="font-display font-bold tracking-tight text-[42px] leading-[1.02] sm:text-6xl text-slate-900 mt-5">Intelligent Technology.<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 via-sky-500 to-emerald-500">Practical Business</span> Solutions.</h1>
            <p className="text-slate-600 text-lg leading-relaxed mt-5 max-w-xl">We build AI, automation, computer vision, and custom software solutions that solve defined operational problems — from your first automated workflow to a full enterprise platform.</p>
            <div className="flex flex-wrap gap-3 mt-8">
              <button onClick={()=>open()} className="bg-gradient-to-r from-sky-600 to-emerald-600 text-white font-bold px-7 py-4 rounded-full shadow-xl shadow-sky-600/25 hover:shadow-sky-600/40 hover:-translate-y-0.5 transition flex items-center gap-2">Book a Free Consultation <ArrowRight size={18}/></button>
              <Link href="/solutions" className="bg-white border border-slate-300 font-bold px-7 py-4 rounded-full hover:border-sky-400 hover:text-sky-700 transition flex items-center gap-2">Explore Our 8 Solutions</Link>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-7 text-[13px] font-medium text-slate-600">
              <span className="flex items-center gap-1.5"><Clock3 size={15} className="text-emerald-600"/> First phase in 2–4 weeks</span>
              <span className="flex items-center gap-1.5"><Camera size={15} className="text-emerald-600"/> ₹0 camera replacement</span>
              <span className="flex items-center gap-1.5"><ShieldCheck size={15} className="text-emerald-600"/> Human-reviewed AI</span>
            </div>
            <div className="flex items-center gap-3 mt-8 pt-6 border-t border-slate-100">
              <div className="flex -space-x-2">{["PS","AR","MK","DV"].map(i=><span key={i} className="w-9 h-9 rounded-full bg-gradient-to-br from-sky-500 to-emerald-500 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">{i}</span>)}</div>
              <div><div className="flex text-amber-400">{Array.from({length:5}).map((_,i)=><Star key={i} size={13} fill="currentColor"/>)}</div><p className="text-[12.5px] text-slate-500">Trusted by startups, SMEs & enterprises across India</p></div>
            </div>
          </div>
          <HeroVisual/>
        </div>
      </section>

      {/* STAT STRIP */}
      <section className="bg-[#0b1e3a]">
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[["8","Solution areas, one team"],["2–4 wks","To a live first phase"],["48 hrs","CCTV pilot turnaround"],["24×7","AI that never sleeps"]].map(([v,l])=>(
            <div key={l} className="text-center lg:text-left"><p className="font-display text-3xl font-bold text-white">{v}</p><p className="text-slate-400 text-sm mt-1">{l}</p></div>
          ))}
        </div>
      </section>

      {/* PILLARS */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <SectionHead eyebrow="WHAT WE DO" title={<>Four capabilities. <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-emerald-500">One accountable team.</span></>} sub="Start with the capability that matches your most expensive bottleneck — we handle the rest."/>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {pillars.map(p=>{ const Icon=p.icon; return (
            <div key={p.title} className="group bg-white border border-slate-200/90 rounded-3xl p-6 hover:shadow-xl hover:shadow-sky-100 hover:-translate-y-1 hover:border-sky-200 transition-all duration-300">
              <span className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${p.color} text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition`}><Icon size={22}/></span>
              <h3 className="font-display font-bold text-lg mt-5 text-slate-900">{p.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed mt-2">{p.desc}</p>
              <p className="mt-4 inline-flex text-[11px] font-bold tracking-wide text-emerald-700 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-full">{p.stat}</p>
            </div>)})}
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 py-20 grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <img src="https://images.pexels.com/photos/26834970/pexels-photo-26834970.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="CleanSphere team collaborating" className="rounded-[28px] w-full h-[420px] object-cover"/>
            <div className="absolute -bottom-6 left-6 right-6 sm:right-auto bg-white rounded-2xl shadow-xl border border-slate-100 p-5 flex gap-4">
              <span className="font-display text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-sky-600 to-emerald-500">1</span>
              <p className="text-sm text-slate-600 leading-relaxed"><b className="text-slate-900">One measurable problem first.</b><br/>Then a focused phase. Then scale — only when it makes sense.</p>
            </div>
          </div>
          <div>
            <Eyebrow>WHO WE ARE</Eyebrow>
            <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight mt-4 text-slate-900">A Technology Team That Starts With the <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-emerald-500">Business Problem</span></h2>
            <p className="text-slate-600 leading-relaxed mt-5">CleanSphere Innovations works with startups, SMEs, and established enterprises to solve everyday operational bottlenecks: missed enquiries, repetitive admin, slow document handling, limited camera visibility, and disconnected tools.</p>
            <p className="text-slate-600 leading-relaxed mt-3">We begin with one measurable problem, agree on a focused first phase, and scale only when it makes sense.</p>
            <div className="grid sm:grid-cols-2 gap-x-6 mt-6"><CheckList items={["Missed enquiries → answered in seconds","Repetitive admin → automated end-to-end","Passive cameras → live, reviewed alerts","Disconnected tools → one connected flow"]}/></div>
            <div className="flex flex-wrap gap-3 mt-8">
              <Link href="/about" className="bg-slate-900 text-white font-bold px-6 py-3.5 rounded-full hover:bg-slate-800 flex items-center gap-2">Our Process <ArrowRight size={16}/></Link>
              <Link href="/work" className="font-bold px-6 py-3.5 rounded-full border border-slate-300 hover:border-sky-400 hover:text-sky-700">See Case Studies</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8 SOLUTIONS PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <SectionHead eyebrow="OUR 8 SOLUTIONS" title="Pick your starting point" sub="Quicker-Entry wins ship in weeks. Larger Projects are scoped in milestones. Click any card for the full breakdown."/>
        <div className="flex justify-center gap-2 mt-8 flex-wrap">
          {[["all","All 8 Solutions"],["quick","⚡ Quicker Entry"],["enterprise","🏢 Enterprise & Custom AI"]].map(([v,l])=>(
            <button key={v} onClick={()=>setFilter(v as any)} className={`px-5 py-2.5 rounded-full text-sm font-bold border transition ${filter===v?"bg-slate-900 text-white border-slate-900":"bg-white border-slate-200 hover:border-sky-400"}`}>{l}</button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">
          {shown.map(s=>{ const Icon=s.icon; return (
            <Link key={s.id} href={`/solutions?focus=${s.id}`} className="group bg-white border border-slate-200/90 rounded-3xl p-6 hover:shadow-xl hover:shadow-sky-100 hover:-translate-y-1 transition-all duration-300 flex flex-col">
              <div className="flex items-start justify-between">
                <span className={`w-11 h-11 rounded-xl flex items-center justify-center text-white shadow ${s.flagship?"bg-[#0b1e3a] text-emerald-400":"bg-gradient-to-br from-sky-500 to-emerald-500"}`}><Icon size={20}/></span>
                <span className="text-slate-300 font-display font-bold">{s.num}</span>
              </div>
              <h3 className="font-bold text-[15.5px] leading-snug mt-4 text-slate-900 group-hover:text-sky-800">{s.title}</h3>
              <p className="text-[13px] text-slate-500 leading-relaxed mt-2 flex-1">Solves: {s.solves}</p>
              <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-100">
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full tracking-wide ${s.category==="quick"?"bg-amber-50 text-amber-700 border border-amber-100":"bg-sky-50 text-sky-700 border border-sky-100"}`}>{s.tag.toUpperCase()}</span>
                <span className="text-sky-700 text-sm font-bold flex items-center gap-1 group-hover:gap-2 transition-all">View <ArrowRight size={14}/></span>
              </div>
            </Link>)})}
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-[#0b1e3a] py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(700px_300px_at_90%_0%,rgba(16,185,129,.18),transparent)]"/>
        <div className="relative max-w-7xl mx-auto px-4">
          <SectionHead light eyebrow="HOW WE WORK" title="From problem to working system, in 5 steps" sub="No big-bang launches. No vague promises. Click through the journey every engagement follows."/>
          <div className="flex gap-2 mt-10 overflow-x-auto pb-2 lg:justify-center">
            {process.map((p,i)=>(
              <button key={p.t} onClick={()=>setStep(i)} className={`shrink-0 flex items-center gap-2.5 px-4 py-3 rounded-2xl border text-left transition ${step===i?"bg-white text-slate-900 border-white shadow-xl":"bg-white/5 text-slate-300 border-white/10 hover:bg-white/10"}`}>
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${step===i?"bg-gradient-to-br from-sky-500 to-emerald-500 text-white":"bg-white/10"}`}>{i+1}</span>
                <span className="text-[13px] font-bold whitespace-nowrap">{p.t}</span>
                {i<4 && <ChevronRight size={14} className="opacity-40 hidden xl:block"/>}
              </button>
            ))}
          </div>
          <div className="mt-6 bg-white rounded-[24px] p-7 sm:p-9 grid md:grid-cols-[1fr_auto] gap-6 items-center shadow-2xl">
            <div>
              <p className="text-[11px] font-bold tracking-[0.2em] text-sky-600">STEP {step+1} OF 5</p>
              <h3 className="font-display font-bold text-2xl mt-2 text-slate-900">{process[step].t}</h3>
              <p className="text-slate-600 leading-relaxed mt-2 max-w-2xl">{process[step].d}</p>
            </div>
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl px-6 py-5 md:text-center shrink-0">
              <p className="text-[11px] font-bold tracking-widest text-emerald-600">YOU GET</p>
              <p className="font-bold text-emerald-900 mt-1">{process[step].out}</p>
            </div>
          </div>
          <div className="text-center mt-8"><Link href="/about" className="inline-flex items-center gap-2 text-emerald-300 font-bold hover:gap-3 transition-all">See the full About & Process page <ArrowRight size={16}/></Link></div>
        </div>
      </section>

      {/* FLAGSHIP SPOTLIGHT */}
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-white grid lg:grid-cols-2">
          <div className="p-8 sm:p-12">
            <span className="inline-flex items-center gap-2 bg-[#0b1e3a] text-emerald-400 text-[11px] font-bold tracking-[0.18em] px-3.5 py-1.5 rounded-full"><Sparkles size={13}/> FLAGSHIP DIFFERENTIATOR</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight mt-5 text-slate-900">T.O.M.S. & Hardware-Free CCTV AI</h2>
            <p className="text-slate-600 leading-relaxed mt-4">Our TrashBot Offender Monitoring System proves the model: a pure software layer over existing CCTV/IP feeds that detects people, garbage and dustbins (YOLO), tracks movement (ByteTrack), applies event logic, and flags incidents for authority review. The same engine powers attendance, ANPR, safety and packet tracking.</p>
            <div className="mt-5"><CheckList items={["Zero camera replacement — works with compatible existing feeds","Real-time alerts, not next-day footage review","Every incident human-reviewed before action"]}/></div>
            <div className="flex flex-wrap gap-3 mt-8">
              <button onClick={()=>open("pilot")} className="bg-gradient-to-r from-sky-600 to-emerald-600 text-white font-bold px-6 py-3.5 rounded-full shadow-lg shadow-sky-600/20 flex items-center gap-2">Request a 48-Hour Pilot <ArrowRight size={16}/></button>
              <Link href="/work" className="font-bold px-6 py-3.5 rounded-full border border-slate-300 hover:border-sky-400 hover:text-sky-700 flex items-center gap-2"><Play size={16}/> See T.O.M.S. Pipeline</Link>
            </div>
          </div>
          <div className="relative min-h-[320px]">
            <img src="https://images.pexels.com/photos/30546987/pexels-photo-30546987.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200" alt="CCTV monitoring city" className="absolute inset-0 w-full h-full object-cover"/>
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/20 to-transparent lg:bg-gradient-to-r"/>
            <div className="absolute top-5 right-5 bg-slate-950/70 backdrop-blur text-white rounded-2xl px-4 py-3 border border-white/15">
              <p className="text-[10px] font-bold tracking-widest text-emerald-400 flex items-center gap-1.5"><MousePointerClick size={12}/> LIVE DETECTION</p>
              <p className="font-display font-bold text-lg mt-1">Person · Garbage · Dustbin</p>
              <p className="text-[11px] text-slate-300">YOLO detection + ByteTrack tracking</p>
            </div>
            <div className="absolute bottom-5 right-5 left-5 sm:left-auto bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3">
              <span className="w-9 h-9 bg-red-100 text-red-600 rounded-xl flex items-center justify-center shrink-0"><Trash2 size={17}/></span>
              <p className="text-[13px]"><b>Incident #482 flagged</b> <span className="text-slate-500">— littering event, ready for authority review</span></p>
            </div>
          </div>
        </div>
      </section>

      <CTABand/>
    </div>
  );
}
