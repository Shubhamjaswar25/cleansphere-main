"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Camera, ScanEye, GitBranch, Route, Flag, Zap, CarFront, PackageSearch, Landmark, HandCoins, FileCheck2, Layers } from "lucide-react";
import { useBooking } from "@/components/Booking";
import { Eyebrow, SectionHead, CTABand, CheckList } from "@/components/Shared";

const pipeline = [
  { icon: Camera, t:"CCTV Feed", d:"Existing IP cameras stream as-is. No replacement, no rewiring.", tech:"RTSP · Existing CCTV" },
  { icon: ScanEye, t:"Detect: Person, Garbage & Dustbin", d:"YOLO models identify people, litter and bins in every frame.", tech:"YOLO Detection" },
  { icon: GitBranch, t:"Multi-Object Tracking", d:"ByteTrack follows each person and object across frames with a stable ID.", tech:"ByteTrack" },
  { icon: Route, t:"Trajectory & Event Logic", d:"Movement paths are analysed — did the garbage reach the bin, or the ground?", tech:"Event Rules Engine" },
  { icon: Flag, t:"Incident Flagged for Review", d:"Only real events reach authorities, with clip evidence attached for human review.", tech:"Human-in-the-Loop" },
];

const projects = [
  {
    id:"ev", icon: CarFront, tag:"COMPUTER VISION · ANPR", title:"EV Charging Station Monitoring",
    desc:"Vision-based vehicle observation and number-plate recognition (ANPR) workflows that help station operators see occupancy, verify sessions, and keep bays turning over — from cameras already on site.",
    stack:["Vehicle detection","ANPR plate recognition","Bay occupancy logic","Operator alerts dashboard"],
    img:"https://images.pexels.com/photos/30546990/pexels-photo-30546990.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    points:["Automatic vehicle presence at each bay","Plate reads logged against charging sessions","Misuse / overstay flagged to operators"],
  },
  {
    id:"conveyor", icon: PackageSearch, tag:"INDUSTRIAL VISION", title:"Conveyor & Packet Tracking",
    desc:"Real-time industrial computer vision that detects and tracks packages moving on conveyor belts — counting, verifying and flagging anomalies as they happen, not after a manual tally.",
    stack:["Packet detection & counting","Multi-object tracking","Speed & flow monitoring","Anomaly alerts"],
    img:"https://images.pexels.com/photos/1267338/pexels-photo-1267338.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    points:["Live packet counts per line, per shift","Jams and missing packets flagged instantly","Counts reconciled with dispatch records"],
  },
  {
    id:"loansure", icon: Landmark, tag:"FULL-STACK PLATFORM", title:"LoanSure Platform",
    desc:"A full-stack digital platform connecting borrowers with loan consultants — complete web application with secure data layer, fast global delivery, and an automated Q&A chatbot that answers applicant questions instantly.",
    stack:["Web App (full-stack)","PostgreSQL / Supabase","Cloudflare CDN","Automated Q&A chatbot"],
    img:"https://images.pexels.com/photos/6973351/pexels-photo-6973351.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200",
    points:["Borrower ↔ consultant matching workflow","Chatbot handles routine applicant Q&A 24×7","Secure Postgres data layer on Supabase"],
  },
];

const models = [
  { icon: FileCheck2, t:"Fixed-Scope Projects", d:"One defined outcome, agreed deliverables, fixed price and timeline. Best for a clear first phase.", best:"Best for: first workflows, chatbots, pilots" },
  { icon: Layers, t:"Milestone-Based Builds", d:"Larger platforms split into milestones — you approve and pay as each working stage lands.", best:"Best for: custom software, RAG, multi-site vision" },
  { icon: Zap, t:"Pilot / Proof of Concept", d:"A small, fast feasibility build on your real data or camera feeds before any big commitment.", best:"Best for: CCTV AI & predictive models" },
  { icon: HandCoins, t:"Monthly Recurring Support", d:"Monitoring, improvements, model tuning and priority support — a team on call as you scale.", best:"Best for: live systems that keep growing" },
];

