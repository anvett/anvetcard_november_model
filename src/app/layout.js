import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import { Oswald } from "next/font/google";

export const metadata = {
  title: "Torque Taller • Solución Automotriz",
  description:
    "Taller mecánico especializado en mantenimiento preventivo y correctivo de vehículos multimarcas. Más de 12 años brindando calidad y rapidez a tu servicio.",
  keywords:
    "mecánica automotriz, taller en Cumbayá, mantenimiento de autos, reparación de frenos, abc de motor, rastreo satelital, Torque Taller, autos, diagnóstico electrónico",
  authors: [{ name: "Torque Taller" }],
  robots: "index, follow",
  openGraph: {
    title: "Torque Taller • Solución Automotriz",
    description:
      "Calidad y rapidez a tu servicio. Mecánica general, mantenimiento preventivo y diagnóstico electrónico en Cumbayá.",
    url: "https://torque.anvetcard.com",
    images: [
      {
        url: "https://torque.anvetcard.com/assets/images/shared.png",
        alt: "Torque Taller - Solución Automotriz",
        width: 1200,
        height: 630,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Torque Taller • Solución Automotriz",
    description:
      "Mecánica automotriz, mantenimiento preventivo y reparación de vehículos en Cumbayá. Calidad y rapidez a tu servicio.",
    images: ["https://torque.anvetcard.com/assets/images/shared.png"],
  },
  icons: {
    icon: "/assets/icons/favicon.ico",
    shortcut: "/assets/icons/favicon.ico",
    apple: "/assets/icons/favicon.ico",
  },
  manifest: "/site.webmanifest",
};

export const viewport = {
  width: "device-width",
  initialScale: 1.0,
};

const oswald = Oswald({
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export default function RootLayout({ children }) {
  const menuConfig = [
    { label: "Inicio", href: "#inicio" },
    { label: "Servicios", href: "#services" },
    { label: "Galería", href: "#galeria" },
  ];

  const footerLinks = [...menuConfig];

  return (
    <html lang="es">
      <body
        suppressHydrationWarning
        className={`${oswald.className} min-h-screen flex flex-col bg-primary text-light`}
      >
        <Navbar
          // 🎨 Estilos generales
          bgColor="bg-light"
          textColor="text-primary"
          borderColor="border-secondary"
          // 🖼️ Logo
          logoSrc="/assets/images/logo.jpg"
          // 📋 Menú
          menuItems={menuConfig}
          // 🅰️ Estilos de texto
          linkTextSize="text-size-2"
          navTextSize="text-size-4"
          // 📱 Mobile (menú)
          mobileMenuBg="bg-primary"
          mobileMenuTextColor="text-light"
          mobileIconColor="text-light"
          mobileIconSize="w-10 h-10"
          customMobileIcon={
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-8 h-8 text-primary shadow-md shadow-primary"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          }
        />

        <main>{children}</main>

        <Footer
          // 🎨 Estilos visuales
          bgColor="bg-light"
          bgSecondColor="bg-dark"
          textColor="text-primary font-semibold"
          borderColor="border-secondary"
          // 🔗 Enlaces del menú
          footerLinks={[
            { label: "Inicio", href: "#inicio" },
            { label: "Galería", href: "#galeria" },
            { label: "Servicios", href: "#services" },
          ]}
          linkTextSize="text-size-1"
          // 🖼️ Logo
          footerLogo="/assets/images/logo.jpg"
          // © Copyright
          copyrightText="© 2025 Anvetcorp SAS. Todos los derechos reservados."
          copyrightColor="text-light"
          copyrightSize="text-size-2"
        />
      </body>
    </html>
  );
}
