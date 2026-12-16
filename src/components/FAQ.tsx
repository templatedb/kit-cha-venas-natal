import React, { useState } from 'react';
import { Search, ChevronDown, ChevronUp, Mail } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const FAQ_DATA: FAQItem[] = [
  {
    category: 'Entrega',
    question: 'Como recebo o material após a compra?',
    answer: 'O envio é automático e imediato por e-mail assim que o pagamento seguro online é confirmado. Recebes um link exclusivo para acederes e descarregares todas as artes digitais diretamente no teu telemóvel ou computador. Caso não encontres na caixa de entrada, verifica as pastas de "Spam" ou "Promoções".'
  },
  {
    category: 'Formato',
    question: 'O produto é físico ou digital?',
    answer: 'Trata-se de um produto 100% DIGITAL — chávena física não incluída. Recebes as +400 artes prontas para chávenas (+150 com mockups e +250 sem mockups), 50 frases prontas e os bónus do pacote escolhido por e-mail para descarregar, personalizar e imprimir sem teres de pagar portes de envio.'
  },
  {
    category: 'Utilização',
    question: 'Posso imprimir as artes as vezes que quiser?',
    answer: 'Sim! Uma vez adquirido, o material é teu com acesso vitalício. Podes descarregar e imprimir as vezes que quiseres, seja para fazer chávenas personalizadas e lembranças para a tua família e amigo secreto ou para responder a encomendas neste Natal e nos próximos anos.'
  },
  {
    category: 'Aplicação',
    question: 'As artes servem apenas para chávena ou também para outras superfícies?',
    answer: 'As artes são otimizadas para chávenas personalizadas, mas também funcionam perfeitamente para aplicação noutras superfícies de vidro e artigos semelhantes para oferecer ou montar conjuntos de lembranças.'
  },
  {
    category: 'Experiência',
    question: 'Preciso de saber desenhar ou ter experiência em edição?',
    answer: 'Não, de forma alguma! As artes já vêm prontas para descarregar e imprimir. Se quiseres torná-las ainda mais especiais, podes personalizar facilmente colocando o nome ou a fotografia da pessoa a quem vais oferecer.'
  },
  {
    category: 'Acesso',
    question: 'Durante quanto tempo terei acesso ao kit digital?',
    answer: 'O teu acesso é VITALÍCIO. Podes aceder e descarregar os teus ficheiros a qualquer momento, sem prazo de validade, e ainda contas com suporte 24 horas caso precises de ajuda.'
  }
];

export default function FAQ() {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [openIndex, setOpenIndex] = useState<number | null>(0); // first is open by default

  const toggleAccordion = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const filteredFAQ = FAQ_DATA.filter(item => 
    item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="faq" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#FAF6EF] to-white relative">
      <div className="absolute top-0 inset-x-0 h-px bg-[#EFE3D3]/50" />
      
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-[#165B33] bg-[#FAF6EF] px-3 py-1 rounded-full border border-[#EFE3D3]">
            Dúvidas Frequentes (FAQ)
          </span>
          <h2 className="text-3xl font-extrabold text-[#4B342B] tracking-tight mt-3">
            Perguntas <span className="text-[#D62828] font-bold">Frequentes</span>
          </h2>
          <p className="text-sm text-slate-600 mt-2 font-sans">
            Tens alguma dúvida sobre o Kit Amigo Secreto e as artes para chávenas de Natal? Nós respondemos!
          </p>
        </div>

        {/* Search Input Filter */}
        <div className="mb-8 relative max-w-lg mx-auto">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input 
            type="text" 
            placeholder="Escreve a tua dúvida aqui... (ex: digital, e-mail, imprimir, chávena)"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#165B33] focus:bg-white transition-all shadow-inner"
          />
        </div>

        {/* Accordions List */}
        <div className="space-y-3">
          {filteredFAQ.length > 0 ? (
            filteredFAQ.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div 
                  key={idx}
                  className={`bg-slate-50/50 hover:bg-slate-50 rounded-2xl border transition-all duration-300 ${
                    isOpen 
                      ? 'border-[#165B33]/40 bg-[#FAF6EF]/50 shadow-md' 
                      : 'border-slate-100 hover:border-slate-200'
                  }`}
                >
                  <button
                    onClick={() => toggleAccordion(idx)}
                    className="w-full py-4 px-5 sm:px-6 flex items-center justify-between text-left font-sans focus:outline-none"
                  >
                    <span className="font-bold text-slate-900 text-xs sm:text-sm md:text-base flex items-center gap-2">
                      <span className="text-[#165B33] text-[10px] font-bold font-mono tracking-wider bg-[#FAF6EF] px-2.5 py-0.5 rounded-full uppercase scale-90 sm:scale-100 border border-[#EFE3D3]">
                        {item.category}
                      </span>
                      {item.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-slate-400 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                    )}
                  </button>

                  <div 
                    className={`overflow-hidden transition-all duration-300 ${
                      isOpen ? 'max-h-72 border-t border-slate-150/50' : 'max-h-0'
                    }`}
                  >
                    <div className="p-5 sm:p-6 text-slate-600 text-xs sm:text-sm leading-relaxed font-sans bg-white/60">
                      {item.answer}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-8 text-center text-slate-400 font-sans text-xs">
              Nenhuma pergunta encontrada para a tua pesquisa. Tens alguma dúvida específica? Fala connosco agora mesmo por e-mail!
            </div>
          )}
        </div>

        {/* Live Support Bottom Bar */}
        <div className="mt-12 bg-[#FAF6EF] rounded-2xl border border-[#EFE3D3] p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-left">
          <div className="flex items-center gap-3">
            <span className="p-3 bg-emerald-50 text-[#165B33] rounded-full text-lg">💬</span>
            <div>
              <h4 className="font-extrabold text-[#4B342B] text-sm">Ainda tens dúvidas? Fala com o nosso Suporte 24 Horas</h4>
              <p className="text-xs text-slate-500 font-sans">Estamos disponíveis para te ajudar por e-mail com o acesso, o descarregamento e a personalização do teu kit digital.</p>
            </div>
          </div>
          <a 
            href="mailto:essenciaadafe@gmail.com" 
            className="py-2.5 px-5 bg-white border border-[#EFE3D3] text-[#4B342B] hover:text-white hover:bg-[#165B33] hover:border-[#165B33] rounded-xl text-xs font-bold whitespace-nowrap shadow-sm transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Mail className="w-3.5 h-3.5" /> Enviar Mensagem
          </a>
        </div>

      </div>
    </section>
  );
}
