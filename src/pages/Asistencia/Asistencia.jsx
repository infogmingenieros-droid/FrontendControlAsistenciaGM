import { ArrowUUpLeft, CalendarBlank, Clock } from "@phosphor-icons/react";
import AlertaTardanza from "../../components/AlertaTardanza/AlertaTardanza";
import ModalJustificacion from "../../components/ModalJustificacion/ModalJustificacion";
import ProgresoHoras from "../../components/ProgresoHoras/ProgresoHoras";
import { useAsistencia } from "./hooks/useAsistencia";
import {
  ACCIONES,
  agruparBloques,
  formatearDuracion,
  formatearFechaCorta,
  formatearHora,
  validarAccion,
} from "./utils/asistenciaUtils";

function Asistencia() {
  const {
    registrosHoy,
    resumenHoras,
    justificacionFaltaFechaVista,
    registrosFechaVista,
    fechaVista,
    horaActual,
    cargando,
    alertaTardanza,
    setAlertaTardanza,
    modalJustificacion,
    accionEnProceso,
    inputFechaRef,
    justificaciones,
    esHoy,
    estadoHoy,
    faltaJustificada,
    registrar,
    recargarResumenHoras,
    abrirCalendario,
    cambiarFecha,
    volverHoy,
    abrirJustificacionTardanza,
    cerrarJustificacion,
    alEnviarJustificacion,
    intentoSiguiente,
  } = useAsistencia();

  const bloques = agruparBloques(registrosFechaVista);

  const [horaNumero, horaPeriodo] = horaActual
    .toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    })
    .split(" ");

  return (
    <div className="mx-auto max-w-7xl w-full text-steel-200">
      <div className="mb-5 flex flex-col gap-0.5">
        <h1 className="m-0 text-2xl font-medium text-steel-50">
          Mi asistencia
        </h1>
      </div>

      {alertaTardanza && (
        <AlertaTardanza
          estado={alertaTardanza.estado}
          minutosTarde={alertaTardanza.minutosTarde}
          horario={alertaTardanza.horario}
          horaMarcada={alertaTardanza.horaMarcada}
          onJustificar={abrirJustificacionTardanza}
          onCerrar={() => setAlertaTardanza(null)}
        />
      )}

      <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-4">
          <div className="rounded-xl bg-steel-900 p-6 flex flex-col items-center">
            <div className="mb-2 flex items-center gap-2 text-steel-400">
              <Clock size={18} weight="regular" className="text-sky-500" />
              <span className="text-sm font-medium">Hora actual</span>
            </div>

            <div className="flex items-end gap-2 py-2">
              <strong className="text-3xl font-normal text-steel-50 sm:text-4xl">
                {horaNumero}
              </strong>
              <span className="text-lg text-steel-300">{horaPeriodo}</span>
            </div>

            {!esHoy && (
              <p className="mt-2 mb-0 text-center text-xs text-steel-400">
                Solo puedes registrar acciones para hoy.
              </p>
            )}

            {faltaJustificada && (
              <div className="mt-4 rounded-lg bg-green-950 p-3 text-steel-100">
                <strong className="block text-sm font-medium text-green-300">
                  Falta justificada
                </strong>
                <span className="mt-0.5 block text-xs text-green-200">
                  {justificacionFaltaFechaVista?.asunto ||
                    justificacionFaltaFechaVista?.mensaje ||
                    "Falta programada aprobada"}
                </span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {ACCIONES.map(
              ({ tipo, titulo, descripcion, icono: Icono, estilo }) => {
                const habilitado =
                  esHoy && validarAccion(tipo, registrosHoy, estadoHoy);
                const deshabilitado =
                  !habilitado ||
                  accionEnProceso ||
                  cargando ||
                  faltaJustificada;
                return (
                  <button
                    key={tipo}
                    type="button"
                    disabled={deshabilitado}
                    onClick={() => registrar(tipo)}
                    className={`flex min-h-20 items-center gap-3 rounded-lg p-3.5 text-left ${
                      deshabilitado
                        ? "cursor-not-allowed bg-steel-900 text-steel-500"
                        : `cursor-pointer ${estilo}`
                    }`}
                  >
                    <Icono size={22} weight="regular" className="shrink-0" />
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="text-sm font-medium">{titulo}</span>
                      <span
                        className={`text-xs ${deshabilitado ? "text-steel-500" : "text-steel-100"}`}
                      >
                        {descripcion}
                      </span>
                    </span>
                  </button>
                );
              },
            )}
          </div>

          <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl bg-steel-900">
            {!esHoy && (
              <div className="flex items-center justify-between gap-3 bg-steel-850 px-5 py-2.5 text-sm text-steel-300">
                <span>
                  Viendo registros del {formatearFechaCorta(fechaVista)}
                </span>
                <button
                  type="button"
                  onClick={volverHoy}
                  className="inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent text-sky-400 hover:underline"
                >
                  <ArrowUUpLeft size={14} weight="regular" />
                  Volver a hoy
                </button>
              </div>
            )}

            <div className="flex min-h-14 items-center justify-between gap-3 border-b border-steel-800 px-5 py-3">
              <h2 className="m-0 text-sm font-medium text-steel-100">
                {esHoy
                  ? "Registros del día"
                  : `Registros del ${formatearFechaCorta(fechaVista)}`}
              </h2>

              <div className="relative inline-flex">
                <button
                  type="button"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border-0 bg-steel-850 text-steel-300 hover:bg-steel-800 hover:text-steel-100"
                  onClick={abrirCalendario}
                >
                  <CalendarBlank size={16} weight="regular" />
                </button>
                <input
                  ref={inputFechaRef}
                  type="date"
                  value={fechaVista}
                  onChange={cambiarFecha}
                  className="pointer-events-none absolute bottom-0 left-0 h-px w-px opacity-0"
                />
              </div>
            </div>

            <div className="flex-1 overflow-x-auto">
              {cargando && esHoy ? (
                <div className="flex h-44 items-center justify-center px-6 text-sm text-steel-400">
                  Cargando registros...
                </div>
              ) : registrosFechaVista.length === 0 ? (
                <div className="flex h-44 flex-col items-center justify-center gap-2 px-6 text-center text-steel-400">
                  <Clock
                    size={32}
                    weight="regular"
                    className="text-steel-600"
                  />
                  <span className="text-sm">
                    Aún no has registrado ninguna acción
                  </span>
                </div>
              ) : (
                <>
                  <table className="hidden w-full border-collapse text-left md:table">
                    <thead>
                      <tr className="bg-steel-850 text-xs text-steel-400">
                        <th className="px-5 py-2.5 font-medium">Entrada</th>
                        <th className="px-5 py-2.5 font-medium">
                          Inicio break
                        </th>
                        <th className="px-5 py-2.5 font-medium">Fin break</th>
                        <th className="px-5 py-2.5 font-medium">Duración</th>
                        <th className="px-5 py-2.5 font-medium">Salida</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bloques.map((bloque, idx) => (
                        <tr
                          key={bloque.entrada?.id || idx}
                          className="border-t border-steel-800 text-sm text-steel-100"
                        >
                          <td className="px-5 py-4">
                            {formatearHora(bloque.entrada?.hora)}
                          </td>
                          <td className="px-5 py-4">
                            {formatearHora(bloque.breakInicio?.hora)}
                          </td>
                          <td className="px-5 py-4">
                            {formatearHora(bloque.breakFin?.hora)}
                          </td>
                          <td className="px-5 py-4 font-medium text-sky-400">
                            {formatearDuracion(
                              bloque.breakInicio?.hora,
                              bloque.breakFin?.hora,
                            )}
                          </td>
                          <td className="px-5 py-4">
                            {formatearHora(bloque.salida?.hora)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>

                  <div className="flex flex-col gap-2 p-4 md:hidden">
                    {bloques.map((bloque, idx) => (
                      <div
                        key={bloque.entrada?.id || idx}
                        className="rounded-lg bg-steel-850 p-3.5"
                      >
                        <div className="mb-2.5 border-b border-steel-800 pb-2 text-sm font-medium text-steel-100">
                          {esHoy
                            ? `Bloque ${idx + 1}`
                            : formatearFechaCorta(fechaVista)}
                        </div>
                        <div className="flex flex-col gap-2 text-sm">
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-steel-400">Entrada</span>
                            <span className="text-steel-100">
                              {formatearHora(bloque.entrada?.hora)}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-steel-400">Inicio break</span>
                            <span className="text-steel-100">
                              {formatearHora(bloque.breakInicio?.hora)}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-steel-400">Fin break</span>
                            <span className="text-steel-100">
                              {formatearHora(bloque.breakFin?.hora)}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-steel-400">Duración</span>
                            <span className="font-medium text-sky-400">
                              {formatearDuracion(
                                bloque.breakInicio?.hora,
                                bloque.breakFin?.hora,
                              )}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-steel-400">Salida</span>
                            <span className="text-steel-100">
                              {formatearHora(bloque.salida?.hora)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex min-w-0 flex-col">
          <ProgresoHoras
            estado={estadoHoy}
            datos={resumenHoras}
            registros={registrosHoy}
            horaActual={horaActual}
            onInicioRastreoConfigurado={recargarResumenHoras}
          />
        </div>
      </div>

      {modalJustificacion && (
        <ModalJustificacion
          abierto={Boolean(modalJustificacion)}
          motivoInicial={modalJustificacion.motivo}
          fechaInicial={modalJustificacion.fecha}
          minutosTarde={modalJustificacion.minutosTarde}
          intentoNumero={modalJustificacion.intentoNumero || intentoSiguiente}
          justificacionEditando={modalJustificacion.justificacionEditando}
          justificaciones={justificaciones}
          onCerrar={cerrarJustificacion}
          onEnviada={alEnviarJustificacion}
        />
      )}
    </div>
  );
}

export default Asistencia;
