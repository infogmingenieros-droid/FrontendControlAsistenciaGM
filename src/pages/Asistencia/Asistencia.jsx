import { ArrowUUpLeft, CalendarBlank, Clock } from "@phosphor-icons/react";
import AlertaTardanza from "../../components/AlertaTardanza/AlertaTardanza";
import PageHeader from "../../shared/PageHeader";
import ModalJustificacion from "../MisJustificaciones/components/ModalJustificacion";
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
    <div className="mx-auto w-full max-w-7xl text-neutral-700 dark:text-steel-200">
      <PageHeader
        title="Mi asistencia"
        description="Registra tu jornada y revisa tus horas del día."
      />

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
          <div className="flex flex-col items-center rounded-xl border border-neutral-200 bg-white p-6 dark:border-steel-800 dark:bg-steel-900">
            <div className="mb-2 flex items-center gap-2 text-neutral-500 dark:text-steel-400">
              <Clock size={18} weight="regular" className="text-sky-500" />
              <span className="text-sm font-medium">Hora actual</span>
            </div>

            <div className="flex items-end gap-2 py-2">
              <strong className="text-3xl font-normal text-neutral-900 dark:text-steel-50 sm:text-4xl">
                {horaNumero}
              </strong>
              <span className="text-lg text-neutral-500 dark:text-steel-300">
                {horaPeriodo}
              </span>
            </div>

            {!esHoy && (
              <p className="mb-0 mt-2 text-center text-xs text-neutral-500 dark:text-steel-400">
                Solo puedes registrar acciones para hoy.
              </p>
            )}

            {faltaJustificada && (
              <div className="mt-4 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-emerald-800 dark:border-emerald-800 dark:bg-green-950 dark:text-steel-100">
                <strong className="block text-sm font-medium text-emerald-700 dark:text-green-300">
                  Falta justificada
                </strong>
                <span className="mt-0.5 block text-xs text-emerald-700 dark:text-green-200">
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
                        ? "cursor-not-allowed bg-neutral-100 text-neutral-400 dark:bg-steel-900 dark:text-steel-500"
                        : `cursor-pointer ${estilo}`
                    }`}
                  >
                    <Icono size={22} weight="regular" className="shrink-0" />
                    <span className="flex min-w-0 flex-col gap-0.5">
                      <span className="text-sm font-medium">{titulo}</span>
                      <span
                        className={`text-xs ${deshabilitado ? "text-neutral-400 dark:text-steel-500" : "text-white/90"}`}
                      >
                        {descripcion}
                      </span>
                    </span>
                  </button>
                );
              },
            )}
          </div>

          <div className="flex min-w-0 flex-1 flex-col overflow-hidden rounded-xl border border-neutral-200 bg-white dark:border-steel-800 dark:bg-steel-900">
            {!esHoy && (
              <div className="flex items-center justify-between gap-3 bg-neutral-50 px-5 py-2.5 text-sm text-neutral-600 dark:bg-steel-850 dark:text-steel-300">
                <span>
                  Viendo registros del {formatearFechaCorta(fechaVista)}
                </span>
                <button
                  type="button"
                  onClick={volverHoy}
                  className="inline-flex cursor-pointer items-center gap-1 border-0 bg-transparent text-sky-600 hover:underline dark:text-sky-400"
                >
                  <ArrowUUpLeft size={14} weight="regular" />
                  Volver a hoy
                </button>
              </div>
            )}

            <div className="flex min-h-14 items-center justify-between gap-3 border-b border-neutral-200 px-5 py-3 dark:border-steel-800">
              <h2 className="m-0 text-sm font-medium text-neutral-900 dark:text-steel-100">
                {esHoy
                  ? "Registros del día"
                  : `Registros del ${formatearFechaCorta(fechaVista)}`}
              </h2>

              <div className="relative inline-flex">
                <button
                  type="button"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border-0 bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900 dark:bg-steel-850 dark:text-steel-300 dark:hover:bg-steel-800 dark:hover:text-steel-100"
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
                <div className="flex h-44 items-center justify-center px-6 text-sm text-neutral-500 dark:text-steel-400">
                  Cargando registros...
                </div>
              ) : registrosFechaVista.length === 0 ? (
                <div className="flex h-44 flex-col items-center justify-center gap-2 px-6 text-center text-neutral-500 dark:text-steel-400">
                  <Clock
                    size={32}
                    weight="regular"
                    className="text-neutral-400 dark:text-steel-600"
                  />
                  <span className="text-sm">
                    Aún no has registrado ninguna acción
                  </span>
                </div>
              ) : (
                <>
                  <table className="hidden w-full border-collapse text-left md:table">
                    <thead>
                      <tr className="bg-neutral-50 text-xs text-neutral-500 dark:bg-steel-850 dark:text-steel-400">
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
                          className="border-t border-neutral-200 text-sm text-neutral-800 dark:border-steel-800 dark:text-steel-100"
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
                          <td className="px-5 py-4 font-medium text-sky-600 dark:text-sky-400">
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
                        className="rounded-lg border border-neutral-200 bg-neutral-50 p-3.5 dark:border-steel-800 dark:bg-steel-850"
                      >
                        <div className="mb-2.5 border-b border-neutral-200 pb-2 text-sm font-medium text-neutral-900 dark:border-steel-800 dark:text-steel-100">
                          {esHoy
                            ? `Bloque ${idx + 1}`
                            : formatearFechaCorta(fechaVista)}
                        </div>
                        <div className="flex flex-col gap-2 text-sm">
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-neutral-500 dark:text-steel-400">
                              Entrada
                            </span>
                            <span className="text-neutral-800 dark:text-steel-100">
                              {formatearHora(bloque.entrada?.hora)}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-neutral-500 dark:text-steel-400">
                              Inicio break
                            </span>
                            <span className="text-neutral-800 dark:text-steel-100">
                              {formatearHora(bloque.breakInicio?.hora)}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-neutral-500 dark:text-steel-400">
                              Fin break
                            </span>
                            <span className="text-neutral-800 dark:text-steel-100">
                              {formatearHora(bloque.breakFin?.hora)}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-neutral-500 dark:text-steel-400">
                              Duración
                            </span>
                            <span className="font-medium text-sky-600 dark:text-sky-400">
                              {formatearDuracion(
                                bloque.breakInicio?.hora,
                                bloque.breakFin?.hora,
                              )}
                            </span>
                          </div>
                          <div className="flex items-center justify-between gap-3">
                            <span className="text-neutral-500 dark:text-steel-400">
                              Salida
                            </span>
                            <span className="text-neutral-800 dark:text-steel-100">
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
          justificacionEditando={modalJustificacion.justificacionEditando}
          onCerrar={cerrarJustificacion}
          onEnviada={alEnviarJustificacion}
        />
      )}
    </div>
  );
}

export default Asistencia;
