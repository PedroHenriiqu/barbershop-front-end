// BarberPro — Dashboard Relatórios
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { mockRevenueData } from '@/data/mockData';

const serviceData = [
  { name: 'Corte Clássico', value: 35 },
  { name: 'Combo C+B', value: 28 },
  { name: 'Degradê', value: 20 },
  { name: 'Barba', value: 12 },
  { name: 'Outros', value: 5 },
];

const COLORS = ['#F59E0B', '#D97706', '#92400E', '#78350F', '#451A03'];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#1F2937] border border-white/10 rounded-xl p-3 shadow-xl">
        <p className="text-xs text-gray-400 mb-1">{label}</p>
        <p className="text-sm font-semibold text-amber-400">{payload[0].value}</p>
      </div>
    );
  }
  return null;
};

export default function DashboardRelatorios() {
  return (
    <DashboardLayout title="Relatórios" subtitle="Análises detalhadas do seu negócio">
      <div className="grid lg:grid-cols-2 gap-5">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#1F2937] border border-white/5 rounded-xl p-5"
        >
          <h3 className="font-semibold text-white mb-5" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Agendamentos por Mês
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={mockRevenueData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: '#6B7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#6B7280', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="appointments" fill="#F59E0B" radius={[4, 4, 0, 0]} opacity={0.85} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-[#1F2937] border border-white/5 rounded-xl p-5"
        >
          <h3 className="font-semibold text-white mb-5" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Distribuição por Serviço
          </h3>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width="50%" height={200}>
              <PieChart>
                <Pie data={serviceData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value" paddingAngle={3}>
                  {serviceData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {serviceData.map((item, i) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[i] }} />
                    <span className="text-xs text-gray-400">{item.name}</span>
                  </div>
                  <span className="text-xs font-semibold text-white">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
