// BarberPro — Dashboard Clientes
// Design: Precision Dark

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, UserPlus } from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { mockClients } from '@/data/mockData';

export default function DashboardClientes() {
  const [search, setSearch] = useState('');
  const filtered = mockClients.filter(c =>
    c.name.toLowerCase().includes(search.toLowerCase()) ||
    c.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout title="Clientes" subtitle="Gerencie sua base de clientes">
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <Input
            placeholder="Buscar cliente..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-9 bg-[#1F2937] border-white/10 text-white placeholder:text-gray-600 focus:border-amber-500/50"
          />
        </div>
        <Button className="bg-amber-500 hover:bg-amber-400 text-gray-900 font-semibold gap-2">
          <UserPlus className="w-4 h-4" />
          Novo Cliente
        </Button>
      </div>

      <div className="bg-[#1F2937] border border-white/5 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                {['Cliente', 'Contato', 'Agendamentos', 'Última Visita', 'Total Gasto', 'Status'].map(h => (
                  <th key={h} className="text-left text-xs font-medium text-gray-500 uppercase tracking-wider px-5 py-3">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((client, i) => (
                <motion.tr
                  key={client.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="hover:bg-white/3 transition-colors"
                >
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center flex-shrink-0">
                        <span className="text-xs font-bold text-amber-400">{client.name[0]}</span>
                      </div>
                      <span className="text-sm text-white font-medium">{client.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    <div>
                      <p className="text-sm text-gray-400">{client.phone}</p>
                      <p className="text-xs text-gray-600">{client.email}</p>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-sm text-gray-400">{client.totalAppointments}</td>
                  <td className="px-5 py-3.5 text-sm text-gray-400">{client.lastVisit}</td>
                  <td className="px-5 py-3.5 text-sm font-semibold text-amber-400">
                    R$ {client.totalSpent.toLocaleString('pt-BR')}
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-flex text-xs font-medium px-2.5 py-1 rounded-full ${
                      client.status === 'active'
                        ? 'bg-emerald-400/10 text-emerald-400'
                        : 'bg-gray-500/10 text-gray-500'
                    }`}>
                      {client.status === 'active' ? 'Ativo' : 'Inativo'}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
