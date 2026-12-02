import { Link } from "react-router-dom";
import produtos from "./produtos";

export default function Listagem() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Listagem</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {produtos.map((p) => (
          <Link
            key={p.id}
            to={"/item/" + p.id}
            className="bg-white rounded p-4 shadow hover:shadow-md"
          >
            <h2 className="font-bold">{p.nome}</h2>
            <p className="text-gray-600">R$ {p.preco.toFixed(2)}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
