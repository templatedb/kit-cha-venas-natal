import React from 'react';

export default function WhyChoose() {
  const benefits = [
    {
      icon: '⚡',
      title: 'Poupança de Tempo',
      desc: 'Nada de perder horas à procura de artes soltas ou a tentar criar tudo do zero. Descarrega, personaliza e deixa as tuas chávenas prontas em minutos.'
    },
    {
      icon: '✨',
      title: 'Facilidade para Principiantes',
      desc: 'Não precisas de saber desenhar nem de dominar programas complexos. Os ficheiros já vêm organizados para qualquer pessoa usar sem complicações.'
    },
    {
      icon: '🖨️',
      title: 'Artes Prontas para Imprimir',
      desc: '+400 artes em alta definição (+150 com mockups e +250 sem mockups), preparadas para sublimação e impressão em casa ou na tipografia.'
    },
    {
      icon: '📸',
      title: 'Personalizar com Nome ou Fotografia',
      desc: 'Torna cada chávena personalizada única ao adicionar o nome do destinatário, uma fotografia especial ou ao escolher entre as 50 frases prontas incluídas.'
    },
    {
      icon: '🎁',
      title: 'Perfeito para Amigo Secreto, Natal e Lembranças',
      desc: 'Modelos criativos para oferecer à família, amigos, colegas de trabalho, festas de empresa ou para responder a encomendas de fim de ano.'
    },
    {
      icon: '🛡️',
      title: 'Suporte 24 Horas e Acesso Vitalício',
      desc: 'Recebes tudo imediatamente por e-mail, descarregas as vezes que quiseres sem expirar e contas com suporte 24 horas sempre que precisares.'
    }
  ];

  return (
    <section id="sobre" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#EFE3D3] text-slate-800 relative overflow-hidden">
      
      {/* Background soft blur shapes */}
      <div className="absolute top-1/4 left-[-150px] w-96 h-96 bg-[#8FA58A]/10 rounded-full blur-[120px] opacity-40 pointer-events-none" />
      <div className="absolute bottom-10 right-[-150px] w-96 h-96 bg-emerald-50/40 rounded-full blur-[120px] opacity-50 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Core Benefits */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#165B33] bg-[#FAF6EF] px-3 py-1 rounded-full border border-[#EFE3D3] shadow-sm inline-block">
            PRATICIDADE TOTAL
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#4B342B] tracking-tight mt-4">
            Por que razão escolher o <span className="text-[#D62828] font-bold">Kit Amigo Secreto</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-4 leading-relaxed font-sans">
            Artes digitais prontas para descarregar, personalizar e imprimir no Natal sem complicações
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((b, i) => (
            <div 
              key={i} 
              className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-md border border-white hover:shadow-xl hover:border-[#165B33]/40 hover:scale-[1.01] transition-all duration-300 flex flex-col gap-4 text-left group"
            >
              <div className="w-12 h-12 rounded-xl bg-[#FAF6EF] text-2xl flex items-center justify-center border border-[#EFE3D3] group-hover:bg-emerald-50 group-hover:border-emerald-200 transition-all duration-300 shadow-sm animate-pulse-slow">
                {b.icon}
              </div>
              <div>
                <h3 className="font-bold text-[#4B342B] text-base mb-2 group-hover:text-[#165B33] transition-colors">
                  {b.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                  {b.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
