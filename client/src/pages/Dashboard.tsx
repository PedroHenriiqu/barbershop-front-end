// BarberPro — Dashboard Page
// Design: Precision Dark — metrics, charts, appointments table

import { motion } from 'framer-motion';
import {
  Calendar,
  DollarSign,
  Users,
  Activity,
  MoreHorizontal,
  CheckCircle2,
  Clock,
  XCircle,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import DashboardLayout from '@/components/layout/DashboardLayout';
import StatsCard from '@/components/cards/StatsCard';
import { mockDashboardStats, mockRevenueData, mockAppointments } from '@/data/mockData';

const statusConfig = {
  confirmed: { label: 'Confirmado', color: 'text-emerald-400', bg: 'bg-emerald-400/10', icon: CheckCircle2 },
  pending: { label: 'Pendente', color: 'text-amber-400', bg: 'bg-amber-400/10', icon: Clock },
  completed: { label: 'Concluído', color: 'text-blue-400', bg: 'bg-blue-400/10', icon: CheckCircle2 },
  cancelled: { label: 'Cancelado', color: 'text-red-400', bg: 'bg-red-400/10', icon: XCircle },
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1F2937] border border-white/10 rounded-xl p-3 shadow-xl">
        <p className="text-xs text-gray-400 mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} className="text-sm font-semibold" style={{ color: p.color }}>
            {p.name === 'revenue' ? `R$ ${p.value.toLocaleString('pt-BR')}` : p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Dashboard() {
  const stats = mockDashboardStats;

  return (
    <DashboardLayout title="Dashboard" subtitle="Visão geral do seu negócio">
      {/* Stats cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <StatsCard
          title="Agendamentos Hoje"
          value={String(stats.todayAppointments)}
          change={stats.todayAppointmentsChange}
          icon={Calendar}
          delay={0}
        />
        <StatsCard
          title="Receita Mensal"
          value={stats.monthlyRevenue.toLocaleString('pt-BR')}
          change={stats.monthlyRevenueChange}
          icon={DollarSign}
          prefix="R$ "
          delay={0.07}
        />
        <StatsCard
          title="Clientes Ativos"
          value={String(stats.activeClients)}
          change={stats.activeClientsChange}
          icon={Users}
          delay={0.14}
        />
        <StatsCard
          title="Taxa de Ocupação"
          value={String(stats.occupancyRate)}
          change={stats.occupancyRateChange}
          icon={Activity}
          suffix="%"
          delay={0.21}
        />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-5 mb-6">
        {/* Revenue chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.28 }}
          className="bg-[#1F2937] border border-white/5 rounded-xl p-5"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-semibold text-white text-sm" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Faturamento Mensal
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">Últimos 12 meses</p>
            </div>
            <button className="p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-white/5 transition-colors">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={mockRevenueData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: '#6B7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6B7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#F59E0B"
                strokeWidth={2}
                fill="url(#revenueGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Appointments chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.35 }}
          className="bg-[#1F2937] border border-white/5 rounded-xl p-5"
        >
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-semibold text-white text-sm" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Agendamentos por Mês
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">Últimos 12 meses</p>
            </div>
            <button className="p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-white/5 transition-colors">
              <MoreHorizontal className="w-4 h-4" />
            </button>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={mockRevenueData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: '#6B7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6B7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="appointments" fill="#F59E0B" radius={[4, 4, 0, 0]} opacity={0.85} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Appointments table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.42 }}
        className="bg-[#1F2937] border border-white/5 rounded-xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/5">
          <h3 className="font-semibold text-white text-sm" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Agendamentos Recentes
          </h3>
          <button className="text-xs text-amber-400 hover:text-amber-300 transition-colors">Ver todos</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                {['Cliente', 'Serviço', 'Barbeiro', 'Data', 'Horário', 'Valor', 'Status'].map((h) => (
                  <th key={h} className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {mockAppointments.map((apt, i) => {
                const status = statusConfig[apt.status];
                return (
                  <motion.tr
                    key={apt.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + i * 0.05 }}
                    className="hover:bg-white/3 transition-colors"
                  >
                    <td className="px-5 py-3.5">
                      <span className="text-sm text-white font-medium">{apt.clientName}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-sm text-gray-400">{apt.serviceName}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-sm text-gray-400">{apt.barberName}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-sm text-gray-400">{apt.date}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-sm text-gray-400">{apt.time}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className="text-sm font-semibold text-amber-400">R$ {apt.servicePrice}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${status.bg} ${status.color}`}>
                        <status.icon className="w-3 h-3" />
                        {status.label}
                      </span>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </motion.div>
    </DashboardLayout>
  );
}
