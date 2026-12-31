import { Eye, FileText } from "lucide-react";
import Badge from "../../../shared/Badge";
import EmptyState from "../../../shared/EmptyState";
import Table, {
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../shared/table/Table";
import { TableSkeletonRows } from "../../../shared/table/TableSkeleton";
import EstadoJustificacion from "./EstadoJustificacion";
import {
  dniUsuario,
  formatearFecha,
  nombreUsuario,
  normalizarEstado,
  textoTipo,
} from "../utils/justificacionesUtils";

function BotonVer({ justificacion, onVer }) {
  return (
    <button
      type="button"
      onClick={() => onVer(justificacion)}
      title="Ver"
      className="accion"
    >
      <Eye size={16} />
    </button>
  );
}

export default function JustificacionesTabla({
  justificaciones = [],
  cargando = false,
  onVer,
}) {
  const cargandoInicial = cargando && justificaciones.length === 0;
  const sinDatos = !cargandoInicial && justificaciones.length === 0;

  return (
    <>
      <div className="hidden lg:block">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeader>Persona</TableHeader>
              <TableHeader>Tipo</TableHeader>
              <TableHeader>Fecha</TableHeader>
              <TableHeader>Asunto</TableHeader>
              <TableHeader>Estado</TableHeader>
              <TableHeader>Acciones</TableHeader>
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
                    icono={<FileText size={28} />}
                    titulo="No se encontraron justificaciones."
                  />
                </TableCell>
              </TableRow>
            </TableBody>
          ) : (
            <TableBody>
              {justificaciones.map((justificacion) => {
                const dni = dniUsuario(justificacion);
                const asunto = justificacion.asunto || "Sin asunto";

                return (
                  <TableRow key={justificacion.id}>
                    <TableCell>
                      <span className="block truncate font-medium text-neutral-900 dark:text-steel-50">
                        {nombreUsuario(justificacion)}
                      </span>
                      {dni && (
                        <span className="mt-0.5 block truncate text-xs text-neutral-500 dark:text-steel-400">
                          DNI {dni}
                        </span>
                      )}
                    </TableCell>
                    <TableCell>
                      <Badge>{textoTipo(justificacion)}</Badge>
                    </TableCell>
                    <TableCell>
                      <span className="whitespace-nowrap text-neutral-500 dark:text-steel-400">
                        {formatearFecha(justificacion.fecha)}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="block truncate">{asunto}</span>
                    </TableCell>
                    <TableCell>
                      <EstadoJustificacion
                        estado={normalizarEstado(justificacion)}
                      />
                    </TableCell>
                    <TableCell>
                      <BotonVer justificacion={justificacion} onVer={onVer} />
                    </TableCell>
                  </TableRow>
                );
              })}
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
              </div>
            ))
          ) : sinDatos ? (
            <EmptyState
              icono={<FileText size={28} />}
              titulo="No se encontraron justificaciones."
            />
          ) : (
            justificaciones.map((justificacion) => {
              const dni = dniUsuario(justificacion);
              const asunto = justificacion.asunto || "Sin asunto";

              return (
                <div key={justificacion.id} className="flex flex-col gap-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="m-0 truncate text-sm font-medium text-neutral-900 dark:text-steel-50">
                        {nombreUsuario(justificacion)}
                      </p>
                      {dni && (
                        <p className="m-0 mt-0.5 truncate text-xs text-neutral-500 dark:text-steel-400">
                          DNI {dni}
                        </p>
                      )}
                    </div>
                    <EstadoJustificacion estado={normalizarEstado(justificacion)} />
                  </div>
                  <div className="flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <p className="m-0 truncate text-sm text-neutral-700 dark:text-steel-300">
                        {asunto}
                      </p>
                      <p className="m-0 mt-1 text-xs text-neutral-500 dark:text-steel-400">
                        {formatearFecha(justificacion.fecha)} · {textoTipo(justificacion)}
                      </p>
                    </div>
                    <BotonVer justificacion={justificacion} onVer={onVer} />
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </>
  );
}
