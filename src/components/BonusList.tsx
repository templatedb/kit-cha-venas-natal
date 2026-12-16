import React from 'react';
import { Gift, Zap } from 'lucide-react';

interface Bonus {
  title: string;
  description: string;
  originalPrice: number;
  highlight: string;
  icon: string;
}

const formatEuro = (value: number) => `${value.toFixed(2).replace('.', ',')} €`;

const BONUSES_DATA: Bonus[] = [
  {
    title: '1. +200 Moldes Variados de Enfeites para o Natal',
    description: 'Coleção completa de moldes natalícios para recortar, montar e decorar árvores, coroas de Natal, mesas, embalagens e lembranças de fim de ano.',
    originalPrice: 15.90,
    highlight: 'Enfeites prontos para imprimir',
    icon: '🎄',
  },
  {
    title: '2. Jogo de Desafios e Punições',
    description: 'Dinâmica divertida pronta para imprimir e animar a troca de prendas do amigo secreto com desafios leves, gargalhadas garantidas e interação para todas as idades.',
    originalPrice: 9.50,
    highlight: 'Diversão na troca de prendas',
    icon: '🎲',
  },
  {
    title: '3. Jogo Missão Secreta',
    description: 'Cartões e missões criativas para entregar antes ou durante o convívio, tornando a revelação do amigo secreto muito mais envolvente e memorável.',
    originalPrice: 9.50,
    highlight: 'Dinâmica interativa exclusiva',
    icon: '🕵️',
  },
  {
    title: '4. +85 Artes de Plaquinhas para Decoração de Natal',
    description: 'Plaquinhas temáticas e divertidas para decorar a festa, montar um espaço para fotografias, identificar a mesa da consoada e tornar cada registo ainda mais especial.',
    originalPrice: 9.50,
    highlight: 'Prontas para fotografias e decoração',
    icon: '🪧',
  },
  {
    title: '5. +80 Artes para Papéis de Embrulho',
    description: 'Padrões exclusivos de Natal e amigo secreto para imprimires os teus próprios papéis de embrulho em casa e dares a cada chávena um acabamento cuidado.',
    originalPrice: 9.50,
    highlight: 'Embrulhos personalizados',
    icon: '🎁',
  },
  {
    title: '6. 50 Cartões de Natal',
    description: 'Modelos variados de cartões natalícios prontos para imprimir e acompanhar a tua chávena personalizada com uma dedicatória especial.',
    originalPrice: 6.90,
    highlight: 'Cartões prontos para imprimir',
    icon: '💌',
  },
  {
    title: '7. Etiquetas Personalizadas para Prendas',
    description: 'Etiquetas de "De / Para" em diversos estilos natalícios para identificar as prendas do amigo secreto, da família e das lembranças.',
    originalPrice: 5.90,
    highlight: 'Etiquetas de De/Para natalícias',
    icon: '🏷️',
  },
  {
    title: '8. 40 Perguntas Engraçadas para a Consoada',
    description: 'Lista pronta com 40 perguntas bem-humoradas para quebrar o gelo, gerar boas gargalhadas e aproximar amigos, colegas e familiares na noite de Natal.',
    originalPrice: 6.90,
    highlight: 'Quebra-gelo para a consoada',
    icon: '😂',
  },
  {
    title: '9. 100 Ideias de Prendas para Amigo Secreto',
    description: 'Guia prático com 100 sugestões criativas organizadas por perfil e faixa de preço para nunca mais ficares sem ideias na hora de escolher a prenda.',
    originalPrice: 6.90,
    highlight: 'Sugestões por perfil e estilo',
    icon: '💡',
  },
  {
    title: '10. Mensagens para Relacionamento',
    description: 'Seleção especial de mensagens carinhosas, românticas e afetuosas para colocar nas chávenas, cartões ou dedicatórias para casais, família e amigos.',
    originalPrice: 5.90,
    highlight: 'Textos prontos para emocionar',
    icon: '❤️',
  },
  {
    title: '11. Acesso Vitalício',
    description: 'O teu acesso ao pacote completo não expira: descarrega as artes e os bónus as vezes que quiseres, neste Natal e nos próximos anos, diretamente do teu e-mail.',
    originalPrice: 11.90,
    highlight: 'Sem prazo de validade',
    icon: '♾️',
  },
  {
    title: '12. Atualizações Semanais nas Artes e Moldes',
    description: 'Recebe novos ajustes, artes extra e adições semanais na biblioteca digital para manteres o teu acervo sempre renovado e com novidades.',
    originalPrice: 10.80,
    highlight: 'Acervo sempre atualizado',
    icon: '🔄',
  },
  {
    title: '13. Novos Bónus e Melhorias Futuras sem Custo Adicional',
    description: 'Todas as melhorias e novos materiais adicionados futuramente ao Pacote Completo serão disponibilizados automaticamente para ti sem pagares mais nada.',
    originalPrice: 10.80,
    highlight: 'Melhorias futuras incluídas',
    icon: '✨',
  }
];

