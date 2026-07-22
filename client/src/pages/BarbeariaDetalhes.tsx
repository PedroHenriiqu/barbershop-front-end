// BarberPro — Barbershop Details Page
// Design: Precision Dark — header, tabs (services, hours, barbers), booking sidebar

import { useState } from "react";
import { useParams, Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star,
  MapPin,
  Phone,
  Mail,
  Clock,
  ChevronLeft,
  Calendar,
  CheckCircle2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ServiceCard from "@/components/cards/ServiceCard";
import BarberCard from "@/components/cards/BarberCard";
import { mockBarberShops } from "@/data/mockData";
import type { Service } from "@/types";

type TabId = "Sobre" | "servicos" | "barbeiros";

const tabs: { id: TabId; label: string }[] = [
  { id: "Sobre", label: "Sobre" },
  { id: "servicos", label: "Serviços" },
  { id: "barbeiros", label: "Barbeiros" },
];

export default function BarbeariaDetalhes() {
  const params = useParams<{ id: string }>();
  const shop =
    mockBarberShops.find(s => s.id === params.id) ?? mockBarberShops[0];
  const [activeTab, setActiveTab] = useState<TabId>("servicos");
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <div className=" bg-gradient-to-br from-[#111827] to-[#000]">
      <Navbar />

      <div className="pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back link */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-6"
          >
            <Link href="/barbearias">
              <span className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-white transition-colors w-fit">
                <ChevronLeft className="w-4 h-4" />
                Voltar para barbearias
              </span>
            </Link>
          </motion.div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="bg-[#ffffff]/15 rounded-2xl overflow-hidden mb-6"
          >
            <div className="relative h-48 sm:h-64">
              <img
                src={shop.image}
                alt={shop.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#ffffff]/15" />
            </div>
            <div className="p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                {/* Thumb */}
                <div className="w-16 h-16 rounded-xl overflow-hidden border-2 border-amber-500/30 flex-shrink-0 -mt-10 relative z-10">
                  <img
                    src={shop.image}
                    alt={shop.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h1
                        className="text-xl font-bold text-white"
                        style={{ fontFamily: "Space Grotesk, sans-serif" }}
                      >
                        {shop.name}
                      </h1>
                      <p className="text-sm text-white mt-1 max-w-lg">
                        {shop.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-full hidden_component">
                      <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                      <span className="text-sm font-bold text-amber-400">
                        {shop.rating.toFixed(1)}
                      </span>
                      <span className="text-xs text-gray-500">
                        ({shop.reviewCount})
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-4 mt-3">
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <MapPin className="w-3.5 h-3.5" />
                      {shop.address}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <Phone className="w-3.5 h-3.5" />
                      {shop.phone}
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <Mail className="w-3.5 h-3.5" />
                      {shop.email}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Main content + sidebar */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Tabs */}
            <div className="lg:col-span-2">
              {/* Tab nav */}
              <div className="flex gap-1 bg-[#ffffff]/15 rounded-2xl overflow-hidden mb-6 rounded-xl p-1 mb-5">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all duration-200 ${
                      activeTab === tab.id
                        ? "bg-amber-500 text-gray-900"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Tab content */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  {/* SERVICES TAB */}
                  {activeTab === "servicos" && (
                    <div className="space-y-3">
                      {shop.services.length > 0 ? (
                        shop.services.map((service, i) => (
                          <ServiceCard
                            key={service.id}
                            service={service}
                            onSelect={setSelectedService}
                            selected={selectedService?.id === service.id}
                            delay={i * 0.06}
                          />
                        ))
                      ) : (
                        <p className="text-white text-sm py-8 text-center">
                          Nenhum serviço cadastrado.
                        </p>
                      )}
                    </div>
                  )}

                  {/* SOBRE TAB */}
                 

                  {activeTab === "Sobre" && (
                    <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-4">
                      <h3 className="text-white font-semibold mb-3">
                        Horarios de Funcionamento
                      </h3>
                      <div className="space-y-2">
                        {shop.openingHours.map((h, i) => (
                          <motion.div
                            key={h.day}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className={`flex items-center justify-between px-5 py-3.5 rounded-xl border transition-colors ${
                              h.isClosed
                                ? "bg-[#ffffff]/15 border-white/5 opacity-60"
                                : "[#ffffff]border-white/5 hover:border-white/10"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <Clock
                                className={`w-4 h-4 ${h.isClosed ? "text-gray-600" : "text-amber-400"}`}
                              />
                              <span className="text-sm font-medium text-white">
                                {h.day}
                              </span>
                            </div>
                            {h.isClosed ? (
                              <span className="text-xs text-red-400 bg-red-400/10 px-2.5 py-1 rounded-full">
                                Fechado
                              </span>
                            ) : (
                              <span className="text-sm text-gray-300">
                                {h.open} – {h.close}
                              </span>
                            )}
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                   {activeTab === "Sobre" && (
                  <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-4">
                    <h3 className="text-white font-semibold mb-3">
                      Localização
                    </h3>

                    <iframe
                      title="Mapa da Barbearia"
                      width="100%"
                      height="250"
                      className="rounded-lg"
                      loading="lazy"
                      src={`https://maps.google.com/maps?q=${encodeURIComponent(
                        shop.address
                      )}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
                    />
                  </div>
                  )}

                  {/* BARBERS TAB */}
                  {activeTab === "barbeiros" && (
                    <div className="grid sm:grid-cols-2 gap-4">
                      {shop.barbers.length > 0 ? (
                        shop.barbers.map((barber, i) => (
                          <BarberCard
                            key={barber.id}
                            barber={barber}
                            delay={i * 0.08}
                          />
                        ))
                      ) : (
                        <p className="text-gray-500 text-sm py-8 text-center col-span-2">
                          Nenhum barbeiro cadastrado.
                        </p>
                      )}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Booking sidebar */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.15 }}
              className="lg:col-span-1"
            >
              <div className="bg-[#ffffff]/15 border border-white/5 rounded-2xl p-5 sticky top-24">
                <h3
                  className="font-bold text-white mb-4"
                  style={{ fontFamily: "Space Grotesk, sans-serif" }}
                >
                  Inicio do Agendamento
                </h3>

                <div className="space-y-3 mb-5">
                  <div className="flex items-start gap-3 p-3 bg-white/5 rounded-xl">
                    <div className="w-8 h-8 bg-amber-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-4 h-4 text-amber-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Serviço</p>
                      <p className="text-sm text-white font-medium">
                        {selectedService
                          ? selectedService.name
                          : "Não selecionado"}
                      </p>
                      {selectedService && (
                        <p className="text-xs text-amber-400 font-semibold mt-0.5">
                          R$ {selectedService.price}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* <div className="flex items-start gap-3 p-3 bg-white/5 rounded-xl">
                    <div className="w-8 h-8 bg-amber-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-4 h-4 text-amber-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Data & Horário</p>
                      <p className="text-sm text-gray-500">Não selecionado</p>
                    </div>
                  </div> */}
                </div>

                {selectedService && (
                  <div className="flex items-center gap-2 mb-4 p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <p className="text-xs text-emerald-400">
                      Serviço selecionado
                    </p>
                  </div>
                )}

                <Link
                  href={`/agendamento/${shop.id}${selectedService ? `?service=${selectedService.id}` : ""}`}
                >
                  <Button
                    className="w-full bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold btn-amber-glow"
                    disabled={!selectedService}
                  >
                    Avançar
                  </Button>
                </Link>

                {!selectedService && (
                  <p className="text-xs text-gray-600 text-center mt-2">
                    Selecione um serviço para continuar
                  </p>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
