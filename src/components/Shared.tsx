"use client";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useBooking } from "./Booking";

export function Eyebrow({ children, light=false }: { children: React.ReactNode; light?: boolean }) {
  return <span className={`inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] px-3.5 py-1.5 rounded-full border ${light?"bg-white/10 text-emerald-300 border-white/15":"bg-sky-50 text-sky-700 border-sky-100"}`}><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-blink"/>{children}</span>;
}

export function SectionHead({ eyebrow, title, sub, light=false, center=true }: { eyebrow:string; title:React.ReactNode; sub?:string; light?:boolean; center?:boolean }) {
  return (
    <div className={`${center?"text-center mx-auto":""} max-w-3xl`}>
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className={`font-display font-bold tracking-tight text-3xl sm:text-4xl lg:text-[42px] leading-[1.08] mt-4 ${light?"text-white":"text-slate-900"}`}>{title}</h2>
      {sub && <p className={`mt-4 text-[16px] leading-relaxed ${light?"text-slate-300":"text-slate-600"}`}>{sub}</p>}
    </div>
  );
}

export function CTABand({ title="Let's Build Something Intelligent Together", sub }:{ title?:string; sub?:string }) {
  const { open } = useBooking();
  const qs = ["What task is repeated every day?","Where do enquiries pile up?","Do you already have CCTV cameras?"];
  return (
    <section className="max-w-7xl mx-auto px-4 pb-20">
      <div className="relative overflow-hidden bg-[#0b1e3a] rounded-[28px] px-6 py-12 sm:p-12">
        <div className="absolute -top-24 -right-24 w-72 h-72 bg-emerald-500/20 rounded-full blur-3xl"/><div className="absolute -bottom-32 -left-16 w-72 h-72 bg-sky-500/25 rounded-full blur-3xl"/>
        <div className="relative grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <Eyebrow light>START WITH ONE PROBLEM</Eyebrow>
            <h2 className="font-display text-white font-bold text-3xl sm:text-4xl leading-tight mt-4">{title}</h2>
            <p className="text-slate-300 mt-3 leading-relaxed">{sub || "Bring us one bottleneck. We'll propose a focused first phase with a clear outcome, timeline, and price — before you commit to anything bigger."}</p>
            <div className="flex flex-wrap gap-3 mt-7">
              <button onClick={()=>open()} className="bg-gradient-to-r from-sky-500 to-emerald-500 text-white font-bold px-6 py-3.5 rounded-full shadow-lg hover:brightness-110 flex items-center gap-2">Book a Free Consultation <ArrowRight size={17}/></button>
              <Link href="/contact" className="border border-white/25 text-white font-bold px-6 py-3.5 rounded-full hover:bg-white/10">Scope My Project</Link>
            </div>
          </div>
          <div className="space-y-3">
            <p className="text-[11px] font-bold tracking-[0.2em] text-slate-400">ANSWER THESE ON THE CALL — OR NOW:</p>
            {qs.map((q,i)=>(
              <Link key={q} href={`/contact?q=${i}`} className="flex items-center justify-between gap-3 bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 rounded-2xl px-5 py-4 transition group">
                <span className="flex items-center gap-3 text-white font-medium text-[15px]"><span className="w-7 h-7 rounded-full bg-gradient-to-br from-sky-500 to-emerald-500 flex items-center justify-center text-xs font-bold shrink-0">{i+1}</span>{q}</span>
                <ArrowRight size={17} className="text-emerald-400 group-hover:translate-x-1 transition shrink-0"/>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function CheckList({ items, light=false }:{ items:string[]; light?:boolean }) {
  return <ul className="space-y-2">{items.map(i=><li key={i} className={`flex gap-2.5 text-sm ${light?"text-slate-200":"text-slate-700"}`}><CheckCircle2 size={17} className="text-emerald-500 shrink-0 mt-0.5"/>{i}</li>)}</ul>;
}
