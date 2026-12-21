export default function Camadas() {
  // Cores das três camadas da ilustração
  const cores = ["#c9f48b", "#aa97ff", "#5536cd"];

  return (
    <svg
      viewBox="0 0 420 310"
      aria-hidden="true"
      className="mx-auto w-full max-w-96"
    >
      {/* Cria o fundo com pequenos pontos */}
      <defs>
        <pattern
          id="dots"
          width="16"
          height="16"
          patternUnits="userSpaceOnUse"
        >
          <circle
            cx="3"
            cy="3"
            r="1.3"
            fill="#aca2d8"
          />
        </pattern>
      </defs>

      <rect
        width="420"
        height="310"
        fill="url(#dots)"
      />

      {/* Cria uma camada para cada cor da lista */}
      {cores.map((cor, index) => (
        <g
          key={cor}
          transform={`translate(210 ${217 - index * 65})`}
          stroke="#191932"
          strokeWidth="3"
          strokeLinejoin="round"
        >
          <path
            d="M-155 0V14L0 88L155 14V0"
            fill="#191932"
          />

          <path
            d="M-155 0L0 -74L155 0L0 74Z"
            fill={cor}
          />

          <path
            d="M-100 12L0 60L100 12"
            fill="none"
            opacity=".4"
          />
        </g>
      ))}

      {/* Símbolo de programação */}
      <path
        d="M180 75l-26 12 26 12m60-24 26 12-26 12m-13-33-34 42"
        stroke="white"
        strokeWidth="8"
        fill="none"
      />

      {/* Elementos decorativos */}
      <path
        d="M45 24v36M27 42h36m308 161v44m-22-22h44"
        stroke="#5536cd"
        strokeWidth="5"
      />
    </svg>
  );
}