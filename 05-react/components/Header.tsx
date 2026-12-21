"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Lista com os caminhos e nomes das páginas
const links = [
  { nome: "Início", caminho: "/" },
  { nome: "TypeScript", caminho: "/typescript" },
  { nome: "React + Vite", caminho: "/react-vite" },
  { nome: "Next.js", caminho: "/nextjs" },
];

export default function Header() {
  // Identifica a página que o usuário está acessando
  const caminhoAtual = usePathname();

  return (
    <header className="border-b border-ink/15">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-5">

        {/* Logo do site */}
        <Link
          href="/"
          className="flex items-center gap-2 text-2xl font-black tracking-tight"
        >
          <span
            className="rounded-lg bg-brand px-2 py-1 font-mono text-lg text-white"
            aria-hidden="true"
          >
            &lt;/&gt;
          </span>

          FrontLab
        </Link>

        {/* Menu de navegação */}
        <nav
          aria-label="Navegação principal"
          className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold sm:gap-x-8"
        >
          {/* Percorre a lista e cria um link para cada página */}
          {links.map((link) => (
            <Link
              key={link.caminho}
              href={link.caminho}
              aria-current={
                caminhoAtual === link.caminho ? "page" : undefined
              }
              className={`py-1 transition-colors hover:text-brand ${
                caminhoAtual === link.caminho
                  ? "text-brand underline underline-offset-8"
                  : "text-ink"
              }`}
            >
              {link.nome}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}