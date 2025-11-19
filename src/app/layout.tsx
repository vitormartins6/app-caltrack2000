import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/custom/navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "CalTrack - Rastreador de Calorias Premium",
  description: "Controle suas calorias com estilo tech minimalista",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${inter.variable} font-inter antialiased bg-[#0D0D0D] text-white`}>
        <Navbar />
        <main className="pb-20 md:pb-0 md:pt-20">
          {children}
        </main>
      </body>
    </html>
  );
}
