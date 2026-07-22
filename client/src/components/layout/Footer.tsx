// BarberPro — Footer Component
// Design: Precision Dark — minimal dark footer

import { Clock } from 'lucide-react';
import { Link } from 'wouter';

export default function Footer() {
  return (
    <footer className="bg-[#000] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
              <Clock className="w-4 h-4 text-gray-900" strokeWidth={2.5} />
            </div>
            <div>
              <p className="font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                Reservo
                {/* <span className="text-amber-500">Pro</span> */}
              </p>
              <p className="text-xs text-gray-500">by Codsources</p>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6 text-sm text-gray-500">
            <Link href="/barbearias">
              <span className="hover:text-gray-300 transition-colors">Barbearias</span>
            </Link>
            <Link href="/dashboard">
              <span className="hover:text-gray-300 transition-colors">Dashboard</span>
            </Link>
          </div>
        </div>
  
        {/* Description */}
        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} Todos os direitos reservados. BarberPro by Codsources-O código é simples — Visão. Estratégia. Resultados.
          </p>
        </div>
      </div>
    </footer>
  );
}
