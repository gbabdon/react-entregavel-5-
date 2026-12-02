import { useParams, Link } from "react-router-dom";
import produtos from "./produtos";

// Parte 3 - rota dinâmica /item/:id
export default function Detalhes() {
  const { id } = useParams(); // o id vem da URL como texto
  const produto = produtos.find((p) => p.id === Number(id));

  return (
    <div className="bg-white rounded p-4 shadow">
      <p className="text-sm text-gray-500 mb-3">ID na URL: {id}</p>

      {produto ? (
        <>
          <h1 className="text-2xl font-bold mb-2">{produto.nome}</h1>
          <p className="mb-2">{produto.descricao}</p>
          <p className="font-bold mb-4">R$ {produto.preco.toFixed(2)}</p>
        </>
      ) : (
        <p className="mb-4 text-red-600">Item não encontrado.</p>
      )}

      <Link to="/listagem" className="text-blue-600 hover:underline">
        ← Voltar para a listagem
      </Link>
    </div>
  );
}
