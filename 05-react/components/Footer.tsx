// Define o tipo da informação recebida pelo componente
interface FooterProps {
  autor: string;
}

export default function Footer({ autor }: FooterProps) {
  return (
    <footer className="border-t border-ink/15">
      <div className="wrap flex flex-wrap justify-between gap-2 py-6 text-sm text-slate-600">

        {/* Exibe o nome recebido através das props */}
        <span>FrontLab · {autor}</span>

        <span>Task 01 · Desenvolvimento Front-end</span>
      </div>
    </footer>
  );
}