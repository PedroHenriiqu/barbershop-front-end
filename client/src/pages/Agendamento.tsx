// BarberPro — Booking Page
// Design: Precision Dark — multi-step booking flow with timeline

import { useState, useMemo } from 'react';
import { useParams } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, ChevronRight, Calendar, Clock, User, Scissors, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ServiceCard from '@/components/cards/ServiceCard';
import BarberCard from '@/components/cards/BarberCard';
import { mockBarberShops, availableTimeSlots, bookedSlots } from '@/data/mockData';
import type { Service, Barber } from '@/types';
import { toast } from 'sonner';

const steps = [
  { id: 1, label: 'Serviço', icon: Scissors },
  { id: 2, label: 'Barbeiro', icon: User },
  { id: 3, label: 'Data', icon: Calendar },
  { id: 4, label: 'Horário', icon: Clock },
  { id: 5, label: 'Seus Dados', icon: User },
  { id: 6, label: 'Confirmar', icon: CheckCircle2 },
];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

const MONTHS = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'];
const DAYS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

export default function Agendamento() {
  const params = useParams<{ id: string }>();
  const shop = mockBarberShops.find((s) => s.id === params.id) ?? mockBarberShops[0];

  const [currentStep, setCurrentStep] = useState(1);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [selectedBarber, setSelectedBarber] = useState<Barber | null>(null);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [clientCPF, setClientCPF] = useState('');
  const [clientEmail, setClientEmail] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const today = new Date();
  const [calYear, setCalYear] = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());

  const daysInMonth = getDaysInMonth(calYear, calMonth);
  const firstDay = getFirstDayOfMonth(calYear, calMonth);

  const canProceed = useMemo(() => {
    if (currentStep === 1) return !!selectedService;
    if (currentStep === 2) return !!selectedBarber;
    if (currentStep === 3) return !!selectedDate;
    if (currentStep === 4) return !!selectedTime;
    if (currentStep === 5) return clientName.trim() && clientPhone.trim() && clientCPF.trim() && clientEmail.trim();
    return true;
  }, [currentStep, selectedService, selectedBarber, selectedDate, selectedTime, clientName, clientPhone, clientCPF, clientEmail]);

  const handleConfirm = () => {
    setConfirmed(true);
    toast.success('Agendamento confirmado com sucesso!');
  };

  if (confirmed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#111827] to-[#000]">
        <Navbar />
        <div className="pt-24 pb-16 flex items-center justify-center min-h-[80vh]">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
            className="text-center max-w-md mx-auto px-4"
          >
            <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-emerald-400" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Agendamento Confirmado!
            </h2>
            <p className="text-gray-500 mb-6">
              Seu horário foi reservado com sucesso. Você receberá uma confirmação em breve.
            </p>
            <div className="bg-[#ffffff]/15 border border-white/5 rounded-xl p-5 text-left space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Barbearia</span>
                <span className="text-white font-medium">{shop.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Serviço</span>
                <span className="text-white font-medium">{selectedService?.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Barbeiro</span>
                <span className="text-white font-medium">{selectedBarber?.name}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Data</span>
                <span className="text-white font-medium">{selectedDate}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Horário</span>
                <span className="text-white font-medium">{selectedTime}</span>
              </div>
              <div className="flex justify-between text-sm border-t border-white/5 pt-3">
                <span className="text-gray-500">Total</span>
                <span className="text-amber-400 font-bold">R$ {selectedService?.price}</span>
              </div>
            </div>
            <Button
              className="w-full bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold"
              onClick={() => { setConfirmed(false); setCurrentStep(1); setSelectedService(null); setSelectedBarber(null); setSelectedDate(null); setSelectedTime(null); }}
            >
              Novo Agendamento
            </Button>
          </motion.div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0D1117]">
      <Navbar />

      <div className="pt-24 pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Page header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8"
          >
            <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Agendar em {shop.name}
            </h1>
            <p className="text-gray-500 text-sm mt-1">Siga os passos para confirmar seu agendamento</p>
          </motion.div>

          {/* Step timeline */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="flex items-center justify-between mb-8 overflow-x-auto pb-2"
          >
            {steps.map((step, i) => {
              const isDone = currentStep > step.id;
              const isActive = currentStep === step.id;
              return (
                <div key={step.id} className="flex items-center">
                  <div className="flex flex-col items-center gap-1.5">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                        isDone
                          ? 'bg-emerald-500 text-white'
                          : isActive
                          ? 'bg-amber-500 text-gray-900'
                          : 'bg-[#000] border border-white/10 text-gray-600'
                      }`}
                    >
                      {isDone ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <step.icon className="w-4 h-4" />
                      )}
                    </div>
                    <span className={`text-xs font-medium whitespace-nowrap ${isActive ? 'text-amber-400' : isDone ? 'text-emerald-400' : 'text-gray-600'}`}>
                      {step.label}
                    </span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className={`h-px w-12 sm:w-20 mx-2 mb-5 transition-colors ${isDone ? 'bg-emerald-500/50' : 'bg-white/10'}`} />
                  )}
                </div>
              );
            })}
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Step content */}
            <div className="lg:col-span-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
                  className="space-y-4"
                >
                  {/* Step 1: Service */}
                  {currentStep === 1 && (
                    <>
                      <h2 className="text-lg font-semibold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        Escolha o Serviço
                      </h2>
                      {shop.services.map((s, i) => (
                        <ServiceCard
                          key={s.id}
                          service={s}
                          onSelect={setSelectedService}
                          selected={selectedService?.id === s.id}
                          delay={i * 0.06}
                        />
                      ))}
                    </>
                  )}

                  {/* Step 2: Barber */}
                  {currentStep === 2 && (
                    <>
                      <h2 className="text-lg font-semibold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        Escolha o Barbeiro
                      </h2>
                      <div className="grid sm:grid-cols-2 gap-4">
                        {shop.barbers.map((b, i) => (
                          <BarberCard
                            key={b.id}
                            barber={b}
                            onSelect={setSelectedBarber}
                            selected={selectedBarber?.id === b.id}
                            delay={i * 0.08}
                          />
                        ))}
                      </div>
                    </>
                  )}

                  {/* Step 3: Date */}
                  {currentStep === 3 && (
                    <>
                      <h2 className="text-lg font-semibold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        Escolha a Data
                      </h2>
                      <div className="bg-[#ffffff]/15 border border-white/5 rounded-2xl p-5">
                        {/* Calendar header */}
                        <div className="flex items-center justify-between mb-4">
                          <button
                            onClick={() => {
                              if (calMonth === 0) { setCalMonth(11); setCalYear(y => y - 1); }
                              else setCalMonth(m => m - 1);
                            }}
                            className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                          >
                            ‹
                          </button>
                          <span className="font-semibold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                            {MONTHS[calMonth]} {calYear}
                          </span>
                          <button
                            onClick={() => {
                              if (calMonth === 11) { setCalMonth(0); setCalYear(y => y + 1); }
                              else setCalMonth(m => m + 1);
                            }}
                            className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
                          >
                            ›
                          </button>
                        </div>
                        {/* Day headers */}
                        <div className="grid grid-cols-7 mb-2">
                          {DAYS.map((d) => (
                            <div key={d} className="text-center text-xs text-gray-600 py-1">{d}</div>
                          ))}
                        </div>
                        {/* Days grid */}
                        <div className="grid grid-cols-7 gap-1">
                          {Array.from({ length: firstDay }).map((_, i) => (
                            <div key={`empty-${i}`} />
                          ))}
                          {Array.from({ length: daysInMonth }).map((_, i) => {
                            const day = i + 1;
                            const dateStr = `${calYear}-${String(calMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                            const isPast = new Date(dateStr) < new Date(today.toDateString());
                            const isSelected = selectedDate === dateStr;
                            const isSunday = new Date(dateStr).getDay() === 0;
                            return (
                              <button
                                key={day}
                                disabled={isPast || isSunday}
                                onClick={() => setSelectedDate(dateStr)}
                                className={`aspect-square rounded-lg text-sm font-medium transition-all duration-150 ${
                                  isSelected
                                    ? 'bg-amber-500 text-gray-900 font-bold'
                                    : isPast || isSunday
                                    ? 'text-gray-700 cursor-not-allowed'
                                    : 'text-gray-300 hover:bg-white/10 hover:text-white'
                                }`}
                              >
                                {day}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  )}

                  {/* Step 4: Time */}
                  {currentStep === 4 && (
                    <>
                      <h2 className="text-lg font-semibold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        Escolha o Horário
                      </h2>
                      <div className="bg-[#ffffff]/15 border border-white/5 rounded-2xl p-5">
                        <p className="text-xs text-gray-500 mb-4">Horários disponíveis para {selectedDate}</p>
                        <div className="grid grid-cols-4 sm:grid-cols-5 gap-2">
                          {availableTimeSlots.map((time) => {
                            const isBooked = bookedSlots.includes(time);
                            const isSelected = selectedTime === time;
                            return (
                              <button
                                key={time}
                                disabled={isBooked}
                                onClick={() => setSelectedTime(time)}
                                className={`py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                                  isSelected
                                    ? 'bg-amber-500 text-gray-900 font-bold'
                                    : isBooked
                                    ? 'bg-white/5 text-gray-700 cursor-not-allowed line-through'
                                    : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white border border-white/5 hover:border-white/15'
                                }`}
                              >
                                {time}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  )}

                  {/* Step 5: Client Data */}
                  {currentStep === 5 && (
                    <>
                      <h2 className="text-lg font-semibold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        Seus Dados
                      </h2>
                      <div className="bg-[#ffffff]/15 border border-white/5 rounded-2xl p-6 space-y-5">
                        <div className="space-y-2">
                          <label className="text-sm text-gray-400 font-medium">Nome Completo *</label>
                          <input
                            type="text"
                            placeholder="João Silva"
                            value={clientName}
                            onChange={(e) => setClientName(e.target.value)}
                            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-600 focus:border-amber-500/50 focus:outline-none transition-colors"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm text-gray-400 font-medium">Contato (Telefone/WhatsApp) *</label>
                          <input
                            type="tel"
                            placeholder="(11) 98765-4321"
                            value={clientPhone}
                            onChange={(e) => setClientPhone(e.target.value)}
                            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-600 focus:border-amber-500/50 focus:outline-none transition-colors"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm text-gray-400 font-medium">CPF *</label>
                          <input
                            type="text"
                            placeholder="123.456.789-00"
                            value={clientCPF}
                            onChange={(e) => setClientCPF(e.target.value)}
                            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-600 focus:border-amber-500/50 focus:outline-none transition-colors"
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-sm text-gray-400 font-medium">E-mail *</label>
                          <input
                            type="email"
                            placeholder="joao@email.com"
                            value={clientEmail}
                            onChange={(e) => setClientEmail(e.target.value)}
                            className="w-full px-4 py-2.5 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-gray-600 focus:border-amber-500/50 focus:outline-none transition-colors"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {/* Step 6: Confirm */}
                  {currentStep === 6 && (
                    <>
                      <h2 className="text-lg font-semibold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        Confirmar Agendamento
                      </h2>
                      <div className="bg-[#ffffff]/15 border border-white/5 rounded-2xl p-6 space-y-4">
                        {[
                          { label: 'Barbearia', value: shop.name },
                          { label: 'Serviço', value: selectedService?.name },
                          { label: 'Barbeiro', value: selectedBarber?.name },
                          { label: 'Data', value: selectedDate },
                          { label: 'Horário', value: selectedTime },
                          { label: 'Duração', value: `${selectedService?.duration} min` },
                          { label: 'Nome', value: clientName },
                          { label: 'Contato', value: clientPhone },
                          { label: 'CPF', value: clientCPF },
                          { label: 'E-mail', value: clientEmail },
                        ].map((item) => (
                          <div key={item.label} className="flex justify-between items-center py-2 border-b border-white/5 last:border-0">
                            <span className="text-sm text-gray-500">{item.label}</span>
                            <span className="text-sm text-white font-medium">{item.value}</span>
                          </div>
                        ))}
                        <div className="flex justify-between items-center pt-2">
                          <span className="text-base font-semibold text-white">Total</span>
                          <span className="text-xl font-bold text-amber-400" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                            R$ {selectedService?.price}
                          </span>
                        </div>
                      </div>
                    </>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Navigation buttons */}
              <div className="flex items-center justify-between mt-6">
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(s => Math.max(1, s - 1))}
                  disabled={currentStep === 1}
                  className="border-white/10 text-gray-400 hover:text-white bg-transparent"
                >
                  Voltar
                </Button>
                {currentStep < 6 ? (
                  <Button
                    onClick={() => setCurrentStep(s => s + 1)}
                    disabled={!canProceed}
                    className="bg-amber-500 hover:bg-amber-400 text-gray-900 font-semibold gap-2 disabled:opacity-40"
                  >
                    Próximo
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleConfirm}
                    className="bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold gap-2 btn-amber-glow"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Confirmar Agendamento
                  </Button>
                )}
              </div>
            </div>

            {/* Summary sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="lg:col-span-1"
            >
              <div className="bg-[#ffffff]/15 border border-white/5 rounded-2xl p-5 sticky top-24">
                <h3 className="font-bold text-white mb-4 text-sm" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  Resumo
                </h3>
                <div className="space-y-3">
                  {[
                    { icon: Scissors, label: 'Serviço', value: selectedService?.name, sub: selectedService ? `R$ ${selectedService.price}` : null },
                    { icon: User, label: 'Barbeiro', value: selectedBarber?.name, sub: null },
                    { icon: Calendar, label: 'Data', value: selectedDate, sub: null },
                    { icon: Clock, label: 'Horário', value: selectedTime, sub: null },
                    { icon: User, label: 'Nome', value: clientName || '—', sub: null },
                    { icon: User, label: 'Contato', value: clientPhone || '—', sub: null },
                    { icon: User, label: 'CPF', value: clientCPF || '—', sub: null },
                    { icon: User, label: 'E-mail', value: clientEmail || '—', sub: null },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-3 p-3 bg-white/5 rounded-xl">
                      <div className="w-7 h-7 bg-amber-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-3.5 h-3.5 text-amber-400" />
                      </div>
                      <div>
                        <p className="text-xs text-gray-600">{item.label}</p>
                        <p className="text-xs text-white font-medium">{item.value ?? '—'}</p>
                        {item.sub && <p className="text-xs text-amber-400 font-semibold">{item.sub}</p>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
