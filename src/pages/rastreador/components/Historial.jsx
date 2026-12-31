import { History, MoreVertical, Pencil, Play, Trash2 } from "lucide-react";
import EmptyState from "../../../shared/EmptyState";
import {
  colorProyecto,
  formatearHora,
  formatoTiempo,
} from "../utils/formato";

function AccionesRegistro({
  registro,
  esAdmin,
  menuAbierto,
  onContinuar,
  onEditar,
  onSolicitarEliminar,
  onAlternarMenu,
  onCerrarMenu,
}) {
  const abierto = menuAbierto === registro.id;

  return (
    <div className="relative flex shrink-0 items-center gap-1">
      <button
        type="button"
        onClick={() => onContinuar(registro)}
        title="Continuar registro"
        className="accion"
      >
        <Play size={16} />
      </button>

      {esAdmin && (
        <button
          type="button"
          onClick={() => onEditar(registro)}
          title="Editar tiempo"
          className="accion"
        >
          <Pencil size={16} />
        </button>
      )}

      <button
        type="button"
        onClick={() => onAlternarMenu(registro.id)}
        title="Más opciones"
        className="accion"
      >
        <MoreVertical size={16} />
      </button>

      {abierto && (
        <>
          <div className="fixed inset-0 z-20" onClick={onCerrarMenu} />
          <div className="absolute right-0 top-full z-30 mt-1 w-36 rounded-lg border border-neutral-200 bg-white p-1 dark:border-steel-700 dark:bg-steel-900">
            <button
              type="button"
              onClick={() => onSolicitarEliminar(registro.id)}
              className="flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs font-medium text-neutral-600 hover:bg-neutral-100 hover:text-red-600 dark:text-steel-300 dark:hover:bg-steel-850 dark:hover:text-red-400"
            >
              <Trash2 size={16} />
              Eliminar
            </button>
          </div>
        </>
      )}
    </div>
  );
}

