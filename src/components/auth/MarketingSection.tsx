
import React from 'react';
import Image from 'next/image';

/**
 * @component MarketingSection
 * @description Componente que muestra la sección de marketing en la página de inicio de sesión.
 * @returns {JSX.Element}
 */
const MarketingSection: React.FC = () => {
  return (
    <div 
      className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-purple-800 to-indigo-900 text-white p-12 relative overflow-hidden"
      style={{
        backgroundImage: `
          radial-gradient(circle at 20% 20%, rgba(128, 90, 213, 0.1) 0%, transparent 30%),
          radial-gradient(circle at 80% 80%, rgba(79, 70, 229, 0.1) 0%, transparent 30%),
          linear-gradient(to bottom right, #4F46E5, #8A2BE2)
        `,
      }}
    >
      {/* Logo en la esquina superior izquierda */}
      <div className="absolute top-8 left-8">
        <Image 
          src="https://neppi.io/assets/img/logo-neppi.png" 
          alt="Neppi Logo" 
          width={120} 
          height={40}
          priority
        />
      </div>

      {/* Contenido principal centrado */}
      <div className="flex flex-col items-center justify-center h-full z-10">
        <div className="max-w-md text-center">
          <h1 className="text-4xl font-bold mb-4 text-shadow-lg">Bienvenido a Neppi</h1>
          <p className="text-lg mb-8 text-shadow">
            Potenciamos el crecimiento de tu empresa con líneas de crédito B2B instantáneas y flexibles.
          </p>
          <div className="space-y-5 text-left backdrop-blur-sm bg-white/5 p-6 rounded-lg">
            <div className="flex items-start">
              <svg className="w-7 h-7 mr-3 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              <p><span className="font-semibold">Vende más, sin riesgo:</span> Ofrece crédito a tus clientes y recibe tu pago al instante.</p>
            </div>
            <div className="flex items-start">
              <svg className="w-7 h-7 mr-3 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              <p><span className="font-semibold">Crédito instantáneo para comprar:</span> Accede a una línea de crédito rotativa en minutos.</p>
            </div>
            <div className="flex items-start">
              <svg className="w-7 h-7 mr-3 text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
              <p><span className="font-semibold">Proceso 100% automatizado:</span> Olvídate del papeleo y las largas esperas.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer o elemento decorativo en la parte inferior */}
      <div className="text-center text-xs text-purple-300 z-10">
        <p>&copy; {new Date().getFullYear()} Neppi. Todos los derechos reservados.</p>
      </div>
    </div>
  );
};

export default MarketingSection;
