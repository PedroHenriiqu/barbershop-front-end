// BarberPro — BarberCard Component
// Design: Precision Dark — barber profile card

import { motion } from 'framer-motion';
import { Star, Clock } from 'lucide-react';
import type { Barber } from '@/types';

interface BarberCardProps {
  barber: Barber;
  onSelect?: (barber: Barber) => void;
  selected?: boolean;
  delay?: number;
}

export default function BarberCard({ barber, onSelect, selected, delay = 0 }: BarberCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.23, 1, 0.32, 1] }}
      onClick={() => onSelect?.(barber)}
      className={`bg-[#ffffff]/15 border rounded-xl p-5 transition-all duration-200 ${
        onSelect ? 'cursor-pointer card-hover' : ''
      } ${
        selected
          ? 'border-amber-500 ring-1 ring-amber-500/30'
          : 'border-white/5 hover:border-white/10'
      }`}
    >
      <div className="flex items-start gap-4">
        <div className="relative flex-shrink-0">
          <img
            src={barber.image}
            alt={barber.name}
            className="w-14 h-14 rounded-full object-cover border-2 border-white/10"
          />
          {barber.available && (
            <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-[#1F2937]" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-white text-sm" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            {barber.name}
          </h3>
          <p className="text-xs text-amber-400 mt-0.5">{barber.specialty}</p>
          <div className="flex items-center gap-3 mt-2">
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
              <span className="text-xs text-gray-300">{barber.rating}</span>
              <span className="text-xs text-gray-600">({barber.reviewCount})</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-gray-500" />
              <span className="text-xs text-gray-500">{barber.experience}</span>
            </div>
          </div>
        </div>
      </div>
      {selected && (
        <div className="mt-3 pt-3 border-t border-amber-500/20">
          <p className="text-xs text-amber-400 font-medium">✓ Selecionado</p>
        </div>
      )}
    </motion.div>
  );
}
