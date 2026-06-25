import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "La Pica del Nacho",
  description: "Menú digital y pedidos rápidos por WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={inter.className}>
        <div className="max-w-md mx-auto min-h-screen shadow-2xl bg-neutral-900 border-x border-neutral-800 relative pb-24">
          {children}
        </div>
      </body>
    </html>
  );
}
