"use client";

import { useState } from "react";

// Define o tipo da propriedade recebida
interface ContadorProps {
  inicial: number;
}

export default function Contador({ inicial }: ContadorProps) {
  // Armazena o valor atual do contador
  const [contador, setContador] = useState(inicial);

  // Adiciona uma unidade ao contador
  function aumentar() {
    setContador((valorAtual) => valorAtual + 1);
  }

  // Retorna ao valor recebido inicialmente
  function reiniciar() {
    setContador(inicial);
  }

  return (
    <div className="my-6 flex flex-wrap items-center gap-5 rounded-xl bg-violet-100 p-6">

      {/* Mostra o valor atualizado do contador */}
      <strong
        className="text-lg text-ink"
        aria-live="polite"
      >
        Cliques: {contador}
      </strong>

      <button
        type="button"
        className="action"
        onClick={aumentar}
      >
        Somar 1
      </button>

      <button
        type="button"
        className="font-semibold text-brand underline underline-offset-4"
        onClick={reiniciar}
      >
        Reiniciar
      </button>

    </div>
  );
}