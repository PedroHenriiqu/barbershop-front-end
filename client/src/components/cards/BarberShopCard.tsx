// BarberPro — BarberShopCard Component
// Design: Precision Dark — barbershop listing card with hover effects

import { motion } from 'framer-motion';
import { Star, MapPin, Calendar } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import type { BarberShop } from '@/types';

interface BarberShopCardProps {
  shop: BarberShop;
  delay?: number;
}

export default function BarberShopCard({ shop, delay = 0 }: BarberShopCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.23, 1, 0.32, 1] }}
      className="bg-[#000] border border-white/5 rounded-2xl overflow-hidden group card-hover"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={shop.image}
          alt={shop.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#000] via-transparent to-transparent" />

        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {shop.isNew && (
            <span className="text-xs font-semibold bg-amber-500 text-black px-2.5 py-1 rounded-full">
              Novo
            </span>
          )}
          {shop.isFeatured && (
            <span className="text-xs font-semibold bg-white/10 backdrop-blur-sm text-white px-2.5 py-1 rounded-full border border-white/20">
              Destaque
            </span>
          )}
        </div>

        {/* Rating badge */}
        <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/50 backdrop-blur-sm px-2.5 py-1 rounded-full border border-white/10 hidden_component">
          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
          <span className="text-xs font-semibold text-white">{shop.rating.toFixed(1)}</span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3 className="font-bold text-white text-base mb-1" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          {shop.name}
        </h3>
        <p className="text-xs text-white leading-relaxed mb-3 line-clamp-2">{shop.description}</p>

        <div className="flex items-center gap-1.5 mb-4">
          <MapPin className="w-3.5 h-3.5 text-gray-600 flex-shrink-0" />
          <span className="text-xs text-gray-500 truncate">{shop.address}</span>
        </div>

        <div className="flex items-center justify-between ">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 hidden_component" />
            <span className="text-sm font-semibold text-white hidden_component">{shop.rating.toFixed(1)}</span>
            <span className="text-xs text-gray-600 hidden_component">({shop.reviewCount})</span>
          </div>
          <Link href={`/barbearias/${shop.id}`}>
            <Button
              size="sm"
              className="bg-amber-500 hover:bg-amber-400 text-gray-900 font-semibold gap-1.5 text-xs"
            >
              <Calendar className="w-3.5 h-3.5" />
              Agendar
            </Button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
