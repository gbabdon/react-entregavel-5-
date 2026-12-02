import { Routes, Route } from "react-router-dom";
import Layout from "./Layout";
import Home from "./Home";
import Listagem from "./Listagem";
import Detalhes from "./Detalhes";

export default function App() {
  return (
    <Routes>
      {/* Layout é a rota pai, as outras aparecem dentro do <Outlet /> dele */}
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="listagem" element={<Listagem />} />
        <Route path="item/:id" element={<Detalhes />} />
      </Route>
    </Routes>
  );
}
