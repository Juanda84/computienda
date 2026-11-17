import type { Metadata } from "next";
import { Footer, Header } from "@/components/site";
import { Motion } from "@/components/motion";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Computienda Empresas | Tecnología y soporte TI para empresas en Colombia", template: "%s | Computienda Empresas" },
  description: "Equipos, infraestructura, redes, seguridad y soporte TI para empresas en Colombia y Latinoamérica. Desde Pereira acompañamos tu operación en todo el país. Habla con un especialista de Computienda.",
  icons: { icon: "/favicon.png", shortcut: "/favicon.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="es"><body><Motion /><Header />{children}<Footer /></body></html>;
}
