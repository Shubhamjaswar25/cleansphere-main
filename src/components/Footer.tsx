"use client";
import Link from "next/link";
import { MessageCircle, Mail, Phone, MapPin, ArrowUpRight, ShieldCheck } from "lucide-react";
import Logo from "./Logo";
import { solutions, WHATSAPP, EMAIL } from "@/lib/data";
import { useBooking } from "./Booking";

export default function Footer(){
  const { open } = useBooking();
  return (
    <footer className="bg-[#071629] text-slate-300">
      <div className="max-w-7xl mx-auto px-4 pt-16 pb-8">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <Logo light/>
            <p className="text-sm leading-relaxed mt-5 text-slate-400">AI, automation, computer vision & digital engineering — built around one measurable business problem at a time, then scaled when it makes sense.</p>
            <div className="space-y-2.5 mt-6 text-sm">
              <p className="flex gap-2.5"><MapPin size={16} className="text-emerald-400 shrink-0 mt-0.5"/> CleanSphere Innovations Private Limited,<br/>Greater Noida, Uttar Pradesh, India</p>
              <a href="tel:+919794795946" className="flex gap-2.5 hover:text-white"><Phone size={16} className="text-emerald-400"/> +91 97947 95946</a>
              <a href={`mailto:${EMAIL}`} className="flex gap-2.5 hover:text-white"><Mail size={16} className="text-emerald-400"/> {EMAIL}</a>
            </div>
            <div className="flex gap-2 mt-6">
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="bg-[#25D366] text-white text-sm font-bold px-4 py-2.5 rounded-full flex items-center gap-2 hover:brightness-110"><MessageCircle size={16}/> WhatsApp Us</a>
              <button onClick={()=>open()} className="border border-white/20 text-white text-sm font-bold px-4 py-2.5 rounded-full hover:bg-white/10">Book a Call</button>
            </div>
          </div>
          <div className="md:col-span-2">
            <p className="text-white font-bold text-sm tracking-wide mb-4">Explore</p>
            <ul className="space-y-2.5 text-sm">
              {[["/","Home"],["/solutions","Solutions"],["/industries","Industries"],["/work","Case Studies"],["/about","About & Process"],["/contact","Contact & Scoping"]].map(([h,l])=><li key={h}><Link href={h} className="hover:text-emerald-300 flex items-center gap-1">{l}</Link></li>)}
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="text-white font-bold text-sm tracking-wide mb-4">All 8 Solutions</p>
            <ul className="space-y-2.5 text-sm">
              {solutions.map(s=><li key={s.id}><Link href={`/solutions?focus=${s.id}`} className="hover:text-emerald-300 flex items-start gap-1.5"><ArrowUpRight size={14} className="mt-0.5 shrink-0 text-slate-500"/>{s.title}</Link></li>)}
            </ul>
          </div>
          <div className="md:col-span-3">
            <p className="text-white font-bold text-sm tracking-wide mb-4">Start Here</p>
            <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
              <p className="text-sm font-bold text-white">Not sure what you need?</p>
              <p className="text-[13px] text-slate-400 mt-1 leading-relaxed">Answer 3 quick questions on our scoping page and we&apos;ll suggest a focused first phase — free.</p>
              <Link href="/contact" className="inline-flex mt-3 bg-gradient-to-r from-sky-500 to-emerald-500 text-white text-sm font-bold px-4 py-2 rounded-full">Start Your First Phase →</Link>
            </div>
            <p className="flex gap-2 text-[12px] text-slate-400 mt-4 leading-relaxed"><ShieldCheck size={16} className="text-emerald-400 shrink-0"/> Human-in-the-loop by design. Your data stays yours; AI systems are scoped to approved tools & documents.</p>
          </div>
        </div>
        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row justify-between gap-3 text-[12px] text-slate-500">
          <p>© {new Date().getFullYear()} CleanSphere Innovations Private Limited. All rights reserved.</p>
          <p className="max-w-xl">Service scope note: CCTV AI results depend on existing camera quality, placement & network — every vision engagement starts with a pilot / feasibility check. Timelines shown are indicative for a focused first phase.</p>
        </div>
      </div>
    </footer>
  );
}

export function WhatsAppFloat(){
  return (
    <a href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
      className="fixed bottom-5 right-5 z-[90] group flex items-center gap-0 bg-[#25D366] text-white rounded-full shadow-2xl shadow-emerald-900/30 animate-pulse-ring hover:pr-5 transition-all overflow-hidden">
      <span className="w-[52px] h-[52px] flex items-center justify-center shrink-0">
        <svg viewBox="0 0 24 24" width="27" height="27" fill="currentColor"><path d="M17.5 14.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.11 3.22 5.1 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.88.12.57-.09 1.76-.72 2.24-1.48.47-.77.47-1.42.32-1.56-.15-.14-.27-.22-.57-.37ZM12.04 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88a9.82 9.82 0 0 1 9.88 9.89c0 5.45-4.43 9.88-9.89 9.88Zm8.42-18.3A11.82 11.82 0 0 0 12.04 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.16-3.48-8.41Z"/></svg>
      </span>
      <span className="max-w-0 group-hover:max-w-[180px] overflow-hidden transition-all duration-300 whitespace-nowrap text-sm font-bold"><span className="pr-1">Chat with us — replies fast</span></span>
    </a>
  );
}
