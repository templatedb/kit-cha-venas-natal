import React, { useState, useEffect } from 'react';
import { Gift, ShoppingCart, Lock } from 'lucide-react';

interface HeaderProps {
  onOpenCheckout: () => void;
}

export default function Header({ onOpenCheckout }: HeaderProps) {
  const [scrolled, setScrolled] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Porquê Usar?', href: '#sobre' },
    { label: 'O que Inclui?', href: '#conteudo' },
    { label: 'Bónus Gratuitos', href: '#bonus' },
    { label: 'Testemunhos', href: '#depoimentos' },
    { label: 'Dúvidas', href: '#faq' }
  ];

  return (
    <header 
      style={{ contentVisibility: 'auto' }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-350 ${
        scrolled 
          ? 'bg-white/70 backdrop-blur-md border-b border-white/80 shadow-[0_4px_30px_rgba(75,44,130,0.03)] py-3' 
          : 'bg-white/30 backdrop-blur-sm border-b border-white/20 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo & Name */}
        <a href="#" className="flex items-center gap-2 hover:opacity-90 transition-opacity font-sans">
          <div className="w-10 h-10 bg-[#165B33] rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-emerald-900/15">
            <Gift className="w-5 h-5" />
          </div>
          <div className="text-left leading-none font-sans">
            <strong className="text-sm sm:text-base font-extrabold tracking-tight block text-[#4B342B]">
              Kit <span className="text-[#165B33] font-bold">Amigo Secreto</span>
            </strong>
            <span className="text-[9px] uppercase tracking-wider text-slate-500 block font-mono">100% DIGITAL</span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-xs sm:text-sm font-semibold">
          {navLinks.map((link) => (
            <a 
              key={link.label}
              href={link.href}
              className="text-slate-600 hover:text-[#165B33] transition-colors cursor-pointer"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right Action buttons */}
        <div className="hidden sm:flex items-center gap-4">
          <span className="text-[10px] text-slate-500 font-medium flex items-center gap-1 uppercase tracking-wider bg-white/60 px-2.5 py-1 rounded-full border border-slate-100">
            <Lock className="w-3 h-3 text-[#165B33]" /> SSL Seguro
          </span>
          <button
            onClick={onOpenCheckout}
            className="flex items-center gap-1.5 px-5 py-2.5 bg-[#1E7142] hover:bg-[#114627] text-white font-bold text-xs rounded-xl shadow-lg hover:shadow-[#165B33]/20 hover:scale-[1.02] active:scale-[0.98] transition-all cursor-pointer uppercase tracking-wider border-b-2 border-[#0B301A]"
          >
            <ShoppingCart className="w-3.5 h-3.5" /> Aceder à Oferta
          </button>
        </div>

        {/* Mobile menu trigger button */}
        <div className="lg:hidden flex items-center gap-3">
          <button
            onClick={onOpenCheckout}
            className="px-3.5 py-2 bg-[#1E7142] hover:bg-[#114627] text-white font-bold text-xs rounded-lg flex items-center gap-1 shadow border-b-2 border-[#0B301A] active:scale-95 transition-all"
          >
            Aceder à Oferta
          </button>
        </div>

      </div>

    </header>
  );
}
