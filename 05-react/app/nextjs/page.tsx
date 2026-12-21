import Link from "next/link";
import Contador from "../../components/Contador";

export default function NextJsPage() {
  return (
    <article className="lesson">
      <span className="tag">03 / 03 · Next.js</span>

      <h1>Quem monta a página?</h1>

      <p>
        O Next.js é um framework baseado em React, desenvolvido pela Vercel, que
        oferece recursos para a criação de aplicações web.
      </p>

      <p>
        Entre suas principais funcionalidades estão o gerenciamento de rotas por
        arquivos, renderização no servidor, otimização de imagens e geração de
        páginas estáticas.
      </p>

      <h2>Estrutura do Next.js</h2>

      <pre>
        <code>{`meu-projeto/
├── app/
│   ├── page.tsx
│   ├── layout.tsx
│   ├── globals.css
│   └── sobre/
│       └── page.tsx
├── components/
│   ├── Header.tsx
│   └── Footer.tsx
├── public/
├── package.json
└── next.config.ts`}</code>
      </pre>

      <ul className="list-disc space-y-3 pl-6">
        <li>
          <strong>app/</strong> — Organiza as páginas e rotas.
        </li>

        <li>
          <strong>page.tsx</strong> — Define o conteúdo de uma página.
        </li>

        <li>
          <strong>layout.tsx</strong> — Define uma estrutura compartilhada entre
          páginas.
        </li>

        <li>
          <strong>globals.css</strong> — Armazena estilos globais.
        </li>

        <li>
          <strong>components/</strong> — Armazena componentes reutilizáveis.
        </li>

        <li>
          <strong>public/</strong> — Armazena arquivos estáticos.
        </li>
      </ul>

      <h2>App Router</h2>

      <p>
        O App Router é um sistema de roteamento introduzido no Next.js 13 que
        utiliza a estrutura de pastas do diretório app para organizar as rotas
        da aplicação.
      </p>

      <p>
        Cada pasta representa um segmento da URL, enquanto o arquivo page.tsx
        define o conteúdo da página.
      </p>

      <pre>
        <code>{`app/
├── page.tsx
├── typescript/
│   └── page.tsx
├── react-vite/
│   └── page.tsx
└── nextjs/
    └── page.tsx`}</code>
      </pre>

      <p>
        Essa é a mesma estrutura utilizada no desenvolvimento deste projeto.
      </p>

      {/* Tabela com os caminhos das páginas */}
      <div className="my-6 overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-left text-sm">
          <thead className="bg-ink text-white">
            <tr>
              <th scope="col" className="p-4">
                Arquivo
              </th>
              <th scope="col" className="p-4">
                Rota
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-200 bg-white">
            <tr>
              <td className="p-4">app/page.tsx</td>
              <td className="p-4">/</td>
            </tr>

            <tr>
              <td className="p-4">app/typescript/page.tsx</td>
              <td className="p-4">/typescript</td>
            </tr>

            <tr>
              <td className="p-4">app/react-vite/page.tsx</td>
              <td className="p-4">/react-vite</td>
            </tr>

            <tr>
              <td className="p-4">app/nextjs/page.tsx</td>
              <td className="p-4">/nextjs</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Pages Router</h2>

      <p>
        O Pages Router é o sistema de roteamento tradicional do Next.js,
        responsável por criar rotas a partir dos arquivos presentes na pasta
        pages.
      </p>

      <p>
        Cada arquivo representa uma página da aplicação. O arquivo index.tsx
        representa a rota inicial.
      </p>

      <pre>
        <code>{`pages/
├── index.tsx
├── sobre.tsx
├── contato.tsx
└── produtos.tsx`}</code>
      </pre>

      <p>
        Nesse exemplo, seriam criadas as rotas /, /sobre, /contato e /produtos.
      </p>

      <h2>App Router x Pages Router</h2>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-violet-200 bg-violet-100 p-5">
          <h3 className="mb-4 text-xl font-bold text-brand">App Router</h3>

          <ul className="list-disc space-y-2 pl-5 text-base">
            <li>Utiliza a pasta app.</li>
            <li>Rotas organizadas por pastas.</li>
            <li>Utiliza page.tsx e layout.tsx.</li>
            <li>Suporte a Server Components.</li>
            <li>Permite layouts aninhados.</li>
          </ul>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="mb-4 text-xl font-bold text-ink">Pages Router</h3>

          <ul className="list-disc space-y-2 pl-5 text-base">
            <li>Utiliza a pasta pages.</li>
            <li>Rotas baseadas nos arquivos.</li>
            <li>Utiliza index.tsx e _app.tsx.</li>
            <li>Suporte a SSR e geração estática.</li>
            <li>Modelo tradicional de roteamento.</li>
          </ul>
        </div>
      </div>

      <h2>Server Components</h2>

      <p>
        Server Components são componentes executados no servidor, durante a
        geração da aplicação ou durante uma requisição.
      </p>

      <p>
        No App Router, os componentes são Server Components por padrão e podem
        realizar operações como consultas a bancos de dados e consumo de APIs no
        servidor.
      </p>

      <pre>
        <code>{`export default function Pagina() {
  return (
    <h1>Componente de servidor</h1>
  );
}`}</code>
      </pre>

      <h2>Client Components</h2>

      <p>
        Client Components são utilizados quando precisamos adicionar
        interatividade à aplicação, como eventos de clique, manipulação de
        estados e acesso aos recursos do navegador.
      </p>

      <p>
        Para definir um Client Component, utilizamos a diretiva
        <code>&quot;use client&quot;</code> no início do arquivo.
      </p>

      <pre>
        <code>{`"use client";

import { useState } from "react";

export default function Contador() {
  const [valor, setValor] = useState(0);

  return (
    <button onClick={() => setValor(valor + 1)}>
      Cliques: {valor}
    </button>
  );
}`}</code>
      </pre>

      <h2>Exemplo interativo</h2>

      <p>
        Clique no botão abaixo para visualizar o funcionamento de um Client
        Component utilizando o useState.
      </p>

      {/* Envia o valor inicial para o componente contador */}
      <Contador inicial={0} />

      <p>
        A página atual é um Server Component que envia o valor inicial através
        de uma prop para o componente Contador.
      </p>

      <p>
        O Contador é um Client Component responsável por atualizar o valor
        exibido a cada interação do usuário.
      </p>

      <h2>Referências</h2>

      <ul className="space-y-2">
        <li>
          <a
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentação oficial do Next.js
          </a>
        </li>

        <li>
          <a
            href="https://nextjs.org/docs/app"
            target="_blank"
            rel="noopener noreferrer"
          >
            App Router
          </a>
        </li>

        <li>
          <a
            href="https://nextjs.org/docs/pages"
            target="_blank"
            rel="noopener noreferrer"
          >
            Pages Router
          </a>
        </li>

        <li>
          <a
            href="https://nextjs.org/docs/app/getting-started/server-and-client-components"
            target="_blank"
            rel="noopener noreferrer"
          >
            Server e Client Components
          </a>
        </li>
      </ul>

      <div className="mt-10 flex flex-wrap justify-between gap-4 border-t border-slate-300 pt-6">
        <Link href="/react-vite">← React + Vite</Link>

        <Link href="/">Voltar ao início →</Link>
      </div>
    </article>
  );
}
