import { Bell } from "lucide-react";
import { useNotificationsButton } from "../hooks/useNotificationsButton";

export default function NotificationsButton() {
  const { hayPendientes, abrir } = useNotificationsButton();

  return (
    <button
      type="button"
      onClick={abrir}
      className="accion relative"
      title="Justificaciones"
    >
      <Bell size={18} />
      {hayPendientes && (
        <span className="absolute right-1.5 top-1 h-2 w-2 rounded-full bg-emerald-500" />
      )}
    </button>
  );
}
