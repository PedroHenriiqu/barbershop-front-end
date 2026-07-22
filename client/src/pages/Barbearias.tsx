// BarberPro — Barbershops Listing Page
// Design: Precision Dark — search, filters, grid of cards

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, Sparkles, TrendingUp, Star } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BarberShopCard from '@/components/cards/BarberShopCard';
import { mockBarberShops } from '@/data/mockData';

type FilterType = 'all' | 'new' | 'popular' | 'top-rated';

const filters: { id: FilterType; label: string; icon: React.ElementType }[] = [
  { id: 'all', label: 'Todas', icon: SlidersHorizontal },
  { id: 'new', label: 'Novo', icon: Sparkles },
  { id: 'popular', label: 'Mais Acessadas', icon: TrendingUp },
  { id: 'top-rated', label: 'Melhor Avaliadas', icon: Star },
];

export default function Barbearias() {
  const [search, setSearch] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const filtered = useMemo(() => {
    let list = [...mockBarberShops];

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.description.toLowerCase().includes(q) ||
          s.address.toLowerCase().includes(q)
      );
    }

    if (activeFilter === 'new') list = list.filter((s) => s.isNew);
    if (activeFilter === 'popular') list = [...list].sort((a, b) => b.totalAppointments - a.totalAppointments);
    if (activeFilter === 'top-rated') list = [...list].sort((a, b) => b.rating - a.rating);

    return list;
  }, [search, activeFilter]);

  return (
    <div className="min-h-screen bg-[#111827]">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="mb-8"
          >
            <h1 className="text-3xl font-bold text-white mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Barbearias Parceiras
            </h1>
            <p className="text-white">
              Encontre a barbearia perfeita e agende seu horário em segundos.
            </p>
          </motion.div>

          {/* Search + Filters */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex flex-col sm:flex-row gap-4 mb-8"
          >
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white" />
              <Input
                placeholder="Buscar barbearia, bairro..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 bg-[#1F2937] border-white text-white placeholder:text-white focus:border-amber-500/50"
              />
            </div>

            {/* Filter buttons */}
            <div className="flex gap-2 flex-wrap">
              {filters.map((f) => (
                <Button
                  key={f.id}
                  size="sm"
                  onClick={() => setActiveFilter(f.id)}
                  className={`gap-1.5 transition-all ${
                    activeFilter === f.id
                      ? 'bg-amber-500 text-gray-900 font-semibold hover:bg-white'
                      : 'bg-[#1F2937] text-gray-400 border border-white hover:text-white hover:bg-[#ffffff]'
                  }`}
                  variant={activeFilter === f.id ? 'default' : 'outline'}
                >
                  <f.icon className="w-3.5 h-3.5" />
                  {f.label}
                </Button>
              ))}
            </div>
          </motion.div>

          {/* Results count */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-sm text-white mb-6"
          >
            {filtered.length} barbearia{filtered.length !== 1 ? 's' : ''} encontrada{filtered.length !== 1 ? 's' : ''}
          </motion.p>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((shop, i) => (
                <BarberShopCard key={shop.id} shop={shop} delay={i * 0.07} />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <Search className="w-12 h-12 text-white mx-auto mb-4" />
              <p className="text-white text-lg">Nenhuma barbearia encontrada</p>
              <p className="text-whitetext-sm mt-1">Tente outros termos de busca</p>
              <Button
                variant="outline"
                className="mt-4 border-white/10 text-gray-400 hover:text-white bg-transparent"
                onClick={() => { setSearch(''); setActiveFilter('all'); }}
              >
                Limpar filtros
              </Button>
            </motion.div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
}
