import React from 'react';
import { ShieldCheck, ArrowRight, Check } from 'lucide-react';

interface GuaranteeProps {
  onOpenCheckout: () => void;
}

export default function Guarantee({ onOpenCheckout }: GuaranteeProps) {
  return (
    <section id="garantia" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#FAF6EF]/50 text-slate-800 relative overflow-hidden">
      
      {/* Background decorations */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FAF6EF] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Main Glassmorphism container */}
        <div className="bg-gradient-to-br from-white to-[#FAF6EF] border border-[#EFE3D3] rounded-3xl p-8 sm:p-14 shadow-2xl overflow-hidden relative text-center flex flex-col items-center">
          
          {/* Subtle ribbon or badge */}
          <div className="w-16 h-16 mb-6 bg-emerald-50 border border-emerald-200 rounded-full flex items-center justify-center text-[#165B33] shadow-inner relative">
            <ShieldCheck className="w-8 h-8" strokeWidth={2.5} />
          </div>

          <span className="text-xs font-bold uppercase tracking-wider text-[#165B33] font-mono px-3 py-1 bg-[#FAF6EF] border border-[#EFE3D3]/60 rounded-full mb-4">
            Risco Zero na Tua Compra Digital
          </span>

          <h2 className="text-2xl sm:text-4xl font-extrabold mb-4 font-display text-[#4B342B]">
            Garantia Incondicional de <span className="text-[#D62828]">Satisfação de 7 Dias</span>
          </h2>

          <p className="text-xs sm:text-base text-slate-600 max-w-3xl leading-relaxed font-sans mb-8">
            Queremos que te sintas totalmente tranquilo(a) ao adquirir o teu Kit Amigo Secreto. Acede às +400 artes para chávenas, frases prontas e materiais digitais do teu pacote. <strong>Se por qualquer motivo não gostares das artes, achares difícil de utilizar ou sentires que o kit não facilitou o teu Natal, basta enviares-nos um e-mail no prazo de 7 dias</strong>.
          </p>

          <p className="text-sm sm:text-base font-bold text-[#4B342B] bg-white border border-[#EFE3D3] py-4 px-6 rounded-2xl max-w-2xl font-sans mb-10 shadow-sm leading-relaxed">
            “Devolvemos 100% do valor investido de imediato. Sem perguntas, sem burocracia e sem complicações.”
          </p>

          {/* Core Trust Checklist points */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left max-w-3xl w-full text-xs font-sans mb-10 border-t border-[#EFE3D3] pt-8 mt-2">
            <div className="flex gap-2.5 items-start">
              <span className="p-1 bg-[#8FA58A]/10 text-[#8FA58A] rounded-full border border-[#8FA58A]/20 shrink-0">
                <Check className="w-3.5 h-3.5" />
              </span>
              <div>
                <strong className="text-[#4B342B] block font-bold mb-0.5">Acesso Imediato por E-mail</strong>
                <span className="text-slate-600 leading-snug">O teu kit digital chega ao e-mail registado logo após a confirmação do pagamento.</span>
              </div>
            </div>

            <div className="flex gap-2.5 items-start">
              <span className="p-1 bg-[#8FA58A]/10 text-[#8FA58A] rounded-full border border-[#8FA58A]/20 shrink-0">
                <Check className="w-3.5 h-3.5" />
              </span>
              <div>
                <strong className="text-[#4B342B] block font-bold mb-0.5">Cancelamento Rápido</strong>
                <span className="text-slate-600 leading-snug">Não precisas de ligar para o banco. Basta um único e-mail para o suporte e o teu reembolso é processado.</span>
              </div>
            </div>

            <div className="flex gap-2.5 items-start">
              <span className="p-1 bg-[#8FA58A]/10 text-[#8FA58A] rounded-full border border-[#8FA58A]/20 shrink-0">
                <Check className="w-3.5 h-3.5" />
              </span>
              <div>
                <strong className="text-[#4B342B] block font-bold mb-0.5">Suporte 24h e Acesso Vitalício</strong>
                <span className="text-slate-600 leading-snug">Conta com a nossa equipa sempre que precisares para descarregar, personalizar e imprimir as tuas artes.</span>
              </div>
            </div>
          </div>

          {/* Urgency CTA inside Guarantee */}
          <button
            onClick={onOpenCheckout}
            className="w-full sm:w-auto px-10 py-4.5 bg-[#1E7142] hover:bg-[#114627] text-white font-extrabold rounded-2xl text-xs sm:text-sm uppercase tracking-wide active:scale-[0.98] transition-all flex items-center justify-center gap-2 group cursor-pointer shadow-xl border-b-2 border-[#0B301A]"
          >
            Quero o Meu Kit de Natal com Risco Zero <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

        </div>

      </div>
    </section>
  );
}
