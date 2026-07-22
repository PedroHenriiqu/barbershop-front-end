// BarberPro — Dashboard Agendamentos
// Design: Precision Dark

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Clock, XCircle, Search, Filter } from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { mockAppointments } from '@/data/mockData';

const statusConfig = {
  confirmed: { label: 'Confirmado', color: 'text-emerald-400', bg: 'bg-emerald-400/10', icon: CheckCircle2 },
  pending: { label: 'Pendente', color: 'text-amber-400', bg: 'bg-amber-400/10', icon: Clock },
  completed: { label: 'Concluído', color: 'text-blue-400', bg: 'bg-blue-400/10', icon: CheckCircle2 },
  cancelled: { label: 'Cancelado', color: 'text-red-400', bg: 'bg-red-400/10', icon: XCircle },
};

export default function DashboardAgendamentos() {
  const [search, setSearch] = useState('');
  const filtered = mockAppointments.filter(a =>
    a.clientName.toLowerCase().includes(search.toLowerCase()) ||
    a.serviceName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout title="Agendamentos" subtitle="Gerencie todos os agendamentos">
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <Input
            placeholder="Buscar cliente ou serviço..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-9 bg-[#1F2937] border-white/10 text-white placeholder:text-gray-600 focus:border-amber-500/50"
          />
        </div>
        <Button variant="outline" className="border-white/10 text-gray-400 hover:text-white bg-transparent gap-2">
          <Filter className="w-4 h-4" />
          Filtros
        </Button>
        <Button className="bg-amber-500 hover:bg-amber-400 text-gray-900 font-semibold gap-2">
          <Calendar className="w-4 h-4" />
          Novo Agendamento
        </Button>
      </div>

      <div className="bg-[#1F2937] border border-white/5 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                {['Cliente', 'Serviço', 'Barbeiro', 'Data', 'Horário', 'Valor', 'Status', 'Ações'].map(h => (
                  <th key={h} className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((apt, i) => {
                const status = statusConfig[apt.status];
                return (
                  <motion.tr
                    key={apt.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.04 }}
                    className="hover:bg-white/3 transition-colors"
                  >
                    <td className="px-5 py-3.5 text-sm text-white font-medium">{apt.clientName}</td>
                    <td className="px-5 py-3.5 text-sm text-gray-400">{apt.serviceName}</td>
                    <td className="px-5 py-3.5 text-sm text-gray-400">{apt.barberName}</td>
                    <td className="px-5 py-3.5 text-sm text-gray-400">{apt.date}</td>
                    <td className="px-5 py-3.5 text-sm text-gray-400">{apt.time}</td>
                    <td className="px-5 py-3.5 text-sm font-semibold text-amber-400">R$ {apt.servicePrice}</td>
                    <td className="px-5 py-3.5">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full ${status.bg} ${status.color}`}>
                        <status.icon className="w-3 h-3" />
                        {status.label}
                      </span>
                    </td>
                    <td className="px-5 py-3.5">
                      <button className="text-xs text-gray-500 hover:text-amber-400 transition-colors">Editar</button>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
