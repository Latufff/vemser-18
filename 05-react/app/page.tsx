import Link from "next/link";
import Camadas from "../components/Camadas";

// Informações utilizadas para criar os cards da página inicial
const temas = [
  {
    titulo: "TypeScript",
    caminho: "/typescript",
    descricao:
      "Compare o código tipado com o JavaScript que chega ao navegador.",
    icone: "TS",
    cor: "bg-sky-200",
  },
  {
    titulo: "React + Vite",
    caminho: "/react-vite",
    descricao:
      "Siga o caminho do HTML até o primeiro componente e conheça as rotas.",
    icone: "⚛",
    cor: "bg-lime-200",
  },
  {
    titulo: "Next.js",
    caminho: "/nextjs",
    descricao:
      "Explore os dois roteadores e veja onde cada componente executa.",
    icone: "N",
    cor: "bg-violet-200",
  },
];

export default function Home() {
  return (
    <div className="wrap pb-14">

      {/* Apresentação inicial do site */}
      <section className="grid items-center gap-6 py-12 md:grid-cols-[1.45fr_1fr] md:py-16">

        <div>
          <p className="tag">
            Guia de estudos / Front-end
          </p>

          <h1 className="mt-5 text-5xl leading-[1.03] font-bold tracking-[-0.055em] sm:text-7xl">
            Do código
            <br />
            <span className="text-brand">à tela.</span>
          </h1>

          <p className="my-6 max-w-md text-lg text-slate-600">
            Como um arquivo TypeScript vira uma página interativa?
            Descubra em três capítulos curtos.
          </p>

          <Link
            href="/typescript"
            className="action inline-block"
          >
            Começar pelo TypeScript →
          </Link>
        </div>

        {/* Ilustração da página inicial */}
        <Camadas />
      </section>

      {/* Seção dos conteúdos disponíveis */}
      <section>
        <h2 className="mb-5 text-2xl font-bold tracking-tight">
          Explore os capítulos
        </h2>

        <div className="grid gap-4 md:grid-cols-3">

          {/* Cria os cards usando as informações do array */}
          {temas.map((tema, index) => (
            <Link
              href={tema.caminho}
              key={tema.caminho}
              className="rounded-2xl border border-ink/20 bg-white p-6 transition-all hover:-translate-y-1 hover:border-brand hover:shadow-md"
            >
              <div className="mb-5 flex items-center justify-between">

                <span
                  aria-hidden="true"
                  className={`grid size-11 place-items-center rounded-xl text-xl font-bold ${tema.cor}`}
                >
                  {tema.icone}
                </span>

                <span className="tag">
                  0{index + 1} ↗
                </span>
              </div>

              <h3 className="mb-2 text-2xl font-bold">
                {tema.titulo}
              </h3>

              <p className="text-slate-600">
                {tema.descricao}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}