import Link from "next/link";
import Exemplo from "../../components/Exemplo";

export default function TypeScriptPage() {
  // Exemplos utilizados para demonstrar a transpilação
  const codigoTS = `function somar(a: number, b: number): number {
  return a + b;
}

console.log(somar(2, 3));`;

  const codigoJS = `function somar(a, b) {
  return a + b;
}

console.log(somar(2, 3));`;

  return (
    <article className="lesson">

      <span className="tag">
        01 / 03 · TypeScript
      </span>

      <h1>Para onde vão os tipos?</h1>

      <p>
        O TypeScript é uma linguagem desenvolvida pela Microsoft
        que adiciona recursos de tipagem estática ao JavaScript.
      </p>

      <p>
        Sua principal finalidade é facilitar o desenvolvimento
        de aplicações, permitindo identificar determinados erros
        durante a escrita do código.
      </p>

      <h2>O que é transpilação?</h2>

      <p>
        A transpilação é o processo de transformação de um código
        escrito em uma linguagem para outra linguagem de nível
        semelhante.
      </p>

      <p>
        No caso do TypeScript, o código é convertido para JavaScript,
        permitindo sua execução nos navegadores.
      </p>

      <h2>Como funciona esse processo?</h2>

      <ol className="list-decimal space-y-3 pl-6">
        <li>O desenvolvedor escreve o código em TypeScript.</li>

        <li>O compilador pode verificar os tipos utilizados.</li>

        <li>As anotações de tipos são removidas.</li>

        <li>O código JavaScript é gerado.</li>

        <li>O navegador executa o JavaScript.</li>
      </ol>

      <h2>Exemplo de transpilação</h2>

      <p>
        Clique no botão abaixo para visualizar a diferença entre
        os dois códigos.
      </p>

      {/* Envia os dois exemplos através das props */}
      <Exemplo ts={codigoTS} js={codigoJS} />

      <p>
        Podemos observar que as declarações de tipo number foram
        removidas durante a conversão, mantendo a lógica da função
        e o resultado da operação.
      </p>

      <div className="my-6 rounded-xl border border-lime-300 bg-lime-100 p-5">
        <strong>Resultado da execução</strong>
        <p className="mt-2 mb-0 font-mono">5</p>
      </div>

      <h2>Como realizar a transpilação?</h2>

      <p>
        Para instalar o compilador TypeScript em um projeto,
        podemos utilizar o seguinte comando.
      </p>

      <pre>
        <code>npm install -D typescript</code>
      </pre>

      <p>
        Depois de criar um arquivo chamado exemplo.ts,
        podemos realizar a conversão.
      </p>

      <pre>
        <code>npx tsc exemplo.ts</code>
      </pre>

      <p>
        Esse comando gera um arquivo chamado exemplo.js,
        que pode ser executado com o Node.js.
      </p>

      <pre>
        <code>node exemplo.js</code>
      </pre>

      <h2>Vantagens do TypeScript</h2>

      <ul className="list-disc space-y-2 pl-6">
        <li>Identificação antecipada de erros de tipagem.</li>
        <li>Melhor organização do código.</li>
        <li>Facilidade na manutenção de aplicações.</li>
        <li>Melhor suporte ao preenchimento automático.</li>
        <li>Maior clareza na definição de funções e objetos.</li>
      </ul>

      <h2>Referências</h2>

      <p>
        <a
          href="https://www.typescriptlang.org/docs/handbook/2/basic-types.html"
          target="_blank"
          rel="noopener noreferrer"
        >
          Documentação oficial do TypeScript
        </a>
      </p>

      {/* Navegação para o próximo conteúdo */}
      <div className="mt-10 border-t border-slate-300 pt-6">
        <Link href="/react-vite">
          Próximo capítulo · React + Vite →
        </Link>
      </div>

    </article>
  );
}