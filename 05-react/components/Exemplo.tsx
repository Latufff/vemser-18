"use client";

import { useState } from "react";

// Define os códigos que serão recebidos pelo componente
interface ExemploProps {
  ts: string;
  js: string;
}

export default function Exemplo({ ts, js }: ExemploProps) {
  // Controla qual código está sendo exibido
  const [mostrarJs, setMostrarJs] = useState(false);

  // Inverte o valor sempre que o botão for pressionado
  function alterarCodigo() {
    setMostrarJs(!mostrarJs);
  }

  return (
    <div className="my-6">

      <div className="flex flex-wrap items-center justify-between gap-4">

        <button
          type="button"
          className="action"
          onClick={alterarCodigo}
        >
          {mostrarJs
            ? "Voltar ao TypeScript"
            : "Ver JavaScript gerado"}
        </button>

        <span className="tag">
          {mostrarJs ? "JavaScript" : "TypeScript"}
        </span>

      </div>

      {/* Exibe o código de acordo com o estado atual */}
      <div aria-live="polite">
        <pre>
          <code>{mostrarJs ? js : ts}</code>
        </pre>
      </div>

    </div>
  );
}