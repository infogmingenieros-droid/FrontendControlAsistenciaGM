import { Outlet } from "react-router-dom";
import Navbar from "../Navbar/Navbar.jsx";
import Sidebar from "../Sidebar/Sidebar.jsx";
import { useUsuarioActual } from "../../hooks/useUsuarioActual";

export default function LayoutPrincipal() {
  const usuario = useUsuarioActual();

  return (
    <div className="flex h-screen w-full overflow-hidden bg-steel-850 text-steel-100">
      <Sidebar usuario={usuario} />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <Navbar usuario={usuario} />
        <main className="min-h-0 flex-1 overflow-y-auto bg-steel-850 p-6 scrollbar-none">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
