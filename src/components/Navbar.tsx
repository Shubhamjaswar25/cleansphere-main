"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { ChevronDown, ArrowRight, Menu, X, Zap, Flag } from "lucide-react";
import Logo from "./Logo";
import { solutions } from "@/lib/data";
import { useBooking } from "./Booking";

const links = [
  { href:"/", label:"Home" },
  { href:"/solutions", label:"Solutions", dropdown:true },
  { href:"/industries", label:"Industries" },
  { href:"/work", label:"Case Studies" },
  { href:"/about", label:"About & Process" },
];

export default function Navbar(){
  const path = usePathname();
  const { open } = useBooking();
  const [mobile,setMobile]=useState(false);
  const [drop,setDrop]=useState(false);
  const [scrolled,setScrolled]=useState(false);
  useEffect(()=>{ const f=()=>setScrolled(window.scrollY>8); f(); window.addEventListener("scroll",f); return ()=>window.removeEventListener("scroll",f); },[]);
  useEffect(()=>{ setMobile(false); setDrop(false); },[path]);

  return (
    <header className={`sticky top-0 z-50 bg-white/92 backdrop-blur-xl border-b transition ${scrolled?"border-slate-200 shadow-[0_8px_30px_rgba(15,23,42,0.06)]":"border-transparent"}`}>
      <div className="bg-[#0b1e3a] text-white text-[12px]">
        <div className="max-w-7xl mx-auto px-4 h-8 flex items-center justify-between gap-4">
          <p className="truncate"><span className="text-emerald-400 font-bold">● LIVE</span> <span className="hidden sm:inline">Accepting new projects for this quarter — start with one focused phase.</span><span className="sm:hidden">Accepting new projects</span></p>
          <a href="tel:+919794795946" className="font-semibold shrink-0 hover:text-emerald-300">+91 97947 95946</a>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 h-[68px] flex items-center justify-between gap-4">
        <Link href="/" aria-label="CleanSphere home"><Logo/></Link>
        <nav className="hidden lg:flex items-center gap-1">
          {links.map(l=> l.dropdown ? (
            <div key={l.href} className="relative" onMouseEnter={()=>setDrop(true)} onMouseLeave={()=>setDrop(false)}>
              <Link href="/solutions" className={`flex items-center gap-1 px-3.5 py-2 rounded-full text-[14px] font-semibold transition ${path.startsWith("/solutions")?"text-sky-700 bg-sky-50":"text-slate-700 hover:text-sky-700 hover:bg-slate-50"}`}>Solutions <ChevronDown size={15} className={`transition ${drop?"rotate-180":""}`}/></Link>
              {drop && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[680px]">
                  <div className="bg-white border border-slate-200 rounded-3xl shadow-2xl shadow-slate-900/10 p-4">
                    <div className="flex items-center justify-between px-2 pb-3 border-b border-slate-100">
                      <p className="text-[11px] font-bold tracking-[0.18em] text-slate-400">8 SOLUTION AREAS — ONE TEAM</p>
                      <Link href="/solutions" className="text-xs font-bold text-sky-700 flex items-center gap-1">View all <ArrowRight size={13}/></Link>
                    </div>
                    <div className="grid grid-cols-2 gap-1 mt-2">
                      {solutions.map(s=>{ const Icon=s.icon; return (
                        <Link key={s.id} href={`/solutions?focus=${s.id}`} className="flex gap-3 p-3 rounded-2xl hover:bg-sky-50/70 group">
                          <span className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${s.flagship?"bg-[#0b1e3a] text-emerald-400":"bg-gradient-to-br from-sky-500 to-emerald-500 text-white"}`}><Icon size={19}/></span>
                          <span><span className="flex items-center gap-2 text-[13.5px] font-bold text-slate-900 group-hover:text-sky-800">{s.title.replace(" & Smart CCTV Analytics","").replace(" & Applications","")} {s.flagship && <span className="text-[9px] bg-emerald-100 text-emerald-700 px-1.5 py-0.5 rounded-full tracking-wide">FLAGSHIP</span>}</span><span className="block text-[12px] text-slate-500 mt-0.5 line-clamp-1">{s.solves}</span></span>
                        </Link>)})}
                    </div>
                    <div className="mt-3 bg-slate-50 rounded-2xl p-3 flex items-center justify-between gap-3">
                      <p className="text-[12.5px] text-slate-600 flex items-center gap-2"><Zap size={15} className="text-amber-500"/> <span><b>Not sure where to start?</b> Quicker-Entry wins ship in 2–4 weeks.</span></p>
                      <button onClick={()=>open("pilot")} className="shrink-0 text-[12px] font-bold bg-[#0b1e3a] text-white px-3 py-2 rounded-full flex items-center gap-1.5"><Flag size={13}/> 48-Hr CCTV Pilot</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link key={l.href} href={l.href} className={`px-3.5 py-2 rounded-full text-[14px] font-semibold transition ${path===l.href?"text-sky-700 bg-sky-50":"text-slate-700 hover:text-sky-700 hover:bg-slate-50"}`}>{l.label}</Link>
          ))}
          <Link href="/contact" className={`px-3.5 py-2 rounded-full text-[14px] font-semibold ${path==="/contact"?"text-sky-700 bg-sky-50":"text-slate-700 hover:text-sky-700"}`}>Contact</Link>
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={()=>open()} className="hidden sm:flex bg-gradient-to-r from-sky-600 to-emerald-600 hover:from-sky-700 hover:to-emerald-700 text-white text-[14px] font-bold px-5 py-2.5 rounded-full shadow-lg shadow-sky-600/20 transition items-center gap-2">Book a Discovery Call <ArrowRight size={16}/></button>
          <button className="lg:hidden p-2" onClick={()=>setMobile(!mobile)} aria-label="Menu">{mobile?<X/>:<Menu/>}</button>
        </div>
      </div>
      {mobile && (
        <div className="lg:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-1 max-h-[75vh] overflow-y-auto">
          {links.map(l=><Link key={l.href} href={l.href} className="block py-2.5 px-3 rounded-xl font-semibold text-slate-800 hover:bg-slate-50">{l.label}</Link>)}
          <Link href="/contact" className="block py-2.5 px-3 rounded-xl font-semibold text-slate-800">Contact</Link>
          <p className="text-[11px] font-bold tracking-widest text-slate-400 px-3 pt-3">ALL 8 SOLUTIONS</p>
          {solutions.map(s=><Link key={s.id} href={`/solutions?focus=${s.id}`} className="block py-2 px-3 text-sm text-slate-600 rounded-lg hover:bg-sky-50">{s.num} · {s.title}</Link>)}
          <button onClick={()=>open()} className="w-full mt-3 bg-gradient-to-r from-sky-600 to-emerald-600 text-white font-bold py-3 rounded-xl">Book a Discovery Call</button>
        </div>
      )}
    </header>
  );
}