function RegistroFila({
  registro,
  esAdmin,
  menuAbierto,
  onContinuar,
  onEditar,
  onSolicitarEliminar,
  onAlternarMenu,
  onCerrarMenu,
}) {
  const color = colorProyecto(registro.proyecto?.color);
  const etiquetas = registro.etiquetas || [];
  const visibles = etiquetas.slice(0, 4);
  const restantes = etiquetas.slice(4);

  const acciones = (
    <AccionesRegistro
      registro={registro}
      esAdmin={esAdmin}
      menuAbierto={menuAbierto}
      onContinuar={onContinuar}
      onEditar={onEditar}
      onSolicitarEliminar={onSolicitarEliminar}
      onAlternarMenu={onAlternarMenu}
      onCerrarMenu={onCerrarMenu}
    />
  );

  return (
    <div className="flex flex-col gap-2 px-4 py-3 last:rounded-b-xl hover:bg-neutral-50 dark:hover:bg-steel-850 md:flex-row md:items-center md:gap-4">
      <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col gap-0.5">
          <p className="truncate text-sm font-medium text-neutral-900 dark:text-steel-50">
            {registro.actividad}
          </p>
          <div className="flex min-w-0 items-center gap-1.5 text-xs">
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${color.punto}`}
            />
            <span
              className={`truncate ${color.texto}`}
              title={registro.proyecto?.nombre || "Sin proyecto"}
            >
              {registro.proyecto?.nombre || "Sin proyecto"}
            </span>
            {registro.tarea && (
              <>
                <span className="shrink-0 text-neutral-400 dark:text-steel-600">·</span>
                <span
                  className="truncate text-neutral-500 dark:text-steel-400"
                  title={registro.tarea.nombre}
                >
                  {registro.tarea.nombre}
                </span>
              </>
            )}
          </div>
        </div>
        <div className="md:hidden">{acciones}</div>
      </div>

      {visibles.length > 0 && (
        <div className="hidden shrink-0 flex-wrap items-center gap-1 lg:flex lg:w-44">
          {visibles.map((etiqueta) => (
            <span
              key={etiqueta.id}
              title={etiqueta.nombre}
              className="inline-flex max-w-28 items-center rounded-md border border-neutral-200 bg-neutral-100 px-2 py-0.5 text-xs text-neutral-700 dark:border-steel-700 dark:bg-steel-850 dark:text-steel-300"
            >
              <span className="truncate">{etiqueta.nombre}</span>
            </span>
          ))}
          {restantes.length > 0 && (
            <span
              title={restantes.map((etiqueta) => etiqueta.nombre).join(", ")}
              className="inline-flex items-center rounded-md border border-neutral-200 bg-neutral-100 px-2 py-0.5 text-xs font-medium text-neutral-700 dark:border-steel-700 dark:bg-steel-850 dark:text-steel-300"
            >
              +{restantes.length}
            </span>
          )}
        </div>
      )}

      <div className="flex items-center justify-between gap-4 md:contents">
        <span className="text-xs text-neutral-500 dark:text-steel-400 md:w-24 md:shrink-0">
          {formatearHora(registro.horaInicio)} -{" "}
          {formatearHora(registro.horaFin)}
        </span>
        <span className="font-mono text-sm font-medium text-neutral-900 dark:text-steel-50 md:w-20 md:shrink-0 md:text-right">
          {formatoTiempo(registro.tiempo)}
        </span>
      </div>

      <div className="hidden md:block">{acciones}</div>
    </div>
  );
}

export default function Historial({
  semanas = [],
  cargando = false,
  esAdmin,
  menuAbierto,
  onContinuar,
  onEditar,
  onSolicitarEliminar,
  onAlternarMenu,
  onCerrarMenu,
}) {
  if (cargando && semanas.length === 0) {
    return (
      <div className="mt-6 flex flex-col gap-3">
        {Array.from({ length: 3 }).map((_, indice) => (
          <div
            key={indice}
            className="rounded-xl border border-neutral-200 bg-white dark:border-steel-800 dark:bg-steel-900"
          >
            <div className="flex items-center justify-between gap-4 border-b border-neutral-200 px-4 py-2.5 dark:border-steel-800">
              <div className="h-3 w-28 rounded bg-neutral-100 dark:bg-steel-900" />
              <div className="h-3 w-16 rounded bg-neutral-100 dark:bg-steel-900" />
            </div>
            <div className="flex flex-col divide-y divide-neutral-200 dark:divide-steel-800">
              {Array.from({ length: 2 }).map((__, fila) => (
                <div key={fila} className="flex items-center gap-4 px-4 py-3">
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <div className="h-4 w-48 rounded bg-neutral-100 dark:bg-steel-900" />
                    <div className="h-3 w-32 rounded bg-neutral-100 dark:bg-steel-900" />
                  </div>
                  <div className="h-3 w-24 rounded bg-neutral-100 dark:bg-steel-900" />
                  <div className="h-4 w-16 rounded bg-neutral-100 dark:bg-steel-900" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (semanas.length === 0) {
    return (
      <div className="mt-6 flex flex-col items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-white px-4 py-16 text-neutral-500 dark:border-steel-800 dark:bg-steel-900 dark:text-steel-400">
        <History size={28} />
        <span className="text-sm">Todavía no hay registros de tiempo.</span>
      </div>
    );
  }

  return (
    <div className="mt-6 flex flex-col gap-6">
      {semanas.map((semana) => (
        <section key={semana.key} className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-4 px-1">
            <h2 className="m-0 text-sm font-medium text-neutral-800 dark:text-steel-200">
              {semana.etiqueta}
            </h2>
            <span className="text-xs text-neutral-500 dark:text-steel-400">
              Total semanal{" "}
              <span className="font-medium text-neutral-900 dark:text-steel-100">
                {formatoTiempo(semana.total)}
              </span>
            </span>
          </div>

          <div className="flex flex-col gap-3">
            {semana.dias.map((dia) => (
              <div
                key={dia.key}
                className="rounded-xl border border-neutral-200 bg-white dark:border-steel-800 dark:bg-steel-900"
              >
                <div className="flex items-center justify-between gap-4 border-b border-neutral-200 px-4 py-2.5 dark:border-steel-800">
                  <span className="text-xs font-medium text-neutral-700 dark:text-steel-300">
                    {dia.etiqueta}
                  </span>
                  <span className="text-xs text-neutral-500 dark:text-steel-400">
                    Total{" "}
                    <span className="font-medium text-neutral-900 dark:text-steel-100">
                      {formatoTiempo(dia.total)}
                    </span>
                  </span>
                </div>

                <div className="divide-y divide-neutral-200 dark:divide-steel-800">
                  {dia.registros.map((registro) => (
                    <RegistroFila
                      key={registro.id}
                      registro={registro}
                      esAdmin={esAdmin}
                      menuAbierto={menuAbierto}
                      onContinuar={onContinuar}
                      onEditar={onEditar}
                      onSolicitarEliminar={onSolicitarEliminar}
                      onAlternarMenu={onAlternarMenu}
                      onCerrarMenu={onCerrarMenu}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
