import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-3">Bem-vindo à Minha Loja</h1>
      <p className="mb-4 text-gray-700">
        Esse é um app de várias páginas feito com React Router. A página não
        recarrega quando você troca de rota.
      </p>
      <Link
        to="/listagem"
        className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
      >
        Ver produtos
      </Link>
    </div>
  );
}
