import { Outlet } from "react-router-dom";
import NavBar from "./NavBar";

export default function Layout() {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      <NavBar />

      {/* padding em cima para o conteúdo não ficar atrás da navbar fixa */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 pt-32 sm:pt-24 pb-8">
        <Outlet />
      </main>

      <footer className="bg-gray-800 text-gray-300 text-center text-sm py-3">
        Atividade de React Router
      </footer>
    </div>
  );
}
