import MarketingSection from "@/components/auth/MarketingSection";
import LoginForm from "@/components/auth/LoginForm";

/**
 * @page Home
 * @description Página principal de inicio de sesión que presenta un diseño de dos columnas.
 * @returns {JSX.Element}
 */
export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 grid grid-cols-1 lg:grid-cols-2">
      {/* Columna de Marketing (visible en pantallas grandes) */}
      <MarketingSection />

      {/* Columna del Formulario de Inicio de Sesión */}
      <div className="flex items-center justify-center w-full h-full">
        <LoginForm />
      </div>
    </main>
  );
}