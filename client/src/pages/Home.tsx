// BarberPro — Landing Page
// Design: Precision Dark — Swiss Minimalism SaaS Premium
// Sections: Hero, About, Features, Benefits, CTA, Footer

import { motion } from "framer-motion";
import { Link } from "wouter";
import {
  Calendar,
  Users,
  BarChart3,
  Clock,
  Smartphone,
  Shield,
  CheckCircle2,
  ArrowRight,
  Star,
  Zap,
  Target,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const HERO_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663692350049/9Cvx3PQzLvDVxHXCjRYQfA/hero-barbershop-VHkr3ntHRwupupYarhzdzy.webp";
const TOOLS_IMG =
  "https://d2xsxph8kpxj0f.cloudfront.net/310519663692350049/9Cvx3PQzLvDVxHXCjRYQfA/barber-tools-Pjmo9JwWQqBCvbffbtXU44.webp";

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.55, ease: [0.23, 1, 0.32, 1] },
};

const stagger = {
  animate: { transition: { staggerChildren: 0.08 } },
};

const features = [
  {
    icon: Calendar,
    title: "Agendamento Online",
    desc: "Clientes agendam 24/7 sem precisar ligar. Reduza faltas com lembretes automáticos.",
  },
  {
    icon: Users,
    title: "Gestão de Clientes",
    desc: "Histórico completo, preferências e fidelização em um só lugar.",
  },
  {
    icon: BarChart3,
    title: "Relatórios e Análises",
    desc: "Dashboards em tempo real com insights sobre faturamento e desempenho.",
  },
  {
    icon: Clock,
    title: "Controle de Horários",
    desc: "Gerencie a agenda de cada barbeiro com precisão e sem conflitos.",
  },
  {
    icon: Smartphone,
    title: "Acesso Mobile",
    desc: "Interface responsiva para gerenciar seu negócio de qualquer lugar.",
  },
  {
    icon: Shield,
    title: "Segurança Total",
    desc: "Dados protegidos com criptografia de ponta e backups automáticos.",
  },
];

const benefits = [
  "Reduza até 70% do tempo gasto com agendamentos",
  "Diminua faltas e cancelamentos com lembretes automáticos",
  "Aumente a satisfação dos clientes com experiência digital",
  "Tenha controle total do faturamento em tempo real",
  "Fidelize clientes com histórico personalizado",
];

