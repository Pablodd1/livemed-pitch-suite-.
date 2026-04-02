'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { 
  Shield, 
  Clock, 
  Stethoscope, 
  Smartphone, 
  TrendingUp, 
  Users, 
  DollarSign, 
  CheckCircle2, 
  ArrowRight,
  TrendingDown,
  Building,
  Target,
  Award,
  Globe,
  Contact2
} from 'lucide-react';

const SlideHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    className="mb-12 text-center"
  >
    <h2 className="text-4xl md:text-6xl font-bold text-blue-950 mb-4">{title}</h2>
    {subtitle && <p className="text-xl text-slate-600 max-w-2xl mx-auto">{subtitle}</p>}
  </motion.div>
);

const MetricBox = ({ label, value, sub }: { label: string; value: string; sub: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white p-8 rounded-3xl border border-cyan-100 shadow-sm flex flex-col items-center text-center"
  >
    <div className="text-blue-600 font-bold text-5xl mb-2">{value}</div>
    <div className="text-blue-900 font-bold uppercase tracking-wider text-sm mb-4">{label}</div>
    <div className="text-slate-500 text-sm">{sub}</div>
  </motion.div>
);

export default function PitchSuite() {
  const [activeTab, setActiveTab] = useState('individuals');

  return (
    <main className="snap-y snap-mandatory overflow-y-scroll h-screen bg-slate-50">
      
      {/* 01: HERO SLIDE */}
      <section className="snap-start slide-section relative bg-blue-950 text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500 rounded-full blur-[100px]" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-cyan-400 rounded-full blur-[100px]" />
        </div>
        
        <div className="z-10 max-w-5xl text-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-blue-800/50 px-4 py-2 rounded-full mb-8 border border-blue-700">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-widest">Pitch Deck 2026</span>
            </div>
            <h1 className="text-6xl md:text-9xl font-extrabold mb-8 tracking-tighter leading-tight">
              Transforming <br /> Healthcare Access
            </h1>
            <p className="text-xl md:text-3xl text-cyan-100 mb-12 max-w-2xl mx-auto font-light leading-relaxed">
              Exceptional, on-demand healthcare at every touchpoint. 
              Anytime. Anywhere.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-cyan-500 text-blue-950 px-10 py-4 rounded-full font-black text-lg hover:bg-cyan-400 transition-all flex items-center justify-center gap-2">
                Launch Deck <ArrowRight className="w-5 h-5" />
              </button>
              <button className="bg-white/10 backdrop-blur-md px-10 py-4 rounded-full font-bold border border-white/20 hover:bg-white/20 transition-all">
                Download PDF
              </button>
            </div>
          </motion.div>
        </div>
        
        <div className="absolute bottom-10 animate-bounce cursor-pointer">
          <div className="w-6 h-10 rounded-full border-2 border-cyan-400/50 flex justify-center p-2">
            <div className="w-1 h-2 bg-cyan-400 rounded-full" />
          </div>
        </div>
      </section>

      {/* 02: THE PROBLEM */}
      <section className="snap-start slide-section bg-white text-blue-950">
        <div className="max-w-6xl w-full">
          <SlideHeader title="The Healthcare Crisis" subtitle="A flawed model that fails to meet patient needs." />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               className="bg-cyan-50 p-10 rounded-3xl border border-cyan-100"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-blue-900 p-3 rounded-2xl text-white">
                  <TrendingDown className="w-6 h-6" />
                </div>
                <div className="text-4xl font-black">70%</div>
              </div>
              <h3 className="text-xl font-bold mb-4">System Failure</h3>
              <p className="text-slate-600">Of US adults feel the healthcare system is failing to meet their basic needs.</p>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               className="bg-blue-900 p-10 rounded-3xl text-white shadow-xl shadow-blue-900/20"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-cyan-500 p-3 rounded-2xl text-blue-950">
                  <Users className="w-6 h-6" />
                </div>
                <div className="text-4xl font-black">2,500</div>
              </div>
              <h3 className="text-xl font-bold mb-4">Physician Ratio</h3>
              <p className="text-cyan-100/70">Overwhelmed doctors lead to frustrated patients, delays, and quality decline.</p>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, x: 20 }}
               whileInView={{ opacity: 1, x: 0 }}
               className="bg-cyan-50 p-10 rounded-3xl border border-cyan-100"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="bg-blue-900 p-3 rounded-2xl text-white">
                  <DollarSign className="w-6 h-6" />
                </div>
                <div className="text-4xl font-black">46%</div>
              </div>
              <h3 className="text-xl font-bold mb-4">Financial Barriers</h3>
              <p className="text-slate-600">Experienced delayed care because of high costs and financial instability.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 03: THE SOLUTION */}
      <section className="snap-start slide-section bg-cyan-50">
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-5xl md:text-7xl font-bold text-blue-900 mb-8 leading-tight">
              24/7 Access To <br />
              <span className="text-cyan-500">Excellence.</span>
            </h2>
            <p className="text-lg text-slate-700 mb-10 leading-relaxed">
              By leveraging cutting-edge technology and an extensive network of 7,000+ medical professionals, weÆve created a seamless, on-demand healthcare experience.
            </p>
            
            <div className="space-y-6">
              {[
                { icon: Smartphone, title: 'AI Smart Front Desk', desc: 'Secure AI-driven chat for patient inquiries and scheduling.' },
                { icon: Smartphone, title: 'Live Voice Receptionist', desc: 'Real-time conversational voice AI powered by Vapi.' },
                { icon: Clock, title: '24/7/365 Available', desc: 'Quality care within 10 minutes, no appointment needed.' },
                { icon: Globe, title: 'HIPAA & Multilingual', desc: 'Secure data and support in EN, ES, RU, and Haitian Creole.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 items-start">
                   <div className="bg-cyan-200 p-2 rounded-xl text-blue-700">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-blue-900">{item.title}</h4>
                    <p className="text-sm text-slate-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
            <div className="bg-white p-8 rounded-[3rem] shadow-2xl border border-cyan-100 relative z-10">
               <div className="aspect-[9/16] bg-slate-900 rounded-[2rem] overflow-hidden flex flex-col items-center justify-center p-8 text-center bg-[url('https://images.unsplash.com/photo-1576091160550-217359f42f8c?auto=format&fit=crop&q=80')] bg-cover bg-center">
                  <div className="absolute inset-0 bg-blue-950/40" />
                  <div className="relative z-10 w-full flex flex-col items-center">
                      <div className="w-20 h-20 bg-cyan-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-cyan-500/50">
                        <Stethoscope className="w-10 h-10 text-blue-950" />
                      </div>
                      <h3 className="text-white text-3xl font-bold mb-2">Connecting...</h3>
                      <p className="text-cyan-300 text-sm">Find your doctor in &lt; 1min</p>
                  </div>
               </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 04: MARKET DYNAMICS */}
      <section className="snap-start slide-section bg-blue-950 text-white">
         <div className="max-w-6xl w-full">
            <SlideHeader title="Market Dynamics" />
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
               <MetricBox label="Global Market" value="$115B" sub="As of 2023" />
               <MetricBox label="North America" value="$40.5B" sub="Target Region 2023" />
               <MetricBox label="Growth Rate" value="18%" sub="CAGR Projected Expansion" />
               <MetricBox label="MD Adoption" value="86%" sub="Physicians Using Telehealth" />
            </div>
            
            <motion.div 
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               className="mt-16 bg-white/5 border border-white/10 p-10 rounded-[3rem] text-center"
            >
               <h3 className="text-3xl font-bold mb-6">Driving Fast Global Adoption</h3>
               <p className="text-cyan-300 text-xl max-w-3xl mx-auto">
                 91% of healthcare organizations worldwide have implemented some form of telehealth capabilities. We are moving with the tide.
               </p>
            </motion.div>
         </div>
      </section>

      {/* 05: AUDIENCE SEGMENTS */}
       <section className="snap-start slide-section bg-white text-blue-950">
        <div className="max-w-6xl w-full">
           <SlideHeader title="Target Segments" subtitle="Focused marketing efforts on unmet healthcare needs." />
           
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { title: 'Uninsured', count: '27.9M', desc: 'Providing affordable access to sick & preventative care.' },
                { title: 'Millennials', count: '83M', desc: 'Only 67% have a PCP. Mobile-first is mandatory.' },
                { title: 'Mothers', count: '25.1M', desc: 'Prioritizing health without disrupting schedules.' },
                { title: 'Medicare', count: '65M', desc: 'CMS covers 100% of Telemedicine costs.' }
              ].map((item, i) => (
                <motion.div 
                   key={i}
                   initial={{ opacity: 0, y: 30 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ delay: i * 0.1 }}
                   className="p-8 rounded-3xl border border-cyan-100 hover:bg-cyan-50 transition-colors text-center"
                >
                  <div className="text-cyan-500 text-4xl font-black mb-2">{item.count}</div>
                  <h4 className="text-xl font-bold mb-4">{item.title}</h4>
                  <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
           </div>
        </div>
       </section>

      {/* 05.5: PROPTECH & AMENITIES */}
      <section className="snap-start slide-section bg-cyan-50 text-blue-950">
        <div className="max-w-6xl w-full">
           <SlideHeader title="Healthcare as an Amenity" subtitle="Disrupting the $500B Property Management Market." />
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: 'Student Housing', desc: 'Rent-included healthcare ensuring parents the ultimate peace of mind.', icon: Building },
                { title: 'Multifamily', desc: 'B2B luxury amenity that increases tenant retention and property value.', icon: Users },
                { title: 'Hospitality', desc: 'Virtual concierge healthcare for hotel guests, a 5-star digital amenity.', icon: Globe }
              ].map((item, i) => (
                <motion.div 
                   key={i}
                   initial={{ opacity: 0, scale: 0.9 }}
                   whileInView={{ opacity: 1, scale: 1 }}
                   className="p-10 bg-white rounded-[3rem] shadow-xl border border-cyan-100 text-center"
                >
                  <div className="w-16 h-16 bg-blue-950 text-cyan-400 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <item.icon className="w-8 h-8" />
                  </div>
                  <h4 className="text-2xl font-black mb-4">{item.title}</h4>
                  <p className="text-slate-600 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
           </div>

           <div className="mt-16 p-8 bg-blue-950 rounded-[2.5rem] text-white flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-left">
                <h4 className="text-2xl font-bold text-cyan-400">The "Rent-Included" Revolution</h4>
                <p className="text-cyan-100/60 font-medium">Positioning healthcare as a base utility for modern living.</p>
              </div>
              <div className="text-4xl font-black text-white">$4.99 - $8.99 <span className="text-sm font-bold text-cyan-400">/ UNIT / MO</span></div>
           </div>
        </div>
      </section>

      {/* 06: DUAL SOLUTIONS (Individuals vs Companies) */}
      <section className="snap-start slide-section bg-blue-900 text-white">
        <div className="max-w-6xl w-full">
           <SlideHeader title="A Dual Approach" />
           
           <div className="flex justify-center mb-12">
              <div className="bg-blue-950 p-1.5 rounded-full flex gap-2">
                 <button 
                   onClick={() => setActiveTab('individuals')}
                   className={`px-8 py-3 rounded-full font-bold transition-all ${activeTab === 'individuals' ? 'bg-cyan-500 text-blue-950' : 'text-cyan-500 hover:bg-white/5'}`}
                 >
                   For Individuals
                 </button>
                 <button 
                  onClick={() => setActiveTab('companies')}
                   className={`px-8 py-3 rounded-full font-bold transition-all ${activeTab === 'companies' ? 'bg-cyan-500 text-blue-950' : 'text-cyan-500 hover:bg-white/5'}`}
                 >
                   For Companies
                 </button>
              </div>
           </div>
           
           <AnimatePresence mode="wait">
             {activeTab === 'individuals' ? (
                <motion.div 
                   key="ind"
                   initial={{ opacity: 0, x: -20 }}
                   animate={{ opacity: 1, x: 0 }}
                   exit={{ opacity: 0, x: 20 }}
                   className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                   <div className="p-8 bg-blue-950/50 rounded-3xl border border-white/10">
                      <h4 className="text-2xl font-bold mb-4 text-cyan-400">Uber for Health</h4>
                      <p className="text-cyan-100/70">Access to 7,000 doctors available within 10 minutes.</p>
                   </div>
                   <div className="p-8 bg-blue-950/50 rounded-3xl border border-white/10">
                      <h4 className="text-2xl font-bold mb-4 text-cyan-400">RX Server</h4>
                      <p className="text-cyan-100/70">Pick up the lowest-cost prescriptions in any area.</p>
                   </div>
                   <div className="p-8 bg-blue-950/50 rounded-3xl border border-white/10">
                      <h4 className="text-2xl font-bold mb-4 text-cyan-400">Bill Review</h4>
                      <p className="text-cyan-100/70">Advocates save members 20-50% on medical bills.</p>
                   </div>
                </motion.div>
             ) : (
                <motion.div 
                   key="comp"
                   initial={{ opacity: 0, x: 20 }}
                   animate={{ opacity: 1, x: 0 }}
                   exit={{ opacity: 0, x: -20 }}
                   className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                   <div className="p-8 bg-blue-950/50 rounded-3xl border border-white/10">
                      <h4 className="text-2xl font-bold mb-4 text-cyan-400">50% Utilization</h4>
                      <p className="text-cyan-100/70">Industry-leading engagement via no-copay plans.</p>
                   </div>
                   <div className="p-8 bg-blue-950/50 rounded-3xl border border-white/10">
                      <h4 className="text-2xl font-bold mb-4 text-cyan-400">Employee Wellness</h4>
                      <p className="text-cyan-100/70">Quicker access leads to better healthcare outcomes.</p>
                   </div>
                   <div className="p-8 bg-blue-950/50 rounded-3xl border border-white/10">
                      <h4 className="text-2xl font-bold mb-4 text-cyan-400">Enhanced Benefits</h4>
                      <p className="text-cyan-100/70">Stronger relationships with the collective workforce.</p>
                   </div>
                </motion.div>
             )}
           </AnimatePresence>
        </div>
      </section>

      {/* 07: OUR NETWORK */}
      <section className="snap-start slide-section bg-white text-blue-950">
        <div className="max-w-6xl w-full">
           <SlideHeader title="The Network" subtitle="Deeply rooted partnerships with unions and government." />
           
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="bg-blue-950 p-12 rounded-[3rem] text-white shadow-2xl">
                 <h4 className="text-3xl font-bold mb-8 text-cyan-400">Targeted Network</h4>
                 <div className="space-y-6">
                    {[
                      { name: 'Student Housing REITs', count: '1.2M+ Units' },
                      { name: 'Property Mgmt Groups', count: 'Mid-Market Leaders' },
                      { name: 'AFL-CIO', count: '12.1M+ Members' },
                      { name: 'Hospitality Chains', count: 'Virtual Concierge' }
                    ].map((item, i) => (
                      <div key={i} className="flex justify-between items-center pb-4 border-b border-white/10">
                        <span className="font-medium text-cyan-300">{item.name}</span>
                        <span className="text-white font-bold">{item.count}</span>
                      </div>
                    ))}
                 </div>
              </div>
              
              <div className="space-y-8">
                 <h3 className="text-4xl font-black text-blue-900 leading-tight">National Reach. <br /> Local Impact.</h3>
                 <p className="text-lg text-slate-600">
                    Cedexx leverages strategic relationships with Property REITs, Unions, and 
                    Hospitality leaders to deliver healthcare as a standard utility across America.
                 </p>
                 <div className="flex gap-4">
                    <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold">View List</button>
                    <button className="border border-cyan-200 px-8 py-3 rounded-full font-bold">Inquire</button>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* 08: PORTFOLIO UTILITY & IMPACT */}
      <section className="snap-start slide-section bg-slate-50">
        <div className="max-w-6xl w-full">
           <SlideHeader title="The Portfolio Multiplier" subtitle="Healthcare as a high-value utility." />
           
           <p className="text-xl text-slate-600 mb-12 max-w-2xl">
              By adding Cedexx to a property portfolio, managers turn a cost-center 
              into a powerful amenity that increases asset valuation and retention.
           </p>

           <div className="portfolio-impact-container">
              <div className="valuation-box bg-blue-950 text-white">
                 <div className="text-cyan-400 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Annual NOI Multiplication</div>
                 <div className="valuation-box-value">$420,000</div>
                 <div className="text-cyan-100/50 text-xs mt-4 font-bold uppercase tracking-widest">Direct Portfolio Revenue</div>
              </div>

              <div className="valuation-box green-valuation-box shadow-2xl scale-105 border-0">
                 <div className="text-blue-950/70 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Asset Valuation Expansion</div>
                 <div className="valuation-box-value">$8,400,000</div>
                 <div className="text-blue-950/50 text-xs mt-4 font-bold uppercase tracking-widest">At 5.0% Exit Cap Rate</div>
              </div>

              <div className="valuation-box bg-white border-blue-100">
                 <div className="text-blue-600 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Utility Delta</div>
                 <div className="valuation-box-value text-blue-950">20X</div>
                 <div className="text-slate-400 text-xs mt-4 font-bold uppercase tracking-widest">Valuation Multiplier</div>
              </div>
           </div>

           <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div className="space-y-2">
                 <div className="text-3xl font-black text-blue-950">15%</div>
                 <div className="text-slate-500 font-bold text-xs uppercase tracking-widest">Retention Boost</div>
              </div>
              <div className="space-y-2">
                 <div className="text-3xl font-black text-blue-950">$1.2M</div>
                 <div className="text-slate-500 font-bold text-xs uppercase tracking-widest">Annual Savings</div>
              </div>
              <div className="space-y-2">
                 <div className="text-3xl font-black text-blue-950">HIPAA</div>
                 <div className="text-slate-500 font-bold text-xs uppercase tracking-widest">Compliant Ready</div>
              </div>
           </div>
        </div>
      </section>

      {/* 09: PROJECTIONS */}
      <section className="snap-start slide-section bg-cyan-50">
        <div className="max-w-6xl w-full">
           <SlideHeader title="Clear Path To Scale" subtitle="Subscriber and Revenue Projections." />
           
           <div className="bg-white p-12 rounded-[3rem] border border-cyan-100 shadow-xl overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-blue-900 border-b-2 border-cyan-50">
                    <th className="pb-6 font-black text-xl">Metric (Year 5)</th>
                    <th className="pb-6 font-black text-xl text-right">Target</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cyan-50">
                   <tr className="group">
                     <td className="py-6 font-bold text-slate-700">Total Subscribers</td>
                     <td className="py-6 text-right font-black text-4xl text-blue-600">6.7 Million</td>
                   </tr>
                   <tr>
                     <td className="py-6 font-bold text-slate-700">Annual Revenue</td>
                     <td className="py-6 text-right font-black text-4xl text-blue-600">$612.4M</td>
                   </tr>
                   <tr>
                     <td className="py-6 font-bold text-slate-700">EBITDA</td>
                     <td className="py-6 text-right font-black text-4xl text-blue-600">$222.1M</td>
                   </tr>
                   <tr>
                     <td className="py-6 font-bold text-slate-700">Profit Margin</td>
                     <td className="py-6 text-right font-black text-4xl text-blue-600">36.3%</td>
                   </tr>
                </tbody>
              </table>
           </div>
           
           <div className="mt-12 text-center text-slate-500 font-medium">
             Pricing strategy: Only $18/month per family plan.
           </div>
        </div>
      </section>

      {/* 09: VALUATION & EBITDA */}
      <section className="snap-start slide-section bg-blue-950 text-white">
        <div className="max-w-5xl w-full text-center">
            <h2 className="text-8xl font-black mb-12 text-cyan-400 leading-tight">
               $1.3B <br /> <span className="text-white text-5xl">EBITDA Valuation</span>
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16">
               <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
                  <div className="text-5xl font-black mb-4">12.0x</div>
                  <div className="text-cyan-500 font-bold uppercase tracking-widest text-sm">EBITDA Multiple</div>
               </div>
               <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
                  <div className="text-5xl font-black mb-4">34.1%</div>
                  <div className="text-cyan-500 font-bold uppercase tracking-widest text-sm">Avg Margin</div>
               </div>
               <div className="p-8 bg-white/5 rounded-3xl border border-white/10">
                  <div className="text-5xl font-black mb-4">63%</div>
                  <div className="text-cyan-500 font-bold uppercase tracking-widest text-sm">Projected IRR</div>
               </div>
            </div>
            
            <p className="mt-20 text-cyan-100/60 max-w-2xl mx-auto italic text-lg">
               "Our valuation reflects robust growth trajectory supported by consistent EBITDA expansion and scalable operations in the high-growth tele-health sector."
            </p>
        </div>
      </section>

      {/* 10: TEAM */}
      <section className="snap-start slide-section bg-white">
        <div className="max-w-6xl w-full">
           <SlideHeader title="Executive Leadership" subtitle="Experience from Apple, Disney, & Top-Tier Capital." />
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: 'Luis A. Urrea', role: 'Chief Executive Officer', exp: 'CEO at Voyance. Go4Clients, LandFall Data.' },
                { name: 'Ron Symon', role: 'Chief Marketing Officer', exp: 'Founder Seraphim Capital. Acquire Interactive.' },
                { name: 'Rodler Mezadieu', role: 'VP of Sales', exp: 'Visionary. Apple, Disney, Voyance, Cyrkus Inc.' }
              ].map((member, i) => (
                <motion.div 
                   key={i}
                   whileHover={{ y: -10 }}
                   className="p-10 bg-slate-50 rounded-[3rem] border border-slate-100 flex flex-col items-center text-center"
                >
                  <div className="w-32 h-32 bg-blue-900 rounded-full mb-8" />
                  <h4 className="text-2xl font-black text-blue-950 mb-2">{member.name}</h4>
                  <p className="text-blue-600 font-bold mb-6">{member.role}</p>
                  <p className="text-slate-500 text-sm leading-relaxed">{member.exp}</p>
                </motion.div>
              ))}
           </div>
        </div>
      </section>

      {/* 11: STRATEGIC CAPITAL & EXIT */}
      <section className="snap-start slide-section bg-cyan-50 text-blue-950">
        <div className="max-w-6xl w-full">
           <SlideHeader title="The Path To Public" subtitle="Secure. Scale. List." />
           
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              <div className="space-y-12">
                 <div className="p-10 bg-blue-900 rounded-[3rem] text-white shadow-2xl">
                    <h3 className="text-3xl font-bold mb-4 text-cyan-400">CAD $25M Facility</h3>
                    <p className="text-cyan-100/70 mb-8">Provided by Global Emerging Markets (GEM) for corporate expansion.</p>
                    <div className="text-5xl font-black">$5,000,000</div>
                    <div className="text-cyan-400 text-sm mt-2 font-bold uppercase tracking-widest">Seeking Strategic Funding</div>
                 </div>
                 
                 <div className="p-8 bg-white border border-cyan-100 rounded-3xl">
                    <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                       <CheckCircle2 className="text-cyan-500" /> GEM Ready
                    </h4>
                    <p className="text-slate-600 text-sm">Legal processes finalized for the equity line facility.</p>
                 </div>
              </div>
              
              <div className="space-y-12">
                 <div className="space-y-8">
                    {[
                      { step: '1', title: 'Secure Funding', desc: 'Finalize legal with GEM.' },
                      { step: '2', title: 'Public Prep', desc: 'Private Placement Memorandum (PPM) & Audit.' },
                      { step: '3', title: 'TSX.V Listing', desc: 'RTO into SPAC or CPC. Dual list on OTCQX.' }
                    ].map((item, i) => (
                      <div key={i} className="flex gap-6">
                        <div className="w-12 h-12 bg-blue-950 rounded-2xl flex items-center justify-center text-white font-black shrink-0">
                          {item.step}
                        </div>
                        <div>
                          <h4 className="text-2xl font-bold text-blue-900">{item.title}</h4>
                          <p className="text-slate-600">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                 </div>
                 
                 <div className="p-10 bg-white rounded-[3rem] border border-cyan-100">
                    <h4 className="text-xl font-bold mb-4">Strategic Contact</h4>
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center">
                          <Contact2 className="text-blue-600" />
                       </div>
                       <div>
                          <div className="font-black text-blue-950">Jon Belkin</div>
                          <div className="text-blue-600 font-bold">(786) 436-4396</div>
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* FOOTER / CONTACT */}
      <section className="snap-start slide-section bg-blue-950 text-white text-center">
         <div className="max-w-4xl">
            <h2 className="text-5xl md:text-8xl font-black mb-12 tracking-tight">Join The Future <br /> Of Care.</h2>
            <p className="text-cyan-400 text-2xl font-medium mb-16">
               Join Us To Provide Exceptional Healthcare Experience at Every Touchpoint.
            </p>
            <button className="bg-cyan-500 text-blue-950 px-16 py-6 rounded-full font-black text-2xl hover:scale-105 transition-transform">
               Invest Now
            </button>
            
            <div className="mt-24 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-12 opacity-80">
              <div className="text-xl font-bold tracking-tighter text-left">
                Cedexx
                <div className="text-[10px] text-cyan-400 font-black tracking-[0.3em] uppercase mt-1">Health Tech</div>
              </div>
              
              <div className="flex flex-col md:flex-row gap-10 text-sm">
                <div className="flex flex-col items-center md:items-start">
                  <span className="text-cyan-500 uppercase text-[9px] font-black tracking-widest mb-1">Inquiries</span>
                  <a href="mailto:info@cedexx.net" className="font-bold hover:text-cyan-400">info@cedexx.net</a>
                </div>
                <div className="flex flex-col items-center md:items-start">
                  <span className="text-cyan-500 uppercase text-[9px] font-black tracking-widest mb-1">Direct</span>
                  <a href="tel:9546246744" className="font-bold hover:text-cyan-400">(954) 624-6744</a>
                </div>
              </div>

              <div className="text-xs text-slate-400 max-w-[200px] text-right">
                © 2026 Transforming Healthcare Access with Advanced Technology.
              </div>
            </div>
         </div>
      </section>
      
    </main>
  );
}
