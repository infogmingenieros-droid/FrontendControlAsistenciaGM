import { FileText, Pencil } from "lucide-react";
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
import {
  formatearFecha,
  puedeEditarJustificacion,
  textoComentario,
  textoTipo,
} from "../utils/misJustificacionesUtils";

const ESTADOS = {
  PENDIENTE: { texto: "Pendiente", variant: "warning" },
  ACEPTADA: { texto: "Aceptada", variant: "success" },
  RECHAZADA: { texto: "Rechazada", variant: "danger" },
};

function EstadoBadge({ estado }) {
  const info = ESTADOS[estado] || { texto: estado, variant: "neutral" };
  return <Badge variant={info.variant}>{info.texto}</Badge>;
}

function BotonEditar({ justificacion, onEditar }) {
  return (
    <button
      type="button"
      onClick={() => onEditar?.(justificacion)}
      title="Editar"
      className="accion"
    >
      <Pencil size={16} />
    </button>
  );
}

export default function ListaMisJustificaciones({
  justificaciones = [],
  cargando = false,
  hoy,
  limiteIntentosAlcanzado = false,
  onEditarJustificacion,
}) {
  const lista = Array.isArray(justificaciones) ? justificaciones : [];
  const cargandoInicial = cargando && lista.length === 0;
  const sinDatos = !cargandoInicial && lista.length === 0;

  return (
    <div className="w-full">
      {limiteIntentosAlcanzado && (
        <div className="mb-4">
          <p className="m-0 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-700 dark:border-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
            Has alcanzado el límite de intentos para justificar faltas hoy.
          </p>
        </div>
      )}

      <div className="hidden md:block">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeader>Fecha</TableHeader>
              <TableHeader>Tipo</TableHeader>
              <TableHeader>Asunto</TableHeader>
              <TableHeader>Estado</TableHeader>
              <TableHeader>Comentario</TableHeader>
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
                    titulo="No hay justificaciones registradas."
                  />
                </TableCell>
              </TableRow>
            </TableBody>
          ) : (
            <TableBody>
              {lista.map((justificacion) => {
                const estado = justificacion.estado || "PENDIENTE";
                const comentario = textoComentario(justificacion);
                const asunto = justificacion.asunto || "Sin asunto";
                const editable = puedeEditarJustificacion(justificacion, hoy);

                return (
                  <TableRow key={justificacion.id}>
                    <TableCell>
                      <span className="whitespace-nowrap text-neutral-500 dark:text-steel-400">
                        {formatearFecha(justificacion.fecha)}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge>{textoTipo(justificacion)}</Badge>
                    </TableCell>
                    <TableCell>
                      <span
                        className="block truncate font-medium text-neutral-900 dark:text-steel-50"
                        title={asunto}
                      >
                        {asunto}
                      </span>
                    </TableCell>
                    <TableCell>
                      <EstadoBadge estado={estado} />
                    </TableCell>
                    <TableCell>
                      <span
                        className="block truncate text-neutral-500 dark:text-steel-400"
                        title={comentario}
                      >
                        {comentario}
                      </span>
                    </TableCell>
                    <TableCell>
                      {editable && (
                        <BotonEditar
                          justificacion={justificacion}
                          onEditar={onEditarJustificacion}
                        />
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          )}
        </Table>
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white md:hidden dark:border-steel-800 dark:bg-steel-900">
        <div className="flex flex-col divide-y divide-neutral-200 dark:divide-steel-800">
          {cargandoInicial ? (
            Array.from({ length: 4 }).map((_, indice) => (
              <div key={indice} className="flex flex-col gap-3 p-4">
                <div className="h-4 w-40 rounded bg-neutral-200 dark:bg-steel-800" />
                <div className="h-3 w-28 rounded bg-neutral-200 dark:bg-steel-800" />
                <div className="h-3 w-20 rounded bg-neutral-200 dark:bg-steel-800" />
              </div>
            ))
          ) : sinDatos ? (
            <EmptyState
              icono={<FileText size={28} />}
              titulo="No hay justificaciones registradas."
            />
          ) : (
            lista.map((justificacion) => {
              const estado = justificacion.estado || "PENDIENTE";
              const comentario = textoComentario(justificacion);
              const asunto = justificacion.asunto || "Sin asunto";
              const editable = puedeEditarJustificacion(justificacion, hoy);

              return (
                <div key={justificacion.id} className="flex flex-col gap-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p
                        className="m-0 truncate text-sm font-medium text-neutral-900 dark:text-steel-50"
                        title={asunto}
                      >
                        {asunto}
                      </p>
                      <p className="m-0 mt-1 truncate text-xs text-neutral-500 dark:text-steel-400">
                        {formatearFecha(justificacion.fecha)} · {textoTipo(justificacion)}
                      </p>
                    </div>
                    <EstadoBadge estado={estado} />
                  </div>
                  <div className="flex items-end justify-between gap-3">
                    <p className="m-0 min-w-0 flex-1 text-xs text-neutral-500 dark:text-steel-400">
                      {comentario}
                    </p>
                    {editable && (
                      <BotonEditar
                        justificacion={justificacion}
                        onEditar={onEditarJustificacion}
                      />
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
