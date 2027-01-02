import { ScrollText } from "lucide-react";
import EmptyState from "../../../shared/EmptyState";
import Table from "../../../shared/table/Table";
import {
  claseAccion,
  formatearFechaHora,
  formatearFechaLarga,
  labelAccion,
  labelEntidad,
} from "../utils/auditoriaUtils";

function textoRango(fechaInicio, fechaFin) {
  if (fechaInicio === fechaFin) return formatearFechaLarga(fechaInicio);
  return `${formatearFechaLarga(fechaInicio)} a ${formatearFechaLarga(fechaFin)}`;
}

export default function AuditoriaTabla({
  registros = [],
  cargando = false,
  fechaInicio,
  fechaFin,
}) {
  const cargandoInicial = cargando && registros.length === 0;
  const sinDatos = !cargandoInicial && registros.length === 0;

  const columnas = [
    {
      key: "fecha",
      header: "Fecha",
      width: "w-40",
      render: (r) => (
        <span className="whitespace-nowrap text-neutral-500 dark:text-mist-400">
          {formatearFechaHora(r.fecha)}
        </span>
      ),
    },
    {
      key: "usuario",
      header: "Usuario",
      width: "w-1/4",
      render: (r) => (
        <>
          <span className="block truncate font-medium text-neutral-900 dark:text-mist-50">
            {r.usuario_nombre || "—"}
          </span>
          {r.usuario_email && (
            <span className="mt-0.5 block truncate text-xs text-neutral-500 dark:text-mist-400">
              {r.usuario_email}
            </span>
          )}
        </>
      ),
    },
    {
      key: "accion",
      header: "Acción",
      width: "w-32",
      render: (r) => (
        <span className={`text-xs font-medium ${claseAccion(r.accion)}`}>
          {labelAccion(r.accion)}
        </span>
      ),
    },
    {
      key: "modulo",
      header: "Módulo",
      width: "w-44",
      render: (r) => (
        <>
          <span className="block truncate text-neutral-700 dark:text-mist-200">
            {labelEntidad(r.entidad)}
          </span>
          {r.entidad_nombre && (
            <span className="mt-0.5 block truncate text-xs text-neutral-500 dark:text-mist-400">
              {r.entidad_nombre}
            </span>
          )}
        </>
      ),
    },
    {
      key: "descripcion",
      header: "Descripción",
      width: "w-auto",
      render: (r) => (
        <span className="block text-neutral-600 dark:text-mist-300">
          {r.detalle || "—"}
        </span>
      ),
    },
    {
      key: "proyecto",
      header: "Proyecto",
      width: "w-40",
      render: (r) => (
        <span className="block truncate text-neutral-500 dark:text-mist-400">
          {r.proyecto_nombre || "—"}
        </span>
      ),
    },
  ];

  return (
    <>
      <div className="hidden lg:block">
        <Table
          columns={columnas}
          data={registros}
          keyExtractor={(r) => `${r.origen}-${r.id}`}
          loading={cargandoInicial}
          empty={
            <EmptyState
              icono={<ScrollText size={28} />}
              titulo="No se encontraron registros."
              descripcion={textoRango(fechaInicio, fechaFin)}
            />
          }
        />
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white lg:hidden dark:border-mist-800 dark:bg-mist-900">
        <div className="flex flex-col divide-y divide-neutral-200 dark:divide-mist-800">
          {cargandoInicial ? (
            Array.from({ length: 5 }).map((_, indice) => (
              <div key={indice} className="flex flex-col gap-2 p-4">
                <div className="h-4 w-40 rounded bg-neutral-100 dark:bg-mist-850" />
                <div className="h-3 w-28 rounded bg-neutral-100 dark:bg-mist-850" />
                <div className="h-3 w-full rounded bg-neutral-100 dark:bg-mist-850" />
              </div>
            ))
          ) : sinDatos ? (
            <EmptyState
              icono={<ScrollText size={28} />}
              titulo="No se encontraron registros."
              descripcion={textoRango(fechaInicio, fechaFin)}
            />
          ) : (
            registros.map((r) => (
              <div
                key={`${r.origen}-${r.id}`}
                className="flex flex-col gap-2 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="m-0 truncate text-sm font-medium text-neutral-900 dark:text-mist-50">
                      {r.usuario_nombre || "—"}
                    </p>
                    {r.usuario_email && (
                      <p className="m-0 mt-0.5 truncate text-xs text-neutral-500 dark:text-mist-400">
                        {r.usuario_email}
                      </p>
                    )}
                  </div>
                  <span
                    className={`shrink-0 text-xs font-medium ${claseAccion(r.accion)}`}
                  >
                    {labelAccion(r.accion)}
                  </span>
                </div>

                <p className="m-0 text-sm text-neutral-700 dark:text-mist-300">
                  {r.detalle || "—"}
                </p>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-500 dark:text-mist-400">
                  <span>{formatearFechaHora(r.fecha)}</span>
                  <span>{labelEntidad(r.entidad)}</span>
                  {r.entidad_nombre && <span>{r.entidad_nombre}</span>}
                  {r.proyecto_nombre && (
                    <span>Proyecto: {r.proyecto_nombre}</span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
