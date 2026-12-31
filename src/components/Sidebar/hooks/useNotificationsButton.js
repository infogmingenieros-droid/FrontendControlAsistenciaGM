import { useNavigate } from "react-router-dom";
import { useJustificaciones } from "../../../hooks/useJustificaciones";

export function useNotificationsButton() {
  const navigate = useNavigate();
  const { pendientes } = useJustificaciones({ fuente: null, conContador: true });
  const hayPendientes = Number(pendientes) > 0;
  const abrir = () => navigate("/app/justificaciones");

  return { hayPendientes, abrir };
}
