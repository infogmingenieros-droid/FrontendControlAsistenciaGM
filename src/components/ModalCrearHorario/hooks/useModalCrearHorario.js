import { useMemo, useState } from "react";
import toast from "react-hot-toast";
import { guardarMiHorario } from "../../../services/horarioService";

export const DIAS_SEMANA = [
  { numero: 1, nombre: "Lun", completo: "Lunes" },
  { numero: 2, nombre: "Mar", completo: "Martes" },
  { numero: 3, nombre: "Mié", completo: "Miércoles" },
  { numero: 4, nombre: "Jue", completo: "Jueves" },
  { numero: 5, nombre: "Vie", completo: "Viernes" },
  { numero: 6, nombre: "Sáb", completo: "Sábado" },
  { numero: 7, nombre: "Dom", completo: "Domingo" },
];

export const HORAS = Array.from({ length: 17 }, (_, indice) => indice + 6);

export function useModalCrearHorario({ horario, onClose, onSaved }) {
  const [seleccion, setSeleccion] = useState(() => {
    const inicial = {};
    (horario?.bloques || []).forEach((bloque) => {
      inicial[`${bloque.dia_semana}-${bloque.hora_inicio}`] = true;
    });
    return inicial;
  });
  const [guardando, setGuardando] = useState(false);

  const titulo = horario?.bloques?.length ? "Editar Horario" : "Crear Horario";

  const horasPorDia = useMemo(() => {
    const totales = {};
    DIAS_SEMANA.forEach((dia) => {
      totales[dia.numero] = HORAS.reduce(
        (total, hora) => total + (seleccion[`${dia.numero}-${hora}`] ? 1 : 0),
        0,
      );
    });
    return totales;
  }, [seleccion]);

  const totalSemanal = useMemo(
    () => Object.values(horasPorDia).reduce((total, horas) => total + horas, 0),
    [horasPorDia],
  );

  const alternarCelda = (dia, hora) => {
    const clave = `${dia}-${hora}`;
    setSeleccion((actual) => ({ ...actual, [clave]: !actual[clave] }));
  };

  const guardar = async () => {
    const bloques = DIAS_SEMANA.flatMap((dia) =>
      HORAS.filter((hora) => seleccion[`${dia.numero}-${hora}`]).map(
        (hora) => ({
          dia_semana: dia.numero,
          hora_inicio: hora,
        }),
      ),
    );

    if (!bloques.length) {
      toast.error("Marca al menos una hora para guardar tu horario.");
      return;
    }

    setGuardando(true);
    try {
      await guardarMiHorario(bloques);
      toast.success("Horario guardado");
      onClose?.();
      try {
        await onSaved?.();
      } catch (error) {
        toast.error(
          error.message || "El horario se guardó, pero no se pudo recargar.",
        );
      }
    } catch (error) {
      const detalle = error.response?.data?.detail;
      toast.error(
        typeof detalle === "string" && detalle.trim()
          ? detalle
          : error.message || "No se pudo guardar el horario.",
      );
    } finally {
      setGuardando(false);
    }
  };

  return {
    titulo,
    seleccion,
    guardando,
    horasPorDia,
    totalSemanal,
    alternarCelda,
    guardar,
  };
}
