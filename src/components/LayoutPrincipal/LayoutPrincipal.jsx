import { Outlet } from "react-router-dom";
import Sidebar from "../Sidebar/Sidebar.jsx";
import { useUsuarioActual } from "../../hooks/useUsuarioActual";

export default function LayoutPrincipal() {
  const usuario = useUsuarioActual();

  return (
    <div className="flex h-screen w-full overflow-hidden bg-white text-neutral-900 dark:bg-steel-950 dark:text-steel-100">
      <Sidebar usuario={usuario} />
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <main className="min-h-0 flex-1 overflow-y-auto bg-white p-6 pt-10 scrollbar-none dark:bg-steel-850">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