export default function BonusList() {
  const totalBonusesValue = BONUSES_DATA.reduce((acc, curr) => acc + curr.originalPrice, 0);

  return (
    <section id="bonus" className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#EFE3D3]/40 to-[#FAF6EF] text-slate-800 relative overflow-hidden">
      
      {/* Visual lighting ornaments */}
      <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-[#FAF6EF]/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-[#8FA58A]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header content with total estimated saved money */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold bg-[#FAF6EF] text-[#165B33] uppercase tracking-widest border border-[#EFE3D3]">
            <Gift className="w-3.5 h-3.5 text-[#165B33] animate-bounce" /> 13 Bónus Exclusivos do Pacote Completo
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-3 text-[#4B342B] font-display">
            Levas Mais <span className="text-[#D62828] font-extrabold">{formatEuro(totalBonusesValue)} em Bónus</span> Totalmente Gratuitos!
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-4 leading-relaxed font-sans">
            Para tornar o teu Natal e amigo secreto ainda mais completos, divertidos e organizados, incluímos <strong>13 bónus digitais exclusivos</strong> no Pacote Completo sem qualquer custo adicional.
          </p>
        </div>

        {/* Bonuses Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {BONUSES_DATA.map((bonus, idx) => (
            <div 
              key={idx}
              className={`bg-white/95 backdrop-blur-md rounded-2xl p-6 border border-[#EFE3D3]/50 hover:border-[#165B33]/30 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row items-start gap-5 text-left group ${
                idx === BONUSES_DATA.length - 1 && BONUSES_DATA.length % 2 !== 0
                  ? 'md:col-span-2 md:max-w-2xl md:mx-auto w-full'
                  : ''
              }`}
            >
              {/* Emoticon Circle wrapper */}
              <div className="w-14 h-14 rounded-2xl bg-[#FAF6EF] border border-[#EFE3D3] text-3xl flex items-center justify-center shrink-0 group-hover:scale-105 group-hover:bg-emerald-50 transition-all">
                {bonus.icon}
              </div>

              {/* Text content details */}
              <div className="flex-grow">
                {/* Header title & Value indication */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                  <h3 className="font-extrabold text-[#4B342B] text-base leading-snug group-hover:text-[#165B33] transition-colors">
                    {bonus.title}
                  </h3>
                  <div className="font-mono text-xs font-semibold whitespace-nowrap">
                    <span className="text-slate-400 line-through mr-1.5 font-sans">{formatEuro(bonus.originalPrice)}</span>
                    <span className="text-[#165B33] font-bold">GRATUITO</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans mb-4">
                  {bonus.description}
                </p>

                {/* Micro badge of highlight */}
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] bg-[#8FA58A]/10 text-[#4B342B] border border-[#8FA58A]/20 font-semibold font-sans">
                  <Zap className="w-3 h-3 text-[#165B33] animate-pulse" /> {bonus.highlight}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Floating Call to Action and total valuation reminder */}
        <div className="mt-16 bg-white border border-[#EFE3D3] rounded-3xl p-6 sm:p-10 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="text-left max-w-md">
            <h4 className="font-extrabold text-[#4B342B] text-lg sm:text-xl mb-2 flex items-center gap-2">
              🛒 Pacote Completo com 13 Bónus
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              Ao escolheres o Pacote Completo hoje, recebes todos estes 13 materiais digitais extra para imprimir, personalizar e animar o teu amigo secreto e Natal sem pagares nem mais um cêntimo por eles.
            </p>
          </div>
          
          <div className="flex flex-col gap-2 shrink-0 w-full md:w-auto text-center font-sans">
            <div className="text-xs text-slate-500">Valor total: <strong className="line-through text-[#165B33] font-mono text-sm leading-none">{formatEuro(totalBonusesValue)}</strong></div>
            <a 
              href="#oferta" 
              className="px-8 py-4 bg-[#1E7142] hover:bg-[#114627] text-white font-extrabold text-sm rounded-xl text-center uppercase tracking-wider hover:shadow-lg active:scale-[0.98] transition-all whitespace-nowrap border-b-2 border-[#0B301A]"
            >
              Garantir Todos os Bónus Agora
            </a>
            <span className="text-[10px] text-[#8FA58A] font-semibold font-sans">✨ Acesso imediato por e-mail • 100% Digital</span>
          </div>
        </div>

      </div>
    </section>
  );
}
