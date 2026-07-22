// BarberPro — Dashboard Serviços
import { motion } from 'framer-motion';
import { Plus, Clock, DollarSign } from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { mockServices } from '@/data/mockData';

export default function DashboardServicos() {
  return (
    <DashboardLayout title="Serviços" subtitle="Gerencie os serviços oferecidos">
      <div className="flex justify-end mb-6">
        <Button className="bg-amber-500 hover:bg-amber-400 text-gray-900 font-semibold gap-2">
          <Plus className="w-4 h-4" />
          Novo Serviço
        </Button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {mockServices.map((service, i) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="bg-[#1F2937] border border-white/5 rounded-xl p-5 hover:border-white/10 transition-colors"
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <span className="text-xs bg-amber-500/10 text-amber-400 px-2 py-0.5 rounded-full">{service.category}</span>
                <h3 className="font-semibold text-white mt-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>{service.name}</h3>
              </div>
              <button className="text-xs text-gray-500 hover:text-amber-400 transition-colors">Editar</button>
            </div>
            <p className="text-xs text-gray-500 mb-4 leading-relaxed">{service.description}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-gray-500">
                <Clock className="w-3.5 h-3.5" />
                <span className="text-xs">{service.duration} min</span>
              </div>
              <div className="flex items-center gap-1">
                <DollarSign className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-base font-bold text-amber-400" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  R$ {service.price}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </DashboardLayout>
  );
}