export default function WorkPage(){
  const { open } = useBooking();
  const [activeStep,setActiveStep]=useState(4);
  const [activeProj,setActiveProj]=useState(projects[0]);
  const PIcon = activeProj.icon;

  return (
    <div>
      <section className="bg-white border-b border-slate-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(800px_360px_at_85%_-10%,rgba(14,165,233,.13),transparent)]"/>
        <div className="relative max-w-7xl mx-auto px-4 py-16 text-center">
          <Eyebrow>CASE STUDIES & EXPERIENCE</Eyebrow>
          <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight mt-4 text-slate-900">Real architectures, <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-600 to-emerald-500">working in the real world</span></h1>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto mt-4">Not mockups — the actual pipelines and platforms behind our flagship systems. Click through the T.O.M.S. pipeline step by step.</p>
        </div>
      </section>

      {/* TOMS FLAGSHIP */}
      <section className="max-w-7xl mx-auto px-4 py-14">
        <div className="bg-[#0b1e3a] rounded-[28px] overflow-hidden relative">
          <div className="absolute inset-0 bg-[radial-gradient(700px_300px_at_90%_0%,rgba(16,185,129,.18),transparent)]"/>
          <div className="relative p-7 sm:p-10">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="inline-flex bg-emerald-500 text-white text-[11px] font-bold tracking-[0.18em] px-3 py-1.5 rounded-full">★ FLAGSHIP PROJECT</span>
                <h2 className="font-display text-white font-bold text-3xl sm:text-4xl mt-4">T.O.M.S. — TrashBot Offender Monitoring System</h2>
                <p className="text-slate-300 mt-2 max-w-2xl leading-relaxed">A hardware-free computer-vision layer that turns public-area CCTV into a littering-detection system — flagging only genuine incidents, with evidence, for authority review.</p>
              </div>
              <button onClick={()=>open("pilot")} className="bg-gradient-to-r from-sky-500 to-emerald-500 text-white font-bold px-5 py-3 rounded-full shrink-0 flex items-center gap-2">Pilot This On Your Cameras <ArrowRight size={16}/></button>
            </div>

            {/* Pipeline */}
            <div className="mt-10">
              <div className="hidden lg:block relative px-2">
                <svg viewBox="0 0 1000 20" className="w-full h-5" preserveAspectRatio="none"><line x1="40" y1="10" x2="960" y2="10" stroke="#1e40af" strokeWidth="2"/><line x1="40" y1="10" x2="960" y2="10" stroke="#34d399" strokeWidth="2" className="flow-line"/></svg>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 -mt-1">
                {pipeline.map((p,i)=>{ const Icon=p.icon; const on=activeStep===i; const done=i<activeStep; return (
                  <button key={p.t} onClick={()=>setActiveStep(i)} className={`text-left rounded-3xl p-5 border transition-all duration-300 ${on?"bg-white shadow-2xl scale-[1.03] border-white":"bg-white/[0.06] border-white/10 hover:bg-white/[0.1]"}`}>
                    <span className={`w-11 h-11 rounded-2xl flex items-center justify-center ${on?"bg-gradient-to-br from-sky-500 to-emerald-500 text-white":done?"bg-emerald-500/20 text-emerald-300":"bg-white/10 text-slate-300"}`}><Icon size={20}/></span>
                    <p className={`text-[10px] font-bold tracking-widest mt-4 ${on?"text-sky-600":"text-slate-400"}`}>STEP {i+1}</p>
                    <h3 className={`font-bold text-[15px] leading-snug mt-1 ${on?"text-slate-900":"text-white"}`}>{p.t}</h3>
                    <p className={`text-[12.5px] leading-relaxed mt-2 ${on?"text-slate-600":"text-slate-400"}`}>{p.d}</p>
                    <span className={`inline-block text-[10px] font-bold px-2 py-1 rounded-full mt-3 ${on?"bg-sky-50 text-sky-700":"bg-white/10 text-emerald-300"}`}>{p.tech}</span>
                  </button>)})}
              </div>
              <div className="flex justify-between items-center mt-5">
                <button disabled={activeStep===0} onClick={()=>setActiveStep(activeStep-1)} className="text-sm font-bold text-slate-300 disabled:opacity-30 hover:text-white">← Previous step</button>
                <div className="flex gap-1.5">{pipeline.map((_,i)=><button key={i} onClick={()=>setActiveStep(i)} className={`h-2 rounded-full transition-all ${activeStep===i?"w-8 bg-emerald-400":"w-2 bg-white/25"}`}/>)}</div>
                <button disabled={activeStep===4} onClick={()=>setActiveStep(activeStep+1)} className="text-sm font-bold text-emerald-300 disabled:opacity-30 hover:text-emerald-200">Next step →</button>
              </div>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-8">
              {[["₹0","New camera hardware"],["Real-time","Alerts, not reviews"],["100%","Incidents human-reviewed"],["Any site","Malls, campuses, public areas"]].map(([v,l])=><div key={l} className="bg-white/[0.06] border border-white/10 rounded-2xl p-4 text-center"><p className="font-display font-bold text-white text-xl">{v}</p><p className="text-[11px] text-slate-400 mt-0.5">{l}</p></div>)}
            </div>
          </div>
        </div>
      </section>

      {/* OTHER PROJECTS */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <SectionHead eyebrow="MORE FIELD WORK" title="Three more systems in production" sub="Different industries, same pattern: one operational problem, one working system."/>
        <div className="flex gap-2 justify-center mt-9 flex-wrap">
          {projects.map(p=>{ const I=p.icon; return <button key={p.id} onClick={()=>setActiveProj(p)} className={`px-5 py-3 rounded-full border text-sm font-bold flex items-center gap-2 transition ${activeProj.id===p.id?"bg-slate-900 text-white border-slate-900":"bg-white border-slate-200 hover:border-sky-400"}`}><I size={16}/>{p.title}</button>})}
        </div>
        <div key={activeProj.id} className="mt-6 bg-white border border-slate-200 rounded-[28px] overflow-hidden grid lg:grid-cols-2">
          <div className="relative min-h-[260px]"><img src={activeProj.img} alt={activeProj.title} className="absolute inset-0 w-full h-full object-cover"/>
            <span className="absolute top-5 left-5 bg-slate-950/70 backdrop-blur text-emerald-300 text-[10px] font-bold tracking-[0.16em] px-3 py-1.5 rounded-full border border-white/15">{activeProj.tag}</span>
          </div>
          <div className="p-7 sm:p-10">
            <span className="w-12 h-12 bg-gradient-to-br from-sky-500 to-emerald-500 text-white rounded-2xl flex items-center justify-center"><PIcon size={22}/></span>
            <h3 className="font-display font-bold text-2xl sm:text-3xl mt-4 text-slate-900">{activeProj.title}</h3>
            <p className="text-slate-600 leading-relaxed mt-3">{activeProj.desc}</p>
            <div className="mt-5"><CheckList items={activeProj.points}/></div>
            <p className="text-[11px] font-bold tracking-widest text-slate-400 mt-6 mb-2.5">ARCHITECTURE</p>
            <div className="flex flex-wrap gap-2">{activeProj.stack.map(s=><span key={s} className="text-[12px] font-bold bg-slate-100 text-slate-700 px-3 py-1.5 rounded-full">{s}</span>)}</div>
            <button onClick={()=>open()} className="mt-7 bg-slate-900 text-white font-bold px-6 py-3.5 rounded-full flex items-center gap-2 hover:bg-slate-800">Build Something Like This <ArrowRight size={16}/></button>
          </div>
        </div>
      </section>

      {/* ENGAGEMENT MODELS */}
      <section className="bg-white border-y border-slate-100 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <SectionHead eyebrow="ENGAGEMENT MODELS" title="Work with us the way that fits" sub="Clear commercials, no lock-in surprises. Most clients start with a pilot or fixed-scope phase."/>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-11">
            {models.map(m=>{ const Icon=m.icon; return (
              <div key={m.t} className="group bg-[#f8fafc] border border-slate-200 rounded-3xl p-6 hover:bg-white hover:shadow-xl hover:shadow-sky-100 hover:-translate-y-1 transition-all">
                <span className="w-11 h-11 bg-white border border-slate-200 group-hover:bg-gradient-to-br group-hover:from-sky-500 group-hover:to-emerald-500 group-hover:text-white rounded-xl flex items-center justify-center text-sky-700 transition"><Icon size={20}/></span>
                <h3 className="font-display font-bold text-lg mt-4 text-slate-900">{m.t}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mt-2">{m.d}</p>
                <p className="text-[12px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-100 rounded-xl px-3 py-2 mt-4">{m.best}</p>
              </div>)})}
          </div>
          <div className="text-center mt-9"><Link href="/contact" className="inline-flex bg-gradient-to-r from-sky-600 to-emerald-600 text-white font-bold px-7 py-3.5 rounded-full items-center gap-2 shadow-lg">Start Your First Phase <ArrowRight size={16}/></Link></div>
        </div>
      </section>

      <div className="pt-16"><CTABand title="Your project could be the next case study" sub="Start with a pilot or a fixed-scope first phase — and a story worth telling in one quarter."/></div>
    </div>
  );
}
