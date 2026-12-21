import type { Metadata } from "next";
import "./globals.css";

import Header from "../components/Header";
import Footer from "../components/Footer";

// Informações exibidas na aba do navegador
export const metadata: Metadata = {
  title: "FrontLab | Guia de Front-end",
  description:
    "Aprenda TypeScript, React com Vite e Next.js com exemplos interativos.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="flex min-h-screen flex-col">

        {/* Cabeçalho compartilhado entre as páginas */}
        <Header />

        {/* O conteúdo muda de acordo com a rota acessada */}
        <main className="flex-1">
          {children}
        </main>

        {/* Envia o nome do autor através de uma prop */}
        <Footer autor="Lucas Latuf" />

      </body>
    </html>
  );
}