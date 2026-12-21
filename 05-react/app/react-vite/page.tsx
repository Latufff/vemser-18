import Link from "next/link";

export default function ReactVitePage() {
  return (
    <article className="lesson">

      <span className="tag">
        02 / 03 · React + Vite
      </span>

      <h1>Como o React chega à tela?</h1>

      <p>
        O React é uma biblioteca JavaScript desenvolvida inicialmente
        pelo Facebook, atual Meta, utilizada para a construção de
        interfaces de usuário.
      </p>

      <p>
        Uma de suas principais características é a componentização,
        que permite dividir uma interface em partes menores e
        reutilizáveis.
      </p>

      <h2>O que é o Vite?</h2>

      <p>
        O Vite é uma ferramenta de desenvolvimento criada por Evan You,
        responsável por facilitar a criação, execução e preparação
        de projetos Front-end para produção.
      </p>

      <p>
        Ele oferece um servidor de desenvolvimento com atualização
        rápida da interface durante as alterações no código.
      </p>

      <h2>Criando um projeto React com Vite</h2>

      <p>
        Para criar um projeto separado utilizando React e TypeScript
        com Vite, podemos executar os seguintes comandos.
      </p>

      <pre>
        <code>{`npm create vite@latest meu-projeto -- --template react-ts

cd meu-projeto

npm install

npm run dev`}</code>
      </pre>

      <h2>Estrutura de arquivos</h2>

      <pre>
        <code>{`meu-projeto/
├── public/
├── src/
│   ├── assets/
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts`}</code>
      </pre>

      <ul className="list-disc space-y-4 pl-6">
        <li>
          <strong>public/</strong> — Armazena arquivos estáticos.
        </li>

        <li>
          <strong>src/</strong> — Contém o código principal da aplicação.
        </li>

        <li>
          <strong>App.tsx</strong> — Componente principal da interface.
        </li>

        <li>
          <strong>main.tsx</strong> — Ponto de entrada da aplicação.
        </li>

        <li>
          <strong>index.html</strong> — Documento HTML inicial.
        </li>

        <li>
          <strong>package.json</strong> — Informações, dependências
          e comandos do projeto.
        </li>

        <li>
          <strong>vite.config.ts</strong> — Configurações do Vite.
        </li>
      </ul>

      <h2>React DOM</h2>

      <p>
        O DOM, Document Object Model, é a representação dos elementos
        de uma página HTML que permite sua manipulação através do
        JavaScript.
      </p>

      <p>
        O React DOM é responsável pela integração entre os componentes
        React e os elementos do navegador.
      </p>

      <p>
        No arquivo index.html, normalmente encontramos um elemento
        que serve como raiz da aplicação.
      </p>

      <pre>
        <code>{`<div id="root"></div>`}</code>
      </pre>

      <p>
        Através do arquivo main.tsx, podemos utilizar o React DOM
        para renderizar o componente principal dentro desse elemento.
      </p>

      <pre>
        <code>{`import { createRoot } from "react-dom/client";
import App from "./App";

const elemento = document.getElementById("root");

if (elemento) {
  createRoot(elemento).render(<App />);
}`}</code>
      </pre>

      <h2>React Router</h2>

      <p>
        O React Router é uma biblioteca utilizada para gerenciar
        a navegação entre diferentes páginas de uma aplicação React.
      </p>

      {/* Informações solicitadas na atividade */}
      <div className="my-6 rounded-xl border border-slate-200 bg-white p-6">

        <p>
          <strong>Nome:</strong> React Router
        </p>

        <p>
          <strong>Versão pesquisada:</strong> 8.5.5
        </p>

        <p>
          <strong>Criadores:</strong> Michael Jackson e Ryan Florence
        </p>

        <p>
          <strong>Projeto responsável:</strong> Remix Run
        </p>

        <p>
          <strong>Aplicação:</strong> Gerenciamento de rotas e
          navegação em aplicações React.
        </p>

      </div>

      <h2>Instalação do React Router</h2>

      <pre>
        <code>npm install react-router@8.5.5</code>
      </pre>

      <h2>Exemplo de utilização</h2>

      <pre>
        <code>{`import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router";

export default function App() {
  return (
    <BrowserRouter>

      <Link to="/">Início</Link>
      <Link to="/sobre">Sobre</Link>

      <Routes>
        <Route
          path="/"
          element={<h1>Início</h1>}
        />

        <Route
          path="/sobre"
          element={<h1>Sobre</h1>}
        />
      </Routes>

    </BrowserRouter>
  );
}`}</code>
      </pre>

      <p>
        Nesse exemplo, o usuário consegue navegar entre as páginas
        Início e Sobre sem precisar recarregar completamente o navegador.
      </p>

      <h2>Principais componentes</h2>

      <ul className="list-disc space-y-3 pl-6">
        <li>
          <strong>BrowserRouter</strong> — Gerencia a navegação
          utilizando o histórico do navegador.
        </li>

        <li>
          <strong>Routes</strong> — Agrupa as rotas disponíveis.
        </li>

        <li>
          <strong>Route</strong> — Define o caminho e o componente
          que será exibido.
        </li>

        <li>
          <strong>Link</strong> — Permite a navegação entre as rotas.
        </li>
      </ul>

      <h2>Referências</h2>

      <ul className="space-y-2">
        <li>
          <a
            href="https://react.dev/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentação oficial do React
          </a>
        </li>

        <li>
          <a
            href="https://vite.dev/guide/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentação oficial do Vite
          </a>
        </li>

        <li>
          <a
            href="https://react.dev/reference/react-dom/client/createRoot"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentação do React DOM
          </a>
        </li>

        <li>
          <a
            href="https://reactrouter.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentação do React Router
          </a>
        </li>
      </ul>

      <div className="mt-10 flex flex-wrap justify-between gap-4 border-t border-slate-300 pt-6">

        <Link href="/typescript">
          ← TypeScript
        </Link>

        <Link href="/nextjs">
          Próximo capítulo · Next.js →
        </Link>

      </div>

    </article>
  );
}