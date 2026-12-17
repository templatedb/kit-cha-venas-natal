import React, { useState, useEffect } from 'react';
import { Sparkles, ShoppingCart, Check, ShieldAlert, Award, FileSpreadsheet, Lock, Users, ArrowRight } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import WhyChoose from './components/WhyChoose';
import BonusList from './components/BonusList';
import Testimonials from './components/Testimonials';
import Guarantee from './components/Guarantee';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import BuyerNotifications from './components/BuyerNotifications';

export default function App() {

  useEffect(() => {
    // Read Meta Pixel ID from environment variables
    const envPixelId = (import.meta as any).env.VITE_META_PIXEL_ID;
    const pixels = ["998791816010906", "1296701559075533"];
    
    // Add custom env pixel ID if set and not already present
    if (envPixelId && !pixels.includes(envPixelId)) {
      pixels.push(envPixelId);
    }

    if (pixels.length > 0) {
      // Standard Facebook standard script loader
      (function(f: any, b: any, e: any, v: any, n?: any, t?: any, s?: any) {
        if (f.fbq) return;
        n = f.fbq = function() {
          n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
        };
        if (!f._fbq) f._fbq = n;
        n.push = n;
        n.loaded = !0;
        n.version = '2.0';
        n.queue = [];
        t = b.createElement(e);
        t.async = !0;
        t.src = v;
        s = b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t, s);
      })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

      // Initialize all Pixel IDs
      pixels.forEach(id => {
        (window as any).fbq('init', id);
      });
      (window as any).fbq('track', 'PageView');
    }
  }, []);

  const trackInitiateCheckout = (planName: string, value: number) => {
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'InitiateCheckout', {
        content_name: planName,
        value: value,
        currency: 'BRL'
      });
    }
  };

  const scrollToOffers = () => {
    const section = document.getElementById('oferta');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleBuyPlano = (planName: string, value: number, url: string) => {
    trackInitiateCheckout(planName, value);
    window.location.href = url;
  };

  const completoBonuses = [
    '+200 moldes variados de enfeites para o Natal',
    'Jogo de Desafios e Punições',
    'Jogo Missão Secreta',
    '+85 artes de plaquinhas para decoração de Natal',
    '+80 artes para papéis de embrulho',
    '50 cartões de Natal',
    'Etiquetas personalizadas para prendas',
    '40 perguntas engraçadas para a consoada',
    '100 ideias de prendas para amigo secreto',
    'Mensagens para relacionamento',
    'Acesso vitalício',
    'Atualizações semanais nas artes e moldes',
    'Novos bónus e melhorias futuras sem custo adicional'
  ];

  return (
    <div className="bg-white text-slate-900 min-h-screen relative selection:bg-emerald-100 selection:text-slate-950">
      
      {/* Sticky Navigation Header */}
      <Header onOpenCheckout={scrollToOffers} />

      {/* Hero Section */}
      <Hero onOpenCheckout={scrollToOffers} />

      {/* Why Choose & Cost/Time Saving Calculator Section */}
      <WhyChoose />

      {/* Free Exclusive Bonuses List & Individual Values Anchor */}
      <BonusList />

      {/* SECTION 5: OFERTA IRRESISTÍVEL (Pricing Table & Anchors) */}
      <section id="oferta" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#165B33] text-white relative">
        <div className="absolute top-0 inset-x-0 h-px bg-white/10" />
        
        <div className="max-w-7xl mx-auto">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#FAF6EF] bg-[#0F4023] border border-white/20 px-3 py-1 rounded-full inline-flex items-center gap-1 font-mono">
              ✨ Oferta Especial de Natal
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 font-display">
              Escolhe o Teu <span className="text-[#FAF6EF] font-bold">Pacote Digital</span>
            </h2>
            <p className="text-sm sm:text-base text-[#FAF6EF]/90 mt-3 font-sans">
              Acesso digital completo e imediato por e-mail às artes prontas para chávenas de Natal e amigo secreto. Produto digital — chávena física não incluída.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch font-sans">
            
            {/* PACOTE BÁSICO */}
            <div className="bg-[#FAF6EF] text-[#4B342B] rounded-3xl border-2 border-[#EFE3D3] shadow-xl p-6 sm:p-10 flex flex-col justify-between relative">
              <div className="space-y-6">
                <div>
                  <span className="text-[10px] bg-emerald-50 text-[#165B33] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider font-mono border border-emerald-200">
                    Essencial para começar
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-[#4B342B] mt-3 font-display">
                    Pacote Básico
                  </h3>
                  <p className="text-xs text-slate-600 font-semibold mt-1 font-sans">
                    Artes prontas para descarregar, personalizar com nome ou fotografia e imprimir.
                  </p>
                </div>

                {/* Price Display */}
                <div className="py-4 border-y border-[#EFE3D3] space-y-1">
                  <div className="text-xs font-semibold text-slate-500 font-sans">
                    De <span className="line-through">24,90 €</span> por apenas
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl sm:text-5xl font-black text-[#165B33] font-display">7,99 €</span>
                    <span className="text-xs text-slate-500 font-medium font-sans">/ pagamento único</span>
                  </div>
                </div>

                {/* Checklist Features */}
                <ul className="space-y-3.5 text-xs sm:text-sm text-[#2F2F2F]">
                  {[
                    '+400 artes para chávenas (+150 com mockups e +250 sem mockups)',
                    '50 frases prontas',
                    'Suporte 24 horas',
                    'Acesso vitalício',
                    'Prontas para imprimir',
                    'Acesso imediato por e-mail'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 font-sans">
                      <span className="p-1 bg-emerald-50 text-[#165B33] border border-emerald-200 rounded-full shrink-0 flex items-center justify-center">
                        <Check className="w-3 h-3 text-[#165B33]" strokeWidth={3.5} />
                      </span>
                      <div className="font-medium">{item}</div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Button CTA */}
              <div className="mt-8 pt-6 border-t border-[#EFE3D3] space-y-3">
                <a
                  href="https://pay.cakto.com.br/4firdnd_1475965"
                  onClick={(e) => {
                    e.preventDefault();
                    handleBuyPlano('Pacote Básico', 7.99, 'https://pay.cakto.com.br/4firdnd_1475965');
                  }}
                  className="w-full py-4.5 bg-[#1E7142] hover:bg-[#114627] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wide rounded-xl shadow-lg transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer border-b-2 border-[#0B301A] font-sans"
                >
                  <ShoppingCart className="w-4 h-4 text-white" /> QUERO O PACOTE BÁSICO
                </a>
                <p className="text-[10px] text-slate-500 text-center font-sans">
                  Acesso imediato por e-mail • Pagamento seguro online
                </p>
              </div>
            </div>

            {/* PACOTE COMPLETO */}
            <div className="bg-[#4B342B] text-[#FAF6EF] rounded-3xl border-2 border-[#86EFAC]/60 shadow-2xl p-6 sm:p-10 flex flex-col justify-between relative transform lg:scale-[1.02] transition-all duration-300">
              
              {/* Eye-catching Popular ribbon banner */}
              <div className="absolute -top-4 right-6 bg-[#0F4023] border border-white/25 text-white text-[10px] font-black px-4.5 py-1.5 rounded-full uppercase tracking-wider shadow-md inline-flex items-center gap-1 font-mono">
                <Sparkles className="w-3.5 h-3.5 text-white animate-pulse" /> MAIS VENDIDO
              </div>

              <div className="space-y-6">
                <div>
                  <span className="text-[10px] bg-[#165B33] text-[#FAF6EF] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider font-mono font-sans border border-[#FAF6EF]/15">
                    Melhor relação qualidade-preço
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-white mt-3 font-display">
                    Pacote Completo
                  </h3>
                  <p className="text-xs text-[#86EFAC] font-bold mt-1 font-sans">
                    Tudo do Pacote Básico + os 13 bónus exclusivos de Natal e Amigo Secreto.
                  </p>
                </div>

                {/* Price Display */}
                <div className="py-4 border-y border-white/10 space-y-1">
                  <div className="text-xs font-semibold text-[#FAF6EF]/75 font-sans">
                    De <span className="line-through">59,90 €</span> por apenas
                  </div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-4xl sm:text-5xl font-black text-white font-display">17,99 €</span>
                    <span className="text-xs text-[#FAF6EF]/70 font-medium font-sans">/ pagamento único com taxa de serviço e IVA já incluídos no total</span>
                  </div>
                </div>

                {/* Checklist Features */}
                <ul className="space-y-3 text-xs sm:text-sm text-[#FAF6EF]/90">
                  <li className="flex items-start gap-2.5 font-sans">
                    <span className="p-1 bg-[#165B33]/40 text-white border border-[#86EFAC]/30 rounded-full shrink-0 flex items-center justify-center">
                      <Check className="w-3 h-3 text-[#86EFAC]" strokeWidth={3.5} />
                    </span>
                    <div><strong>Tudo do Pacote Básico</strong> (+400 artes para chávenas, 50 frases prontas, suporte 24 horas, acesso vitalício, prontas para imprimir e acesso imediato por e-mail)</div>
                  </li>
                  {completoBonuses.map((bonus, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 font-sans">
                      <span className="p-1 bg-[#165B33]/40 text-white border border-[#86EFAC]/30 rounded-full shrink-0 flex items-center justify-center">
                        <Check className="w-3 h-3 text-[#86EFAC]" strokeWidth={3.5} />
                      </span>
                      <div><strong>Bónus {idx + 1}:</strong> {bonus}</div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Button CTA */}
              <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
                <a
                  href="https://pay.cakto.com.br/u42s4xf_1475972"
                  onClick={(e) => {
                    e.preventDefault();
                    handleBuyPlano('Pacote Completo', 17.99, 'https://pay.cakto.com.br/u42s4xf_1475972');
                  }}
                  className="w-full py-4.5 bg-white hover:bg-[#FAF6EF] text-[#165B33] font-extrabold text-xs sm:text-sm uppercase tracking-wide rounded-xl shadow-lg transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer border-b-2 border-[#EFE3D3] font-sans"
                >
                  <ShoppingCart className="w-4 h-4 text-[#165B33]" /> QUERO O PACOTE COMPLETO
                </a>
                <p className="text-[10px] text-[#FAF6EF]/60 text-center font-sans">
                  Acesso imediato por e-mail • Pagamento seguro online com taxa de serviço e IVA já incluídos no total
                </p>
              </div>
            </div>

          </div>

          {/* Secure purchase footer badges */}
          <div className="mt-12 text-center flex items-center justify-center gap-2 text-xs text-[#FAF6EF] font-medium py-3 bg-white/10 border border-white/10 rounded-2xl max-w-lg mx-auto">
            <Lock className="w-4 h-4 text-[#86EFAC]" /> Transação Protegida por Encriptação SSL
          </div>

        </div>
      </section>

      {/* Real Testimonial stories & transformative quotes */}
      <Testimonials />

      {/* Refund Guarantee Badge Card section */}
      <Guarantee onOpenCheckout={scrollToOffers} />

      {/* Accordion List FAQ for immediate purchase answers */}
      <FAQ />

      {/* Copyright footer and contact information links */}
      <Footer />

      {/* Real-time buyer notifications */}
      <BuyerNotifications />

    </div>
  );
}
