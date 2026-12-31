import { GearSix, LockKey, PencilSimple } from "@phosphor-icons/react";
import ModalInicioRastreo from "../ModalInicioRastreo/ModalInicioRastreo";
import { useProgresoHoras } from "./hooks/useProgresoHoras";
import {
  duracion,
  formatearFecha,
  punto,
  reloj,
} from "./utils/progresoHorasUtils";

const Barra = ({ valor, meta, color }) => {
  const progreso =
    meta > 0 ? Math.min(100, Math.max(0, (valor / meta) * 100)) : 0;
  return (
    <div className="h-2 overflow-hidden rounded-full bg-neutral-200 dark:bg-steel-800">
      <div
        className={`h-full rounded-full ${color}`}
        style={{ width: `${progreso}%` }}
      />
    </div>
  );
};

const ProgresoHoras = (props) => {
  const {
    error,
    horas,
    minutos,
    editando,
    inicioRastreo,
    cargandoInicioRastreo,
    modalInicioRastreo,
    setModalInicioRastreo,
    horasRef,
    alConfigurarInicioRastreo,
    activoReloj,
    minutosHoy,
    minutosBreak,
    minutosSemana,
    minutosMetaSemana,
    metaMinutos,
    cumpleMeta,
    colorHoy,
    progresoHoy,
    progresoSemana,
    breakPorcentaje,
    progresoAntesBreak,
    progresoDespuesBreak,
    breakOffset,
    progresoDespuesOffset,
    pendientesSemana,
    iniciarEdicion,
    confirmar,
    alCambiarHoras,
    alCambiarMinutos,
    completarCampo,
    ticksSemanales,
    ticksDiarios,
    horaInicioBreak,
    bloqueadoPorTurno,
  } = useProgresoHoras(props);

  return (
    <section className="flex h-full w-full flex-col rounded-xl border border-neutral-200 bg-white p-5 text-neutral-700 dark:border-steel-800 dark:bg-steel-900 dark:text-steel-200">
      <header className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-4 dark:border-steel-800">
        <h2 className="m-0 text-base font-medium text-neutral-900 dark:text-steel-50">
          Mi progreso de horas
        </h2>

        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs text-neutral-500 dark:text-steel-400">Meta diaria</span>
          <div className="flex items-center gap-2">
            <label className="flex items-center gap-1">
              <span className="block w-10">
                <input
                  ref={horasRef}
                  type="text"
                  inputMode="numeric"
                  value={horas}
                  disabled={!editando || bloqueadoPorTurno}
                  onChange={(evento) => alCambiarHoras(evento.target.value)}
                  onBlur={() => completarCampo(horas, "horas", 12)}
                  className="campo h-8 px-1 text-center font-medium"
                />
              </span>
              <span className="text-xs text-neutral-500 dark:text-steel-500">h</span>
            </label>
            <label className="flex items-center gap-1">
              <span className="block w-10">
                <input
                  type="text"
                  inputMode="numeric"
                  value={minutos}
                  disabled={!editando || bloqueadoPorTurno}
                  onChange={(evento) => alCambiarMinutos(evento.target.value)}
                  onBlur={() => completarCampo(minutos, "minutos", 59)}
                  className="campo h-8 px-1 text-center font-medium"
                />
              </span>
              <span className="text-xs text-neutral-500 dark:text-steel-500">m</span>
            </label>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={iniciarEdicion}
            disabled={editando || bloqueadoPorTurno}
            className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-700 disabled:cursor-not-allowed disabled:opacity-50 dark:border-steel-700 dark:bg-steel-850 dark:text-steel-200"
          >
            {bloqueadoPorTurno ? (
              <LockKey size={16} />
            ) : (
              <PencilSimple size={16} />
            )}
            Editar
          </button>
          <button
            type="button"
            disabled={!editando || bloqueadoPorTurno}
            onClick={confirmar}
            className="inline-flex items-center rounded-lg border border-sky-200 bg-sky-50 px-3 py-2 text-sm text-sky-700 disabled:cursor-not-allowed disabled:opacity-50 dark:border-sky-700 dark:bg-sky-900 dark:text-sky-100"
          >
            Confirmar
          </button>
        </div>
      </header>

      {error && (
        <div className="mb-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600 dark:border-red-900 dark:bg-red-950 dark:text-red-300">
          {error}
        </div>
      )}

      <div className="flex flex-1 flex-col justify-between gap-4">
        <div className="mx-auto w-full max-w-xs">
          <svg viewBox="0 0 420 420" className="block h-auto w-full">
            <g stroke="rgba(148,163,184,0.35)" strokeWidth="1">
              {ticksSemanales.map((tick) => (
                <g key={tick.hora}>
                  <line
                    x1={tick.interior.x}
                    y1={tick.interior.y}
                    x2={tick.exterior.x}
                    y2={tick.exterior.y}
                  />
                  {tick.hora > 0 && (
                    <text
                      x={tick.etiqueta.x}
                      y={tick.etiqueta.y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="fill-neutral-500 dark:fill-steel-400"
                      fontSize="10"
                      stroke="none"
                    >
                      {tick.hora}
                    </text>
                  )}
                </g>
              ))}
              {(() => {
                const limite = punto(0, 190);
                return (
                  <text
                    x={limite.x}
                    y={limite.y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="fill-neutral-500 dark:fill-steel-400"
                    fontSize="10"
                    stroke="none"
                  >
                    40
                  </text>
                );
              })()}
            </g>

            <g stroke="rgba(148,163,184,0.25)" strokeWidth="1">
              {ticksDiarios.map((tick) => (
                <g key={tick.hora}>
                  <line
                    x1={tick.exterior.x}
                    y1={tick.exterior.y}
                    x2={tick.interior.x}
                    y2={tick.interior.y}
                  />
                  {tick.hora > 0 && tick.mostrarNumero && (
                    <text
                      x={tick.etiqueta.x}
                      y={tick.etiqueta.y}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="fill-neutral-500 dark:fill-steel-400"
                      fontSize="10"
                      stroke="none"
                    >
                      {tick.hora}
                    </text>
                  )}
                </g>
              ))}
              {(() => {
                const limite = punto(0, 110);
                const texto =
                  metaMinutos % 60
                    ? `${Math.floor(metaMinutos / 60)}:${String(metaMinutos % 60).padStart(2, "0")}`
                    : String(metaMinutos / 60);
                return (
                  <text
                    x={limite.x}
                    y={limite.y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="fill-neutral-500 dark:fill-steel-400"
                    fontSize="10"
                    stroke="none"
                  >
                    {texto}
                  </text>
                );
              })()}
            </g>

            <circle
              cx="210"
              cy="210"
              r="160"
              fill="none"
              stroke="rgba(148,163,184,0.2)"
              strokeWidth="12"
            />
            <circle
              cx="210"
              cy="210"
              r="160"
              fill="none"
              stroke="#818cf8"
              strokeWidth="12"
              strokeLinecap="round"
              pathLength="100"
              strokeDasharray={`${progresoSemana} ${100 - progresoSemana}`}
              transform="rotate(-90 210 210)"

            />
            <circle
              cx="210"
              cy="210"
              r="139"
              fill="none"
              stroke="rgba(148,163,184,0.2)"
              strokeWidth="22"
            />

            {minutosBreak > 0 ? (
              <>
                <circle
                  cx="210"
                  cy="210"
                  r="139"
                  fill="none"
                  stroke={colorHoy}
                  strokeWidth="22"
                  strokeLinecap="round"
                  pathLength="100"
                  strokeDasharray={`${progresoAntesBreak} ${100 - progresoAntesBreak}`}
                  transform="rotate(-90 210 210)"
    
                />
                <circle
                  cx="210"
                  cy="210"
                  r="139"
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="22"
                  strokeLinecap="round"
                  pathLength="100"
                  strokeDasharray={`${breakPorcentaje} ${100 - breakPorcentaje}`}
                  strokeDashoffset={breakOffset}
                  transform="rotate(-90 210 210)"
    
                />
                {progresoDespuesBreak > 0 && (
                  <circle
                    cx="210"
                    cy="210"
                    r="139"
                    fill="none"
                    stroke={colorHoy}
                    strokeWidth="22"
                    strokeLinecap="round"
                    pathLength="100"
                    strokeDasharray={`${progresoDespuesBreak} ${100 - progresoDespuesBreak}`}
                    strokeDashoffset={progresoDespuesOffset}
                    transform="rotate(-90 210 210)"

                  />
                )}
              </>
            ) : (
              <circle
                cx="210"
                cy="210"
                r="139"
                fill="none"
                stroke={colorHoy}
                strokeWidth="22"
                strokeLinecap="round"
                pathLength="100"
                strokeDasharray={`${progresoHoy} ${100 - progresoHoy}`}
                transform="rotate(-90 210 210)"
  
              />
            )}

            {minutosHoy > 0 &&
              (() => {
                const puntaReloj = punto(Math.min(360, progresoHoy * 3.6), 139);
                return (
                  <circle
                    cx={puntaReloj.x}
                    cy={puntaReloj.y}
                    r="12"
                    fill={colorHoy}
                    stroke="#1f2933"
                    strokeWidth="3"

                  />
                );
              })()}

            <g>
              <text
                x="210"
                y="190"
                textAnchor="middle"
                className="fill-neutral-500 dark:fill-steel-400"
                fontSize="11"
              >
                HORAS HOY
              </text>
              <text
                x="210"
                y="225"
                textAnchor="middle"
                className="fill-neutral-900 dark:fill-steel-50"
                fontSize="32"
                fontWeight="600"
                
              >
                {reloj(minutosHoy)}
              </text>
              <text
                x="210"
                y="250"
                textAnchor="middle"
                className="fill-neutral-500 dark:fill-steel-400"
                fontSize="12"
              >
                {cumpleMeta ? "Meta cumplida" : `Meta ${duracion(metaMinutos)}`}
              </text>
            </g>
          </svg>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              className={`inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
                inicioRastreo.configurado
                  ? "border-neutral-200 bg-white text-neutral-600 dark:border-steel-700 dark:bg-steel-850 dark:text-steel-300"
                  : "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-800 dark:bg-steel-850 dark:text-sky-200"
              } disabled:cursor-not-allowed disabled:opacity-60`}
              onClick={() => setModalInicioRastreo(true)}
              disabled={cargandoInicioRastreo || inicioRastreo.configurado}
            >
              {inicioRastreo.configurado ? (
                <LockKey size={16} />
              ) : (
                <GearSix size={16} />
              )}
              <span>Configurar Inicio de Rastreo</span>
            </button>
            {inicioRastreo.fecha && (
              <span className="text-xs text-neutral-500 dark:text-steel-400">
                Desde {formatearFecha(inicioRastreo.fecha)}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-2 text-sm text-neutral-600 dark:text-steel-300">
            <span
              className={`inline-block h-2 w-2 rounded-full ${activoReloj ? "bg-emerald-400" : "bg-neutral-400 dark:bg-steel-500"}`}
            />
            <span>
              {activoReloj
                ? `Reloj activo desde las ${horaInicioBreak ? reloj(horaInicioBreak) : "00:00"}`
                : "Reloj detenido"}
            </span>
          </div>

          <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-3 dark:border-steel-800 dark:bg-steel-850">
            <div className="mb-2 flex items-center justify-between gap-3 text-sm">
              <span className="text-neutral-600 dark:text-steel-300">Hoy</span>
              <strong className="font-medium text-neutral-900 dark:text-steel-100">
                {duracion(minutosHoy)} / {duracion(metaMinutos)}
              </strong>
            </div>
            <Barra
              valor={minutosHoy}
              meta={metaMinutos}
              color={cumpleMeta ? "bg-emerald-400" : "bg-sky-400"}
            />
          </div>

          <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-3 dark:border-steel-800 dark:bg-steel-850">
            <div className="mb-2 flex items-center justify-between gap-3 text-sm">
              <span className="text-neutral-600 dark:text-steel-300">Semana</span>
              <strong className="font-medium text-neutral-900 dark:text-steel-100">
                {duracion(minutosSemana)} / {duracion(minutosMetaSemana)}
              </strong>
            </div>
            <Barra
              valor={minutosSemana}
              meta={minutosMetaSemana}
              color="bg-indigo-400"
            />
          </div>

          <div className="flex flex-wrap gap-3 text-xs text-neutral-500 dark:text-steel-400">
            <span className="inline-flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-sky-400" />
              Trabajo diario
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-amber-400" />
              Break ({duracion(minutosBreak)})
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-indigo-400" />
              Semana
            </span>
          </div>

          {pendientesSemana > 0 && (
            <div className="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-2 text-sm text-neutral-600 dark:border-steel-800 dark:bg-steel-850 dark:text-steel-300">
              Te faltan {duracion(pendientesSemana)} para completar la semana
            </div>
          )}
        </div>
      </div>

      {modalInicioRastreo && (
        <ModalInicioRastreo
          abierto
          fechaActual={inicioRastreo.fecha}
          onCerrar={() => setModalInicioRastreo(false)}
          onGuardado={alConfigurarInicioRastreo}
        />
      )}
    </section>
  );
};

export default ProgresoHoras;
