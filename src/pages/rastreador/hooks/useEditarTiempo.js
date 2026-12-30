import { useState } from "react";
import toast from "react-hot-toast";
import { editarTiempoAdmin } from "../../../services/tareasService";
import { toLocalInput } from "../utils/formato";

export function useEditarTiempo(registro, onGuardado, onCerrar) {
  const [inicio, setInicio] = useState(() => toLocalInput(registro.horaInicio));
  const [fin, setFin] = useState(() => toLocalInput(registro.horaFin));
  const [descripcion, setDescripcion] = useState(registro.actividad || "");
  const [motivo, setMotivo] = useState("");
  const [guardando, setGuardando] = useState(false);

  const guardar = async (evento) => {
    evento.preventDefault();

    if (motivo.trim().length < 10) {
      toast.error("El motivo debe tener al menos 10 caracteres");
      return;
    }

    if (new Date(fin) <= new Date(inicio)) {
      toast.error("La hora de fin debe ser mayor que la de inicio");
      return;
    }

    if (
      !window.confirm(
        "¿Confirmas la edición? Quedará registrada en auditoría.",
      )
    ) {
      return;
    }

    setGuardando(true);
    try {
      await editarTiempoAdmin(registro.id, {
        inicio: `${inicio}:00-05:00`,
        fin: `${fin}:00-05:00`,
        descripcion,
        motivo,
      });
      toast.success("Registro actualizado");
      onGuardado();
      onCerrar();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setGuardando(false);
    }
  };

  return {
    inicio,
    setInicio,
    fin,
    setFin,
    descripcion,
    setDescripcion,
    motivo,
    setMotivo,
    guardando,
    guardar,
  };
}
