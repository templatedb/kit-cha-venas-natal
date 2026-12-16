import React from 'react';
import { Lock, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="py-16 px-4 sm:px-6 lg:px-8 bg-[#4B342B] text-[#FAF6EF]/80 border-t border-white/10 font-sans text-left relative">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Left Side: Brand & Contacts */}
        <div className="max-w-md text-center md:text-left">
          <strong className="text-white text-base font-display flex items-center justify-center md:justify-start gap-1">
            🎁 Kit Amigo Secreto <span className="text-white font-bold font-sans text-xs bg-[#165B33] border border-[#86EFAC]/30 px-2 py-0.5 rounded-full ml-1 uppercase">100% DIGITAL</span>
          </strong>
          <p className="text-xs text-[#FAF6EF]/70 mt-2 leading-relaxed">
            A nossa missão é facilitar a criação de chávenas personalizadas e lembranças criativas para o Natal e amigo secreto com +400 artes digitais prontas para descarregar, personalizar com nome ou fotografia e imprimir.
          </p>
          <div className="mt-4 flex flex-col md:flex-row items-center gap-4 text-xs text-[#FAF6EF]/60">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#86EFAC]" />
              <span>Suporte: <a href="mailto:essenciaadafe@gmail.com" className="hover:text-white underline font-semibold">essenciaadafe@gmail.com</a></span>
            </div>
            <div className="flex gap-3 text-[11px] font-medium text-[#FAF6EF]/50">
              <a href="#termos" className="hover:text-white underline" onClick={(e) => e.preventDefault()}>Termos de Utilização</a>
              <span className="opacity-40">•</span>
              <a href="#privacidade" className="hover:text-white underline" onClick={(e) => e.preventDefault()}>Política de Privacidade</a>
            </div>
          </div>
        </div>

        {/* Middle Side: Dynamic Back To Top button and Security items */}
        <div className="flex flex-col items-center md:items-end gap-3 text-center md:text-right text-xs">
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-xl px-4 py-2">
            <Lock className="w-3.5 h-3.5 text-[#86EFAC]" />
            <span className="text-[11px] font-medium text-white font-sans">Transação de pagamento encriptada e segura</span>
          </div>

          <p className="text-[10px] text-[#FAF6EF]/60">
            © 2026 Kit Amigo Secreto — Chávenas de Natal. Todos os direitos reservados.
          </p>

          <p className="text-[10px] text-[#FAF6EF]/50 max-w-xs leading-normal">
            Produto 100% digital com entrega imediata por e-mail. Chávena física não incluída. A redistribuição ou revenda não autorizada dos ficheiros digitais na internet é proibida.
          </p>

          {/* Scroll to top link */}
          <button 
            onClick={scrollToTop}
            className="flex items-center gap-1 text-xs text-[#86EFAC] hover:text-white font-bold mt-2 cursor-pointer transition-colors focus:outline-none"
          >
            Voltar ao Topo <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
