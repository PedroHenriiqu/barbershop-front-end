// BarberPro — Dashboard Configurações
import { motion } from 'framer-motion';
import { User, Bell, Shield, CreditCard, Store } from 'lucide-react';
import DashboardLayout from '@/components/layout/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const sections = [
  { icon: Store, title: 'Dados da Barbearia' },
  { icon: User, title: 'Perfil do Administrador' },
  { icon: Bell, title: 'Notificações' },
  { icon: Shield, title: 'Segurança' },
  { icon: CreditCard, title: 'Plano e Pagamento' },
];

export default function DashboardConfiguracoes() {
  return (
    <DashboardLayout title="Configurações" subtitle="Gerencie as configurações do sistema">
      <div className="grid lg:grid-cols-4 gap-6">
        {/* Sidebar nav */}
        <div className="lg:col-span-1">
          <div className="bg-[#1F2937] border border-white/5 rounded-xl p-2 space-y-1">
            {sections.map((s, i) => (
              <button
                key={s.title}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  i === 0 ? 'bg-amber-500/10 text-amber-400' : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <s.icon className="w-4 h-4" />
                {s.title}
              </button>
            ))}
          </div>
        </div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-3"
        >
          <div className="bg-[#1F2937] border border-white/5 rounded-xl p-6">
            <h3 className="font-semibold text-white mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Dados da Barbearia
            </h3>
            <div className="grid sm:grid-cols-2 gap-5">
              {[
                { label: 'Nome da Barbearia', placeholder: 'Barbearia Clássica Premium', defaultValue: 'Barbearia Clássica Premium' },
                { label: 'Telefone', placeholder: '(11) 3456-7890', defaultValue: '(11) 3456-7890' },
                { label: 'E-mail', placeholder: 'contato@barbearia.com', defaultValue: 'contato@classicapremium.com.br' },
                { label: 'CNPJ', placeholder: '00.000.000/0001-00', defaultValue: '12.345.678/0001-90' },
              ].map(field => (
                <div key={field.label} className="space-y-1.5">
                  <Label className="text-xs text-gray-400">{field.label}</Label>
                  <Input
                    defaultValue={field.defaultValue}
                    placeholder={field.placeholder}
                    className="bg-white/5 border-white/10 text-white placeholder:text-gray-600 focus:border-amber-500/50"
                  />
                </div>
              ))}
              <div className="sm:col-span-2 space-y-1.5">
                <Label className="text-xs text-gray-400">Endereço</Label>
                <Input
                  defaultValue="Av. Paulista, 1500 - Bela Vista, São Paulo - SP"
                  className="bg-white/5 border-white/10 text-white focus:border-amber-500/50"
                />
              </div>
            </div>
            <div className="flex justify-end mt-6">
              <Button className="bg-amber-500 hover:bg-amber-400 text-gray-900 font-semibold">
                Salvar Alterações
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
