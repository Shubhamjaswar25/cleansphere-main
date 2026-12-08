export default function Logo({ size = 44, light = false }: { size?: number; light?: boolean }) {
  return (
    <span className="flex items-center gap-3 shrink-0">
      <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-label="CleanSphere logo">
        <defs>
          <linearGradient id="csb" x1="0" y1="0" x2="100" y2="100"><stop stopColor="#0284c7"/><stop offset="1" stopColor="#0369a1"/></linearGradient>
          <linearGradient id="csg" x1="0" y1="100" x2="100" y2="0"><stop stopColor="#059669"/><stop offset="1" stopColor="#10b981"/></linearGradient>
        </defs>
        <path d="M50 6 A44 44 0 1 0 88 68" stroke="url(#csb)" strokeWidth="10" strokeLinecap="round" fill="none"/>
        <path d="M50 94 A44 44 0 0 0 88 32" stroke="url(#csg)" strokeWidth="10" strokeLinecap="round" fill="none" opacity="0.95"/>
        <path d="M88 18 L88 36 L71 29 Z" fill="#0284c7"/>
        <path d="M62 22 C42 30 32 46 34 68 C54 66 68 52 70 30 C70 26 66 21 62 22 Z" fill="url(#csg)"/>
        <path d="M38 64 C48 50 58 40 68 32" stroke="#ecfdf5" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
      <span className="leading-none">
        <span className={`block font-display font-700 tracking-tight text-[19px] font-bold ${light ? "text-white" : "text-slate-900"}`}>CleanSphere</span>
        <span className={`block text-[9.5px] font-bold tracking-[0.22em] mt-1 ${light ? "text-emerald-300" : "text-emerald-600"}`}>INNOVATIONS PVT. LTD.</span>
      </span>
    </span>
  );
}
