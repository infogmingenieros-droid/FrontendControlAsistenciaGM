import { FilePlus, NoteBlank, PencilSimple } from "@phosphor-icons/react";

const TEXTO_TIPO = {
  TARDANZA: "Tardanza",
  FALTA: "Falta",
  OLVIDO_MARCAR: "Olvidó marcar",
  Otro: "Otro",
};

const TEXTO_ESTADO = {
  PENDIENTE: "Pendiente",
  ACEPTADA: "Aceptada",
  RECHAZADA: "Rechazada",
};

function fechaLocalIso(fecha = new Date()) {
  const anio = fecha.getFullYear();
  const mes = String(fecha.getMonth() + 1).padStart(2, "0");
  const dia = String(fecha.getDate()).padStart(2, "0");
  return `${anio}-${mes}-${dia}`;
}

function normalizarTipo(tipo) {
  const mapa = {
    FALTA: "Falta",
    Falta: "Falta",
    TARDANZA: "Tardanza",
    Tardanza: "Tardanza",
    OLVIDO_MARCAR: "Olvidó marcar",
    "Olvidó marcar": "Olvidó marcar",
    OTRO: "Otro",
    Otro: "Otro",
  };
  return mapa[tipo] || tipo;
}

function formatearFecha(fechaIso) {
  if (!fechaIso) return "--";
  const [anio, mes, dia] = String(fechaIso).slice(0, 10).split("-");
  if (!anio || !mes || !dia) return String(fechaIso);
  return `${dia}/${mes}/${anio}`;
}

function textoTipo(justificacion) {
  const nombre = TEXTO_TIPO[justificacion.tipo] || "Justificación";
  const minutos = justificacion.minutos_tarde;
  if (justificacion.tipo !== "TARDANZA" || minutos === null || minutos === undefined) return nombre;
  return `${nombre} - ${minutos} min`;
}

function ListaMisJustificaciones({
  justificaciones = [],
  cargando = false,
  error = "",
  onJustificarFalta,
  onEditarJustificacion,
}) {
  const lista = Array.isArray(justificaciones) ? justificaciones : [];
  const historial = [...lista].sort((a, b) => String(b.fecha || "").localeCompare(String(a.fecha || "")));
  const hoyIso = fechaLocalIso();
  const intentosFaltaHoy = lista.filter(
    (j) => String(j.fecha || "").slice(0, 10) === hoyIso && normalizarTipo(j.tipo) === "Falta"
  ).length;
  const limiteIntentosAlcanzado = intentosFaltaHoy >= 2;

  return (
    <div className="w-full">
      <div className="mb-4 flex flex-col gap-3 border border-slate-700 bg-slate-900 p-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="m-0 text-lg font-semibold text-white">Mis justificaciones</h2>
          <p className="mt-1 text-sm text-slate-400">Revisa el estado de las tardanzas, faltas y olvidos que enviaste.</p>
        </div>

        <button
          type="button"
          className="inline-flex items-center gap-2 self-start border border-sky-700 bg-sky-700 px-4 py-2 text-sm font-medium text-white hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
          onClick={onJustificarFalta}
          disabled={limiteIntentosAlcanzado}
        >
          <FilePlus size={17} weight="bold" />
          Justificar una falta
        </button>
      </div>

      {limiteIntentosAlcanzado && (
        <p className="mb-3 border border-amber-700 bg-amber-950/40 px-3 py-2 text-sm text-amber-200">
          Has alcanzado el límite de intentos para justificar faltas hoy.
        </p>
      )}

      {error && (
        <p className="mb-3 border border-red-700 bg-red-950/40 px-3 py-2 text-sm text-red-300">{error}</p>
      )}

      <div className="overflow-hidden border border-slate-700 bg-slate-900">
        {cargando ? (
          <p className="px-4 py-10 text-center text-sm text-slate-400">Cargando tus justificaciones...</p>
        ) : historial.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 px-4 py-12 text-slate-400">
            <NoteBlank size={34} />
            <span className="text-sm">No hay justificaciones registradas.</span>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-full border-collapse text-left">
              <thead>
                <tr className="bg-slate-800 text-xs uppercase tracking-wide text-slate-400">
                  <th className="px-4 py-3 font-semibold">Fecha</th>
                  <th className="px-4 py-3 font-semibold">Tipo</th>
                  <th className="px-4 py-3 font-semibold">Asunto</th>
                  <th className="px-4 py-3 font-semibold">Estado</th>
                  <th className="px-4 py-3 font-semibold">Comentario del admin</th>
                  <th className="px-4 py-3 font-semibold">Acciones</th>
                </tr>
              </thead>
              <tbody>
                {historial.map((justificacion) => {
                  const estado = justificacion.estado || "PENDIENTE";
                  const editable =
                    estado === "PENDIENTE" &&
                    String(justificacion.fecha || "").slice(0, 10) === hoyIso;

                  return (
                    <tr key={justificacion.id} className="border-t border-slate-700 text-sm text-slate-200">
                      <td className="px-4 py-3 text-white">{formatearFecha(justificacion.fecha)}</td>
                      <td className="px-4 py-3">{textoTipo(justificacion)}</td>
                      <td className="px-4 py-3">{justificacion.asunto || "Sin asunto"}</td>
                      <td className="px-4 py-3">{TEXTO_ESTADO[estado] || estado}</td>
                      <td className="px-4 py-3 text-slate-300">
                        {estado === "PENDIENTE"
                          ? "En revisión"
                          : justificacion.comentario_admin?.trim() || "Sin comentario"}
                      </td>
                      <td className="px-4 py-3">
                        {editable && (
                          <button
                            type="button"
                            className="inline-flex items-center gap-1 border border-slate-600 px-2 py-1 text-xs text-slate-200 hover:border-sky-400 hover:text-sky-400"
                            onClick={() => onEditarJustificacion?.(justificacion)}
                          >
                            <PencilSimple size={15} weight="bold" />
                            Editar
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default ListaMisJustificaciones;
