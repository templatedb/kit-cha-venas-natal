import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingBag, Check } from 'lucide-react';

interface PurchaseNotification {
  name: string;
  item: string;
  timeAgo: string;
}

const NOTIFICATIONS_POOL: PurchaseNotification[] = [
  {
    name: 'Renata S.',
    item: 'Pacote Completo + 13 Bónus',
    timeAgo: 'há 2 minutos'
  },
  {
    name: 'Daniela M.',
    item: 'Pacote Completo + 13 Bónus',
    timeAgo: 'há 45 segundos'
  },
  {
    name: 'Aline Ferreira',
    item: 'Pacote Completo + 13 Bónus',
    timeAgo: 'há 3 minutos'
  },
  {
    name: 'Bruna Oliveira',
    item: 'Pacote Básico',
    timeAgo: 'há 1 minuto'
  },
  {
    name: 'Michele R.',
    item: 'Pacote Completo + 13 Bónus',
    timeAgo: 'há 4 minutos'
  },
  {
    name: 'Carla Santos',
    item: 'Pacote Completo + 13 Bónus',
    timeAgo: 'há 35 segundos'
  }
];

export default function BuyerNotifications() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Initial delay before showing the very first notification
    const initialTimer = setTimeout(() => {
      setIsVisible(true);
    }, 4000);

    // Loop timer to show and hide periodically
    const loopInterval = setInterval(() => {
      setIsVisible(false);

      // Wait for exit animation to complete before changing data and opening again
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % NOTIFICATIONS_POOL.length);
        setIsVisible(true);
      }, 800);

    }, 14000); // Cycles every 14 seconds

    return () => {
      clearTimeout(initialTimer);
      clearInterval(loopInterval);
    };
  }, []);

  const current = NOTIFICATIONS_POOL[currentIndex];

  return (
    <div className="fixed bottom-4 left-4 z-50 max-w-[340px] w-[calc(100vw-32px)] sm:w-auto font-sans pointer-events-none">
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 260, damping: 25 }}
            className="pointer-events-auto bg-white/95 backdrop-blur-md border border-[#EFE3D3] rounded-2xl p-4 shadow-xl shadow-emerald-950/10 flex items-center gap-3.5"
          >
            {/* Round icon indicator */}
            <div className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-200 shrink-0 flex items-center justify-center text-[#165B33]">
              <ShoppingBag className="w-5 h-5" strokeWidth={2} />
            </div>

            {/* Information Texts */}
            <div className="flex-1 min-w-0 text-left">
              <div className="flex items-center gap-1.5 justify-between">
                <span className="text-[11px] font-extrabold text-[#4B342B] truncate">
                  {current.name}
                </span>
                <span className="text-[9px] text-slate-400 font-mono shrink-0 whitespace-nowrap">
                  {current.timeAgo}
                </span>
              </div>

              <p className="text-[11px] text-[#165B33] font-bold mt-1 flex items-center gap-1">
                <span className="inline-flex items-center justify-center w-3 h-3 bg-[#8FA58A]/10 text-[#8FA58A] border border-[#8FA58A]/30 rounded-full shrink-0">
                  <Check className="w-2 h-2" strokeWidth={3.5} />
                </span>
                <span>Adquiriu o {current.item}</span>
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
