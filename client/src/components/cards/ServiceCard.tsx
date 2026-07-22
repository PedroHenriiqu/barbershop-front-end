// BarberPro — ServiceCard Component
// Design: Precision Dark — service listing card

import { motion } from 'framer-motion';
import { Clock, ChevronRight } from 'lucide-react';
import type { Service } from '@/types';

interface ServiceCardProps {
  service: Service;
  onSelect?: (service: Service) => void;
  selected?: boolean;
  delay?: number;
}

export default function ServiceCard({ service, onSelect, selected, delay = 0 }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay, ease: [0.23, 1, 0.32, 1] }}
      onClick={() => onSelect?.(service)}
      className={`bg-[#ffffff]/15 border rounded-xl p-5 transition-all duration-200 ${
        onSelect ? 'cursor-pointer' : ''
      } ${
        selected
          ? 'border-amber-500 ring-1 ring-amber-500/30'
          : 'border-white/5 hover:border-white/10 hover:bg-[#000]'
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-white text-sm" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              {service.name}
            </h3>
            <span className="text-xs bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded-full">
              {service.category}
            </span>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">{service.description}</p>
          <div className="flex items-center gap-1 mt-2">
            <Clock className="w-3 h-3 text-gray-600" />
            <span className="text-xs text-gray-600">{service.duration} min</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-2 flex-shrink-0">
          <span className="text-lg font-bold text-amber-400" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            R$ {service.price}
          </span>
          {onSelect && (
            <ChevronRight className={`w-4 h-4 transition-colors ${selected ? 'text-amber-400' : 'text-gray-600'}`} />
          )}
        </div>
      </div>
    </motion.div>
  );
}