const aboutCards = [
  {
    icon: Zap,
    title: "Inovação Constante",
    text: "Atualizações contínuas com as mais recentes tecnologias do mercado para manter seu negócio na vanguarda.",
  },
  {
    icon: Target,
    title: "Foco no Cliente",
    text: "Desenvolvido com barbeiros e clientes reais. Cada funcionalidade resolve um problema real do dia a dia.",
  },
  {
    icon: TrendingUp,
    title: "Resultados Reais",
    text: "Barbearias parceiras reportam aumento médio de 40% em eficiência e 25% em receita nos primeiros 3 meses.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1F2937]">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#111827] to-[#000]" />
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20">
          <div className="absolute inset-0 bg-gradient-to-l from-amber-500/10 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left column */}
            <motion.div
              variants={stagger}
              initial="initial"
              animate="animate"
              className="space-y-6"
            >
              {/* Badge */}
              <motion.div variants={fadeUp}>
                <span className="inline-flex items-center gap-2 text-xs font-semibold bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse" />
                  by Codsources
                </span>
              </motion.div>

              {/* Title */}
              <motion.h1
                variants={fadeUp}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight"
                style={{
                  fontFamily: "Space Grotesk, sans-serif",
                  letterSpacing: "-0.03em",
                }}
              >
                Sistema Completo para{" "}
                <span className="text-amber-400">Gestão de Barbearias</span>
              </motion.h1>

              {/* Subtitle */}
              <motion.p
                variants={fadeUp}
                className="text-base sm:text-lg text-gray-400 leading-relaxed max-w-lg"
              >
                Transforme a gestão do seu negócio com tecnologia de ponta.
                Agendamentos online, controle financeiro e muito mais em uma
                única plataforma.
              </motion.p>

              {/* CTAs */}
              <motion.div variants={fadeUp} className="flex flex-wrap gap-3">
                <Link href="/barbearias">
                  <Button
                    size="lg"
                    className="bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold gap-2 btn-amber-glow"
                  >
                    <Calendar className="w-4 h-4" />
                    Explorar Barbearias
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/15 text-white hover:bg-white/5 gap-2 bg-transparent hidden_component"
                  >
                    Começar Agora
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div
                variants={fadeUp}
                className="flex items-center gap-6 pt-2"
              >
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-1 hidden_component">
                    {[1, 2, 3, 4].map(i => (
                      <div
                        key={i}
                        className="w-7 h-7 rounded-full bg-amber-500/20 border-2 border-[#1F2937] flex items-center justify-center"
                      >
                        <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                      </div>
                    ))}
                  </div>
                  <div className="hidden_component">
                    <p className="text-sm font-bold text-white">5.0</p>
                    <p className="text-xs text-gray-600">Avaliação</p>
                  </div>
                    <div className="w-px h-8 bg-white/10 hidden_component" />
                  <div className="hidden_component">
                    <p className="text-sm font-bold text-white">500+</p>
                    <p className="text-xs text-gray-600">
                      Barbearias parceiras
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Right column — Hero image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: 30 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.2,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden group">
                <img
                  src={HERO_IMG}
                  alt="Barbearia Premium"
                  className="w-full h-[420px] lg:h-[520px] object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1F2937]/60 via-transparent to-transparent" />
                {/* Floating card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.4 }}
                  className="absolute bottom-5 left-5 bg-[#1F2937]/90 backdrop-blur-sm border border-white/10 rounded-xl px-4 py-3"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-emerald-500/20 rounded-lg flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-emerald-400" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Eficiência</p>
                      <p className="text-sm font-bold text-white">
                        +40% este mês
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="py-24 bg-[#000]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <h2
              className="text-3xl sm:text-4xl font-bold text-white mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Tecnologia que{" "}
              <span className="text-amber-400">Transforma Negócios</span>
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-base leading-relaxed">
              A BarberPro nasceu da necessidade real de modernizar a gestão de
              barbearias no Brasil. Combinamos design intuitivo com tecnologia
              robusta para entregar resultados concretos.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {aboutCards.map((card, i) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="bg-[#111827] border border-white/5 rounded-2xl p-6 group hover:border-amber-500/20 transition-all duration-300 card-hover"
              >
                <div className="w-11 h-11 bg-amber-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-amber-500/20 transition-colors">
                  <card.icon
                    className="w-5 h-5 text-amber-400"
                    strokeWidth={1.5}
                  />
                </div>
                <h3
                  className="font-bold text-white mb-2"
                  style={{ fontFamily: "Space Grotesk, sans-serif" }}
                >
                  {card.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {card.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-24 bg-[#ffffff]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <h2
              className="text-3xl sm:text-4xl font-bold text-black mb-4"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Tudo que Você Precisa{" "}
              <span className="text-amber-400">em Um Só Lugar</span>
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-base">
              Funcionalidades desenvolvidas especificamente para barbearias
              modernas.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="bg-[#111827] border border-white/5 rounded-xl p-6 hover:border-amber-500/15 hover:bg-[#0D1117] transition-all duration-250 group"
              >
                <div className="w-10 h-10 bg-amber-500/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-amber-500/20 transition-colors">
                  <feature.icon
                    className="w-5 h-5 text-amber-400"
                    strokeWidth={1.5}
                  />
                </div>
                <h3
                  className="font-semibold text-white mb-2 text-sm"
                  style={{ fontFamily: "Space Grotesk, sans-serif" }}
                >
                  {feature.title}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="py-24 bg-[#111827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55 }}
              className="space-y-6"
            >
              <h2
                className="text-3xl sm:text-4xl font-bold text-white"
                style={{ fontFamily: "Space Grotesk, sans-serif" }}
              >
                Transforme Sua Barbearia com{" "}
                <span className="text-amber-400">Tecnologia</span>
              </h2>
              <div className="space-y-3">
                {benefits.map((benefit, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.4 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-300">{benefit}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right — Image with floating card */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden">
                <img
                  src={TOOLS_IMG}
                  alt="Ferramentas de Barbearia"
                  className="w-full h-[380px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1117]/40 to-transparent" />
              </div>
              {/* Floating efficiency card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="absolute -bottom-4 -right-4 bg-[#1F2937] border border-amber-500/30 rounded-xl p-4 shadow-2xl"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-amber-500/20 rounded-xl flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">
                      Aumento em eficiência
                    </p>
                    <p
                      className="text-xl font-bold text-amber-400"
                      style={{ fontFamily: "Space Grotesk, sans-serif" }}
                    >
                      +40%
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 bg-[#111827] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-amber-500/5" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <h2
              className="text-3xl sm:text-5xl font-bold text-white"
              style={{ fontFamily: "Space Grotesk, sans-serif" }}
            >
              Pronto para Modernizar{" "}
              <span className="text-amber-400">Sua Barbearia?</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Junte-se a mais de 500 barbearias que já transformaram seus
              negócios com a BarberPro. Comece hoje, sem burocracia.
            </p>
            <div className="flex flex-wrap gap-4 justify-center pt-2">
              <Link href="/barbearias">
                <Button
                  size="lg"
                  className="bg-amber-500 hover:bg-amber-400 text-gray-900 font-bold gap-2 btn-amber-glow px-8"
                >
                  Ver Barbearias Parceiras
                </Button>
              </Link>
              <Link href="/dashboard">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/15 text-white hover:bg-white/5 bg-transparent px-8 hidden_component"
                >
                  Solicitar Demonstração
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
