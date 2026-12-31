import { LogOut, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Popup from "../../../shared/Popup";
import { detenerTiempoAPI } from "../../../services/tareasService";

export default function ProfileMenu() {
  const navigate = useNavigate();

  const cerrarSesion = async () => {
    const token = localStorage.getItem("token");
    const actividadActiva = localStorage.getItem("actividad_activa");

    if (token && actividadActiva) {
      try {
        await detenerTiempoAPI();
      } catch {
      }
    }

    localStorage.removeItem("token");
    localStorage.removeItem("access_token");
    localStorage.removeItem("usuario");
    localStorage.removeItem("actividad_activa");
    sessionStorage.clear();
    navigate("/login");
  };

  return (
    <Popup className="left-0 top-full mt-2">
      <button
        type="button"
        onClick={() => navigate("/app/perfil")}
        className="flex w-full cursor-pointer items-center gap-3 rounded-lg border-0 bg-transparent px-3 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 dark:text-steel-300 dark:hover:bg-steel-800 dark:hover:text-steel-100"
      >
        <User size={16} />
        <span>Ver mi perfil</span>
      </button>
      <button
        type="button"
        onClick={cerrarSesion}
        className="flex w-full cursor-pointer items-center gap-3 rounded-lg border-0 bg-transparent px-3 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 dark:text-steel-300 dark:hover:bg-steel-800 dark:hover:text-steel-100"
      >
        <LogOut size={16} />
        <span>Cerrar sesión</span>
      </button>
    </Popup>
  );
}
