import { NavLink } from "react-router-dom";

// o NavLink passa o isActive para saber se é a rota atual
function classeLink({ isActive }) {
  return isActive
    ? "text-white font-bold border-b-2 border-white"
    : "text-blue-200 hover:text-white";
}

export default function NavBar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-blue-600 shadow z-10">
      <div className="max-w-4xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-2">
        <span className="text-white text-xl font-bold">Minha Loja</span>
        <div className="flex gap-6">
          {/* "end" faz o Home ficar ativo só em "/" */}
          <NavLink to="/" end className={classeLink}>
            Home
          </NavLink>
          <NavLink to="/listagem" className={classeLink}>
            Listagem
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
