import React, { useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, Volume2, VolumeX, Play, Pause } from 'lucide-react';

interface HeroProps {
  onOpenCheckout: () => void;
}

const VSL_VIDEO_SRC = '/assets/aistudio/80789675d2cac6bd9b4094b610cf9cad2fd7a882435ed2bd9277d210c8d12075_80789675.mp4';

export default function Hero({ onOpenCheckout }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);

  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleToggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    const nextMuted = !isMuted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);

    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const handleVideoClick = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isMuted) {
      video.muted = false;
      setIsMuted(false);
      if (video.paused) {
        video.play().catch(() => {});
        setIsPlaying(true);
      }
      return;
    }

    handleTogglePlay();
  };

  return (
    <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 text-slate-800 overflow-hidden text-left min-h-[90vh] flex flex-col justify-center bg-[#FAF6EF]">
      
      {/* Background Ornaments */}
      <div className="absolute top-[10%] right-[-100px] w-96 h-96 bg-[#EFE3D3]/40 rounded-full blur-[100px] opacity-65 pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-100px] w-96 h-96 bg-emerald-50/50 rounded-full blur-[100px] opacity-50 pointer-events-none" />

      {/* Floating Sparkles decorative effects */}
      <div className="absolute top-1/4 left-10 text-[#165B33] opacity-40 text-2xl animate-pulse">✨</div>
      <div className="absolute bottom-1/4 right-12 text-[#165B33] opacity-40 text-xl animate-bounce">🎁</div>

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Urgent Attention Alert top banner */}
        <div className="inline-flex items-center gap-2 bg-white/70 backdrop-blur-md border border-[#EFE3D3] px-4 py-2 rounded-full text-xs font-bold text-[#4B342B] mb-8 font-sans shadow-sm">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#165B33] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#165B33]"></span>
          </span>
          <span className="text-[#165B33] font-extrabold">CONDIÇÃO ESPECIAL VÁLIDA APENAS HOJE</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headlines, Bullet points, Urgent pricing action (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Visual Badge labels */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-emerald-50 text-[#165B33] border border-emerald-200 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest font-mono shadow-sm">
                ⚡ ACESSO IMEDIATO POR E-MAIL
              </span>
              <span className="bg-white/80 text-[#4B342B] border border-[#EFE3D3] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest font-mono shadow-sm">
                100% DIGITAL
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1] text-[#4B342B]">
              <span className="text-[#D62828]">+400 Artes Prontas</span> para Chávena de Natal e <span className="text-[#D62828]">Amigo Secreto</span>: Descarregar, Personalizar com Nome ou Fotografia e Imprimir
            </h1>

            {/* Subheadline */}
            <p className="text-sm sm:text-base md:text-lg text-slate-600 font-sans leading-relaxed">
              Kit 100% digital com acesso imediato por e-mail para descarregar, editar e imprimir com toda a praticidade.{' '}
              <strong className="text-[#4B342B] font-bold">Produto digital — chávena física não incluída.</strong>
            </p>

            {/* Core instant value checklist details */}
            <div className="space-y-3 font-sans text-xs sm:text-sm text-[#2F2F2F] py-1">
              {[
                '+400 artes para chávenas (+150 com mockups e +250 sem mockups)',
                '50 frases prontas para Natal e amigo secreto',
                'Artes prontas para imprimir em alta definição',
                'Suporte 24 horas e acesso vitalício',
                'Pacote Completo com 13 bónus exclusivos'
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#165B33] shrink-0" strokeWidth={2.5} />
                  <span className="font-medium text-slate-700">{item}</span>
                </div>
              ))}
            </div>

            {/* Action CTA & Purchase Anchors */}
            <div className="flex flex-col sm:flex-row items-center gap-6 pt-2">
              <button
                onClick={onOpenCheckout}
                className="w-full sm:w-auto px-8 py-5 bg-[#1E7142] hover:bg-[#114627] hover:scale-[1.02] active:scale-[0.98] transition-all text-white font-extrabold text-sm sm:text-base rounded-2xl shadow-xl shadow-emerald-900/20 uppercase tracking-wide flex items-center justify-center gap-2.5 group cursor-pointer border-b-4 border-[#0B301A] font-sans"
              >
                Aceder à Oferta <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform text-emerald-100" />
              </button>

              <div className="text-left font-sans text-xs sm:text-sm flex flex-col justify-center">
                <div className="flex gap-2 items-baseline">
                  <strong className="text-slate-800 font-black text-xl">Pacotes a partir de <span className="text-[#165B33]">7,90 €</span></strong>
                </div>
                <span className="text-[#165B33] font-bold bg-emerald-50 border border-emerald-200 px-2 py-0.5 mt-1 rounded-md text-[10px] inline-block uppercase tracking-wider text-center">
                  Entrega imediata por e-mail • Pagamento seguro online
                </span>
              </div>
            </div>

            {/* Low-ticket check indicators */}
            <p className="text-[10px] sm:text-xs text-slate-500 font-semibold flex flex-wrap items-center gap-1.5 pt-1 uppercase tracking-wider">
              🛡️ Compra segura • 💠 Entrega imediata por e-mail • ♾️ Acesso vitalício
            </p>

          </div>

          {/* Right Column: Vertical 9:16 VSL Video Player (5 cols) */}
          <div className="lg:col-span-5 relative w-full flex flex-col items-center justify-center gap-4 z-15">
            
            {/* Ambient Background Glow */}
            <div className="absolute w-[120%] h-[120%] bg-gradient-to-tr from-[#165B33]/15 via-[#1E7142]/5 to-[#8FA58A]/15 rounded-full blur-[80px] opacity-70 pointer-events-none -z-10" />

            {/* 9:16 Vertical Video Frame */}
            <div className="relative w-full max-w-[295px] aspect-[9/16] p-[3px] rounded-[34px] bg-gradient-to-tr from-[#165B33] via-[#1E7142] to-[#8FA58A] shadow-2xl shadow-emerald-950/15 group">
              
              <div className="relative w-full h-full bg-black rounded-[31px] overflow-hidden">
                <video
                  ref={videoRef}
                  src={VSL_VIDEO_SRC}
                  autoPlay
                  muted={isMuted}
                  loop
                  playsInline
                  preload="metadata"
                  onClick={handleVideoClick}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  className="w-full h-full object-cover cursor-pointer"
                />
              </div>

            </div>

            {/* External Controls Bar (never covers video content) */}
            <div className="flex items-center justify-center gap-2.5 w-full max-w-[295px]">
              <button
                type="button"
                onClick={handleToggleMute}
                className="flex-1 py-2.5 px-3.5 bg-[#1E7142] hover:bg-[#114627] text-white font-bold text-xs rounded-xl shadow-md border-b-2 border-[#0B301A] flex items-center justify-center gap-1.5 cursor-pointer transition-all active:scale-95"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="w-4 h-4" /> Ativar Som
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4" /> Som Ativo
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleTogglePlay}
                className="py-2.5 px-4 bg-white hover:bg-[#FAF6EF] text-[#4B342B] border border-[#EFE3D3] font-bold text-xs rounded-xl shadow-sm flex items-center justify-center gap-1.5 cursor-pointer transition-all active:scale-95"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-4 h-4 text-[#165B33]" /> Pausar
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 text-[#165B33]" /> Reproduzir
                  </>
                )}
              </button>
            </div>

            {/* Explanation badge below video */}
            <div className="text-center font-sans space-y-1 max-w-[295px]">
              <span className="text-[10px] bg-emerald-50 text-[#165B33] font-extrabold uppercase px-2.5 py-0.5 rounded border border-emerald-200 tracking-wider inline-block">
                🎁 É ASSIM POR DENTRO DO KIT DIGITAL!
              </span>
              <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                +400 artes prontas (+150 com mockups e +250 sem mockups) para descarregar, personalizar com nome ou fotografia e imprimir.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
