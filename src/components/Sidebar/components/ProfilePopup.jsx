import { LogOut, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Popup from "../../../shared/Popup";
import { detenerTiempoAPI } from "../../../services/tareasService";
import { detenerHeartbeatGlobal } from "../../../hooks/useHeartbeatAsistencia";

export default function ProfileMenu() {
  const navigate = useNavigate();

  const cerrarSesion = async () => {
    const token = localStorage.getItem("token");
    const actividadActiva = localStorage.getItem("actividad_activa");

    if (token && actividadActiva) {
      try {
        await detenerTiempoAPI();
      } catch {
        undefined;
      }
    }

    detenerHeartbeatGlobal({ limpiarSesion: true });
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
        className="badge"
      >
        <User size={14} />
        <span>Ver mi perfil</span>
      </button>
      <button type="button" onClick={cerrarSesion} className="badge">
        <LogOut size={14} />
        <span>Cerrar sesión</span>
      </button>
    </Popup>
  );
}
