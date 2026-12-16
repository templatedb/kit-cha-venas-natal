import React from 'react';
import { Star, Quote, Sparkles } from 'lucide-react';

interface Testimonial {
  name: string;
  initials: string;
  message: string;
  hasVerifiedTag: boolean;
  starsCount: number;
}

const TESTIMONIALS_DATA: Testimonial[] = [
  {
    name: 'Renata S.',
    initials: 'RS',
    message: '“Adorei mesmo! As artes para chávena estão lindas e ainda inclui as lembranças! Já estou a pensar em várias ideias para propor às minhas clientes.”',
    hasVerifiedTag: true,
    starsCount: 5
  },
  {
    name: 'Daniela M.',
    initials: 'DM',
    message: '“Chegou tudo direitinho! Estava mesmo a precisar de ideias diferentes porque já estava a ficar sem criatividade para o Natal. Gostei muito da variedade.”',
    hasVerifiedTag: true,
    starsCount: 5
  },
  {
    name: 'Aline Ferreira',
    initials: 'AF',
    message: '“Uma coisa de que gostei muito foi ter as lembranças juntamente com as artes das chávenas. Assim consigo oferecer mais opções e não fico limitada a um único artigo. Adorei!”',
    hasVerifiedTag: true,
    starsCount: 5
  },
  {
    name: 'Bruna Oliveira',
    initials: 'BO',
    message: '“Já descarreguei algumas artes e estou apaixonada! Tem opções muito giras. O melhor é que não preciso de ficar horas a criar tudo do zero.”',
    hasVerifiedTag: true,
    starsCount: 5
  },
  {
    name: 'Michele R.',
    initials: 'MR',
    message: '“Estava à procura exatamente de algo assim! Quero preparar algumas lembranças para vender juntamente com as chávenas personalizadas e este material deu-me várias ideias.”',
    hasVerifiedTag: true,
    starsCount: 5
  },
  {
    name: 'Carla Santos',
    initials: 'CS',
    message: '“Gostei bastante! Tem imenso material para aproveitar, tanto para quem já trabalha com sublimação como para quem quer preparar pequenas prendas personalizadas de Natal. Valeu mesmo a pena!”',
    hasVerifiedTag: true,
    starsCount: 5
  }
];

export default function Testimonials() {
  return (
    <section id="depoimentos" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#EFE3D3]/30 text-slate-900 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-[#165B33] bg-[#FAF6EF] px-3 py-1 rounded-full border border-[#EFE3D3] inline-flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-[#165B33]" /> Testemunhos Reais
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#4B342B] tracking-tight mt-3">
            O Que Quem Já Descarregou Está a <span className="text-[#D62828] font-bold">Dizer sobre o Kit</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-4 leading-relaxed font-sans">
            Vê a opinião de quem já adquiriu o kit digital para criar chávenas personalizadas e lembranças neste Natal.
          </p>
        </div>

        {/* Testimonials List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TESTIMONIALS_DATA.map((t, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-[#EFE3D3]/40 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between text-left group relative"
            >
              <div className="absolute top-6 right-8 text-emerald-50 group-hover:text-[#165B33]/10 transition-colors">
                <Quote className="w-12 h-12 rotate-180 shrink-0" />
              </div>

              <div>
                {/* Rating component Stars */}
                <div className="flex gap-1 mb-4">
                  {[...Array(t.starsCount)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#1E7142] text-[#1E7142]" />
                  ))}
                </div>

                {/* Message textual explanation */}
                <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-sans italic relative z-10 mb-6 font-medium">
                  {t.message}
                </p>
              </div>

              {/* Author profile block */}
              <div className="border-t border-[#EFE3D3]/40 pt-5 flex items-center gap-4 mt-auto font-sans">
                {/* Visual Avatar with initials */}
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#165B33] to-[#0F4023] text-white flex items-center justify-center font-bold text-sm tracking-wide shrink-0">
                  {t.initials}
                </div>

                <div className="text-left font-sans">
                  <h4 className="font-extrabold text-[#4B342B] text-xs sm:text-sm flex flex-wrap items-center gap-1.5">
                    {t.name}
                    {t.hasVerifiedTag && (
                      <span className="inline-flex items-center text-[10px] bg-[#8FA58A]/10 text-[#4B342B] border border-[#8FA58A]/20 px-1.5 py-0.5 rounded-full font-bold font-sans" title="Compra verificada">
                        ✔ Verificado
                      </span>
                    )}
                  </h4>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
