'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { 
  ArrowLeft, 
  ArrowRight, 
  ChevronLeft, 
  ChevronRight, 
  Maximize2, 
  RotateCcw,
  CheckCircle2,
  Stethoscope,
  Users,
  Smartphone,
  TrendingDown,
  DollarSign,
  TrendingUp,
  Globe,
  Award,
  Contact2
} from 'lucide-react';

const SLIDES = [
  { type: 'hero', title: 'Transforming Healthcare Access', subtitle: 'With Advanced Technology' },
  { type: 'problem', title: 'Healthcare is Broken', subtitle: '70% of US adults feel the system is failing.' },
  { type: 'solution', title: 'The Solution', subtitle: 'Direct connection to doctors anytime, anywhere.' },
  { type: 'market', title: 'Market Dynamics', subtitle: '$115B Global Telemedicine Market.' },
  { type: 'segments', title: 'Target Segments', subtitle: 'Uninsured, Mothers, Millennials, Medicare.' },
  { type: 'offer', title: 'Uber for Healthcare', subtitle: 'RX Server, Bill Review, & Utilization.' },
  { type: 'partners', title: 'The Network', subtitle: 'Unions & Corporate Partnerships (Millions Covered).' },
  { type: 'projections', title: 'Measurable Growth', subtitle: '6.7M Subscribers & Scaling.' },
  { type: 'valuation', title: 'Financial Trajectory', subtitle: '$1.3B EBITDA Valuation.' },
  { type: 'team', title: 'Leadership Team', subtitle: 'Experience from Apple, Disney, Voyance.' },
  { type: 'capital', title: 'Strategic Capital', subtitle: 'CAD $25M Facility Ready.' },
  { type: 'contact', title: 'Join Us', subtitle: 'Belkin (786) 436-4396' }
];

export default function PresentationMode() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => {
    if (currentSlide < SLIDES.length - 1) setCurrentSlide(currentSlide + 1);
  };

  const prevSlide = () => {
    if (currentSlide > 0) setCurrentSlide(currentSlide - 1);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') nextSlide();
      if (e.key === 'ArrowLeft') prevSlide();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  return (
    <main className="h-screen w-screen bg-emerald-950 text-white overflow-hidden relative flex flex-col items-center justify-center">
      
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-emerald-400 rounded-full blur-[200px]" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-emerald-500 rounded-full blur-[150px]" />
      </div>

      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1 bg-white/10 z-20">
        <motion.div 
          initial={{ width: '0%' }}
          animate={{ width: `${((currentSlide + 1) / SLIDES.length) * 100}%` }}
          className="h-full bg-emerald-500"
        />
      </div>

      {/* Slide Index */}
      <div className="absolute bottom-8 left-8 text-white/50 font-bold text-sm z-20 font-inter">
        {String(currentSlide + 1).padStart(2, '0')} / {SLIDES.length}
      </div>

      <AnimatePresence mode="wait">
        <motion.div 
          key={currentSlide}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="w-full h-full flex items-center justify-center p-8 md:p-20"
        >
          <div className="max-w-6xl w-full">
            
            {/* HERO TYPE */}
            {SLIDES[currentSlide].type === 'hero' && (
              <div className="text-center">
                <motion.h1 className="text-7xl md:text-[9rem] font-bold leading-tight mb-8 tracking-tighter">
                  Transforming <br /> Healthcare.
                </motion.h1>
                <div className="text-emerald-400 text-3xl md:text-5xl font-light">With Advanced Technology</div>
              </div>
            )}

            {/* PROBLEM TYPE */}
            {SLIDES[currentSlide].type === 'problem' && (
               <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div className="space-y-8">
                     <h2 className="text-5xl md:text-8xl font-black">Healthcare <br /> Is Broken.</h2>
                     <p className="text-2xl text-emerald-100/70 max-w-lg">
                        70% of adults feel the system is failing. 46% delayed care due to financial barriers.
                     </p>
                  </div>
                  <div className="p-12 bg-white/5 border border-white/10 rounded-[3rem] text-center">
                     <div className="text-8xl font-black text-emerald-500 mb-4">2,500</div>
                     <div className="text-xl uppercase font-bold tracking-widest text-white/60">Patients Per Physician</div>
                  </div>
               </div>
            )}

            {/* TEAM/SIMPLE TYPE (Generic fallback for presentation) */}
            {['solution', 'market', 'segments', 'offer', 'partners', 'projections', 'valuation', 'team', 'capital', 'contact'].includes(SLIDES[currentSlide].type) && (
              <div className="text-left">
                <div className="inline-block bg-emerald-500 text-emerald-950 px-6 py-2 rounded-full font-black text-sm uppercase tracking-widest mb-6">
                  {SLIDES[currentSlide].title}
                </div>
                <h2 className="text-6xl md:text-8xl font-bold mb-10 leading-tight">
                  {SLIDES[currentSlide].subtitle}
                </h2>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 opacity-50">
                   <div className="w-12 h-12 bg-white/20 rounded-xl" />
                   <div className="w-12 h-12 bg-white/20 rounded-xl" />
                   <div className="w-12 h-12 bg-white/20 rounded-xl" />
                   <div className="w-12 h-12 bg-white/20 rounded-xl" />
                </div>
              </div>
            )}

          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 right-8 flex gap-4 z-20">
        <button 
           onClick={prevSlide}
           aria-label="Previous Slide"
           className="p-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button 
           onClick={nextSlide}
           aria-label="Next Slide"
           className="p-4 rounded-full bg-emerald-500 text-emerald-950 hover:bg-emerald-400 transition-colors"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

    </main>
  );
}
