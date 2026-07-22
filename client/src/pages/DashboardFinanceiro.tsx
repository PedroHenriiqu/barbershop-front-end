// BarberPro — Dashboard Financeiro
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, TrendingDown, ArrowUpRight } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { mockRevenueData } from '@/data/mockData';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1F2937] border border-white/10 rounded-xl p-3 shadow-xl">
        <p className="text-xs text-gray-400 mb-1">{label}</p>
        <p className="text-sm font-semibold text-amber-400">R$ {payload[0].value.toLocaleString('pt-BR')}</p>
      </div>
    );
  }
  return null;
};

const finCards = [
  { title: 'Receita Total (Ano)', value: 'R$ 216.350', change: 18.5, positive: true },
  { title: 'Receita Mensal', value: 'R$ 18.450', change: 12.5, positive: true },
  { title: 'Ticket Médio', value: 'R$ 59,10', change: 4.2, positive: true },
  { title: 'Cancelamentos', value: 'R$ 1.240', change: -8.3, positive: false },
];

export default function DashboardFinanceiro() {
  return (
    <DashboardLayout title="Financeiro" subtitle="Controle completo do faturamento">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {finCards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="bg-[#1F2937] border border-white/5 rounded-xl p-5"
          >
            <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">{card.title}</p>
            <p className="text-xl font-bold text-white mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>{card.value}</p>
            <div className="flex items-center gap-1">
              {card.positive ? <TrendingUp className="w-3.5 h-3.5 text-emerald-400" /> : <TrendingDown className="w-3.5 h-3.5 text-red-400" />}
              <span className={`text-xs font-medium ${card.positive ? 'text-emerald-400' : 'text-red-400'}`}>
                {card.change > 0 ? '+' : ''}{card.change}%
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-[#1F2937] border border-white/5 rounded-xl p-5"
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-semibold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Evolução do Faturamento</h3>
          <div className="flex items-center gap-1 text-xs text-emerald-400">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>+18.5% vs ano anterior</span>
          </div>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={mockRevenueData} margin={{ top: 0, right: 0, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="finGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis dataKey="month" tick={{ fill: '#6B7280', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#6B7280', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="revenue" stroke="#F59E0B" strokeWidth={2} fill="url(#finGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </DashboardLayout>
  );
}
