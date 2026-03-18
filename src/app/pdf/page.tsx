'use client';
import { 
  Building2, 
  Users, 
  TrendingUp, 
  Target, 
  Shield, 
  Smartphone,
  CheckCircle2,
  DollarSign,
  Briefcase
} from 'lucide-react';

const SlideWrapper = ({ children, title }: { children: React.ReactNode; title: string }) => (
  <div className="p-20 bg-white border-b border-slate-200 min-h-[1440px] flex flex-col items-center justify-center">
    <div className="w-full max-w-6xl">
      <div className="mb-20 text-center">
        <h2 className="text-sm font-bold uppercase tracking-[0.5em] text-emerald-600 mb-4">{title}</h2>
        <div className="h-1 w-20 bg-emerald-500 mx-auto" />
      </div>
      {children}
    </div>
  </div>
);

export default function PDFExport() {
  return (
    <main className="bg-white text-slate-900 font-inter">
      
      {/* 01: COVER */}
      <section className="h-[1440px] bg-emerald-950 text-white flex flex-col items-center justify-center p-20 relative overflow-hidden">
        <div className="absolute top-20 left-20">
           <div className="text-3xl font-black tracking-tighter">LiveMedConnect</div>
           <div className="text-xs font-bold uppercase tracking-widest text-emerald-500">Pitch Deck 2026</div>
        </div>
        
        <div className="text-center z-10 w-full max-w-7xl">
           <h1 className="text-[12rem] font-black leading-none mb-10 tracking-tighter">TRANSFORMING ACCESS</h1>
           <p className="text-4xl text-emerald-100/60 font-light max-w-4xl mx-auto leading-relaxed">
             Exceptional, On-Demand Healthcare Everywhere.
           </p>
        </div>
        
        <div className="absolute bottom-20 left-20 right-20 flex justify-between items-end border-t border-white/10 pt-10 opacity-30">
           <div className="text-xl">Contact: Belkin - (786) 436-4396</div>
           <div className="text-xs uppercase tracking-widest font-bold">Confidential & Proprietary</div>
        </div>
      </section>

      {/* 02: THE PROBLEM */}
      <SlideWrapper title="Problem - A Flawed Model">
         <div className="grid grid-cols-2 gap-20 items-center">
            <h3 className="text-9xl font-black leading-none text-emerald-950">HEATHCARE <br /> IS BROKEN.</h3>
            <div className="space-y-12">
               <div className="p-12 bg-slate-50 rounded-[3rem] border border-slate-100">
                  <div className="text-7xl font-black mb-4">70%</div>
                  <p className="text-xl text-slate-600">Of US adults feel the system is failing to meet their needs.</p>
               </div>
               <div className="p-12 bg-slate-50 rounded-[3rem] border border-slate-100">
                  <div className="text-7xl font-black mb-4">46%</div>
                  <p className="text-xl text-slate-600">Experienced delayed care because of financial barriers.</p>
               </div>
            </div>
         </div>
      </SlideWrapper>

      {/* 03: FINANCIALS */}
      <SlideWrapper title="Valuation & EBITDA">
         <div className="text-center mb-24">
            <h3 className="text-[10rem] font-black leading-none text-emerald-600">$1.3B</h3>
            <div className="text-3xl font-bold uppercase tracking-[0.2em] text-emerald-950 mt-4">EBITDA Valuation</div>
         </div>
         
         <div className="grid grid-cols-3 gap-8">
            <div className="p-12 bg-emerald-950 text-white rounded-[4rem] text-center">
               <div className="text-6xl font-black mb-2">12.0x</div>
               <div className="text-emerald-500 font-bold uppercase tracking-widest text-xs">EBITDA Multiple</div>
            </div>
            <div className="p-12 bg-slate-50 rounded-[4rem] text-center">
               <div className="text-6xl font-black mb-2">34.1%</div>
               <div className="text-slate-500 font-bold uppercase tracking-widest text-xs">EBITDA Margin</div>
            </div>
            <div className="p-12 bg-slate-50 rounded-[4rem] text-center">
               <div className="text-6xl font-black mb-2">63.0%</div>
               <div className="text-slate-500 font-bold uppercase tracking-widest text-xs">Projected IRR</div>
            </div>
         </div>
      </SlideWrapper>

       {/* 04: NETWORK */}
       <SlideWrapper title="Strategic Partnerships">
         <div className="bg-emerald-50 p-20 rounded-[5rem] mb-20">
            <h3 className="text-6xl font-black text-emerald-950 mb-12">Millions Of Lives Covered.</h3>
            <div className="grid grid-cols-2 gap-x-20 gap-y-12">
               {[
                  { name: 'AFL-CIO', count: '12.1M+ Members' },
                  { name: 'Teamsters Union', count: '4.0M+ Members' },
                  { name: 'MTA Health Care', count: '100K+ Accounts' },
                  { name: 'Miami Dade Police', count: '300+ Officers' }
               ].map((p, i) => (
                  <div key={i} className="flex justify-between items-center pb-6 border-b border-emerald-200">
                     <span className="text-2xl font-bold text-slate-800">{p.name}</span>
                     <span className="text-2xl font-black text-emerald-600">{p.count}</span>
                  </div>
               ))}
            </div>
         </div>
      </SlideWrapper>

      <section className="h-[1440px] bg-emerald-950 text-white flex flex-col items-center justify-center p-20">
          <h2 className="text-6xl font-black mb-12">Join The Future Of Care.</h2>
          <div className="text-3xl text-emerald-400 font-bold uppercase tracking-widest">Livemedconnect.com</div>
      </section>

    </main>
  );
}
