import { ScrollText } from "lucide-react";
import EmptyState from "../../../shared/EmptyState";
import Table, {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../shared/table/Table";
import { TableSkeletonRows } from "../../../shared/table/TableSkeleton";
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

  return (
    <>
      <div className="hidden lg:block">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeader>Fecha</TableHeader>
              <TableHeader>Usuario</TableHeader>
              <TableHeader>Acción</TableHeader>
              <TableHeader>Módulo</TableHeader>
              <TableHeader>Descripción</TableHeader>
              <TableHeader>Proyecto</TableHeader>
            </TableRow>
          </TableHead>
          {cargandoInicial ? (
            <TableBody hover={false}>
              <TableSkeletonRows columnas={6} filas={5} />
            </TableBody>
          ) : sinDatos ? (
            <TableBody hover={false}>
              <TableRow>
                <TableCell colSpan={6} className="py-0">
                  <EmptyState
                    icono={<ScrollText size={28} />}
                    titulo="No se encontraron registros."
                    descripcion={textoRango(fechaInicio, fechaFin)}
                  />
                </TableCell>
              </TableRow>
            </TableBody>
          ) : (
            <TableBody>
              {registros.map((r) => (
                <TableRow key={`${r.origen}-${r.id}`}>
                  <TableCell>
                    <span className="whitespace-nowrap text-neutral-500 dark:text-steel-400">
                      {formatearFechaHora(r.fecha)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="block truncate font-medium text-neutral-900 dark:text-steel-50">
                      {r.usuario_nombre || "—"}
                    </span>
                    {r.usuario_email && (
                      <span className="mt-0.5 block truncate text-xs text-neutral-500 dark:text-steel-400">
                        {r.usuario_email}
                      </span>
                    )}
                  </TableCell>
                  <TableCell>
                    <span className={`text-xs font-medium ${claseAccion(r.accion)}`}>
                      {labelAccion(r.accion)}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="block truncate text-neutral-700 dark:text-steel-200">
                      {labelEntidad(r.entidad)}
                    </span>
                    {r.entidad_nombre && (
                      <span className="mt-0.5 block truncate text-xs text-neutral-500 dark:text-steel-400">
                        {r.entidad_nombre}
                      </span>
                    )}
                  </TableCell>
                  <TableCell>
                    <span className="block text-neutral-600 dark:text-steel-300">
                      {r.detalle || "—"}
                    </span>
                  </TableCell>
                  <TableCell>
                    <span className="block truncate text-neutral-500 dark:text-steel-400">
                      {r.proyecto_nombre || "—"}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          )}
        </Table>
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white lg:hidden dark:border-steel-800 dark:bg-steel-900">
        <div className="flex flex-col divide-y divide-neutral-200 dark:divide-steel-800">
          {cargandoInicial ? (
            Array.from({ length: 5 }).map((_, indice) => (
              <div key={indice} className="flex flex-col gap-2 p-4">
                <div className="h-4 w-40 rounded bg-neutral-200 dark:bg-steel-800" />
                <div className="h-3 w-28 rounded bg-neutral-200 dark:bg-steel-800" />
                <div className="h-3 w-full rounded bg-neutral-200 dark:bg-steel-800" />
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
              <div key={`${r.origen}-${r.id}`} className="flex flex-col gap-2 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="m-0 truncate text-sm font-medium text-neutral-900 dark:text-steel-50">
                      {r.usuario_nombre || "—"}
                    </p>
                    {r.usuario_email && (
                      <p className="m-0 mt-0.5 truncate text-xs text-neutral-500 dark:text-steel-400">
                        {r.usuario_email}
                      </p>
                    )}
                  </div>
                  <span className={`shrink-0 text-xs font-medium ${claseAccion(r.accion)}`}>
                    {labelAccion(r.accion)}
                  </span>
                </div>

                <p className="m-0 text-sm text-neutral-700 dark:text-steel-300">
                  {r.detalle || "—"}
                </p>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-500 dark:text-steel-400">
                  <span>{formatearFechaHora(r.fecha)}</span>
                  <span>{labelEntidad(r.entidad)}</span>
                  {r.entidad_nombre && <span>{r.entidad_nombre}</span>}
                  {r.proyecto_nombre && <span>Proyecto: {r.proyecto_nombre}</span>}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
