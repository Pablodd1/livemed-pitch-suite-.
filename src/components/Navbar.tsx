'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Layout, Presentation, FileText, Menu, X } from 'lucide-react';
import { useState } from 'react';

const links = [
  { name: 'Interactive', href: '/', icon: Layout },
  { name: 'Pitch Mode', href: '/pitch', icon: Presentation },
  { name: 'PDF Static', href: '/pdf', icon: FileText },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-2xl">
      <div className="bg-blue-950/80 backdrop-blur-xl border border-white/10 rounded-full py-3 px-6 shadow-2xl flex items-center justify-between">
        <Link href="/" className="text-xl font-black text-white tracking-tighter uppercase tracking-widest text-cyan-400">Cedexx</Link>
        
        <div className="hidden md:flex gap-6 items-center">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link 
                key={link.href} 
                href={link.href}
                className={`flex items-center gap-2 text-sm font-bold transition-colors ${isActive ? 'text-cyan-400' : 'text-cyan-100/60 hover:text-white'}`}
              >
                <Icon className="w-4 h-4" />
                {link.name}
              </Link>
            );
          })}
        </div>

        <button 
           onClick={() => setIsOpen(!isOpen)}
           className="md:hidden text-white"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isOpen && (
         <div className="absolute top-20 left-0 w-full bg-blue-950 border border-white/10 rounded-3xl p-6 md:hidden flex flex-col gap-4">
            {links.map((link) => (
               <Link 
                 key={link.href} 
                 href={link.href} 
                 onClick={() => setIsOpen(false)}
                 className="text-lg font-bold text-cyan-100 hover:text-white"
               >
                 {link.name}
               </Link>
            ))}
         </div>
      )}
    </nav>
  );
}
