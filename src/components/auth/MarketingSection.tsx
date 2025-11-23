import React from 'react';
import Image from 'next/image';
import { Sparkles, TrendingUp, Shield, Zap, CreditCard, Users } from 'lucide-react';

/**
 * @component MarketingSection
 * @description Sección de marketing moderna estilo FinTech 2025 para la página de inicio de sesión.
 * Presenta la propuesta de valor de Neppi con diseño visual atractivo y profesional.
 * @returns {JSX.Element}
 */
const MarketingSection: React.FC = () => {
  return (
    <div 
      className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-indigo-950 via-purple-900 to-indigo-900 text-white p-12 relative overflow-hidden"
    >
      {/* Elementos decorativos de fondo - Estilo FinTech 2025 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Grid pattern sutil */}
        <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
        
        {/* Círculos gradiente decorativos */}
        <div className="absolute top-20 -left-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 -right-20 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl animate-pulse delay-700" />
        
        {/* Líneas decorativas diagonales */}
        <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-purple-400/20 to-transparent" />
        <div className="absolute top-0 left-1/3 w-px h-full bg-gradient-to-b from-transparent via-indigo-400/10 to-transparent" />
      </div>

      {/* Logo en la esquina superior izquierda */}
      <div className="relative z-10">
        <div className="flex items-center gap-3">
          <Image 
            src="https://neppi.io/assets/img/logo-neppi.png" 
            alt="Neppi Logo" 
            width={140} 
            height={45}
            priority
            className="drop-shadow-2xl"
          />
          <div className="px-3 py-1 bg-gradient-to-r from-purple-500/20 to-indigo-500/20 backdrop-blur-sm border border-purple-400/30 rounded-full">
            <span className="text-xs font-semibold text-purple-200">FinTech B2B</span>
          </div>
        </div>
      </div>

      {/* Contenido principal centrado */}
      <div className="flex flex-col items-center justify-center h-full z-10 space-y-8">
        {/* Hero Section */}
        <div className="max-w-xl text-center space-y-6">
          {/* Badge superior */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500/10 to-indigo-500/10 backdrop-blur-md border border-purple-400/20 rounded-full">
            <Sparkles className="w-4 h-4 text-yellow-300" />
            <span className="text-sm font-medium text-purple-100">
              Compra Ahora, Paga Después B2B
            </span>
          </div>

          {/* Título principal */}
          <h1 className="text-5xl font-bold leading-tight">
            <span className="bg-gradient-to-r from-white via-purple-100 to-white bg-clip-text text-transparent">
              El futuro del
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-300 via-indigo-300 to-purple-300 bg-clip-text text-transparent">
              crédito empresarial
            </span>
          </h1>

          {/* Subtítulo */}
          <p className="text-lg text-purple-100/90 leading-relaxed">
            Líneas de crédito B2B instantáneas y flexibles que impulsan el crecimiento de tu negocio.
          </p>
        </div>

        {/* Features Cards */}
        <div className="grid grid-cols-2 gap-4 max-w-2xl w-full">
          {/* Card 1: Vendedores */}
          <div className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-purple-400/30 transition-all duration-300 hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative space-y-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-purple-300" />
              </div>
              <h3 className="text-xl font-bold text-white">Para Vendedores</h3>
              <p className="text-sm text-purple-200/80">
                Vende más ofreciendo crédito sin riesgo y recibe tu pago de inmediato.
              </p>
            </div>
          </div>

          {/* Card 2: Compradores */}
          <div className="group relative bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-indigo-400/30 transition-all duration-300 hover:scale-105">
            <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative space-y-3">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-xl flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-indigo-300" />
              </div>
              <h3 className="text-xl font-bold text-white">Para Compradores</h3>
              <p className="text-sm text-indigo-200/80">
                Obtén crédito instantáneo y compra sin descapitalizar tu empresa.
              </p>
            </div>
          </div>
        </div>

        {/* Stats o Beneficios clave */}
        <div className="flex items-center justify-center gap-8 pt-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-green-300" />
            </div>
            <div>
              <p className="text-xs text-purple-200/60">Aprobación</p>
              <p className="text-sm font-bold text-white">En minutos</p>
            </div>
          </div>

          <div className="w-px h-10 bg-white/10" />

          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-blue-300" />
            </div>
            <div>
              <p className="text-xs text-purple-200/60">Proceso</p>
              <p className="text-sm font-bold text-white">100% seguro</p>
            </div>
          </div>

          <div className="w-px h-10 bg-white/10" />

          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg flex items-center justify-center">
              <Users className="w-5 h-5 text-purple-300" />
            </div>
            <div>
              <p className="text-xs text-purple-200/60">Red B2B</p>
              <p className="text-sm font-bold text-white">Confiable</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer mejorado */}
      <div className="relative z-10 flex items-center justify-between text-xs text-purple-300/70">
        <p>&copy; {new Date().getFullYear()} Neppi. Todos los derechos reservados.</p>
        <div className="flex items-center gap-4">
          <span className="px-3 py-1 bg-white/5 rounded-full border border-white/10">
            Plataforma FinTech
          </span>
          <span className="px-3 py-1 bg-white/5 rounded-full border border-white/10">
            Seguro y Confiable
          </span>
        </div>
      </div>
    </div>
  );
};

export default MarketingSection;
