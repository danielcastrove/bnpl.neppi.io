import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers"; // Importar el componente Providers

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Neppi",
  description: "Plataforma de crédito B2B",
  manifest: "/manifest.json", // Enlace al manifest.json
  // Añadir más meta tags para PWA si es necesario, por ejemplo, para iOS
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Neppi",
    // startUpImage: [], // Puedes añadir imágenes de inicio aquí
  },
  formatDetection: {
    telephone: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#8A2BE2", // Color del tema, coincide con el manifest
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="icon" href="https://neppi.io/assets/img/favicon.png" />
      </head>
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
