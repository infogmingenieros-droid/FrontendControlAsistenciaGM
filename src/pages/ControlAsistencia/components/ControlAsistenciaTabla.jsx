import { Calendar, Clock } from "lucide-react";
import { construirUrlAvatar } from "../../../hooks/useUsuarioActual";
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
  formatearFechaTabla,
  formatearHora,
  formatearTiempoAcumulado,
} from "../hooks/useControlAsistencia";

const ESTADOS = {
  SIN_ENTRADA: { texto: "Sin entrada", variant: "neutral" },
  TRABAJANDO: { texto: "Trabajando", variant: "success" },
  EN_BREAK: { texto: "En descanso", variant: "warning" },
  FINALIZADO: { texto: "Finalizado", variant: "info" },
};

function EstadoBadge({ estado }) {
  const config = ESTADOS[estado] || ESTADOS.SIN_ENTRADA;
  return <Badge variant={config.variant}>{config.texto}</Badge>;
}

function AvatarUsuario({ fila }) {
  const url = construirUrlAvatar(fila.avatar_url, fila.avatarVersion);
  const iniciales = `${(fila.nombre[0] || "?").toUpperCase()}${(fila.apellido[0] || "").toUpperCase()}`;

  return (
    <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-neutral-200 bg-neutral-100 text-xs font-medium text-neutral-700 dark:border-steel-700 dark:bg-steel-800 dark:text-steel-200">
      {url ? (
        <img
          src={url}
          alt={`${fila.nombre} ${fila.apellido}`}
          loading="lazy"
          className="h-full w-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = "none";
            e.currentTarget.parentElement.textContent = iniciales;
          }}
        />
      ) : (
        iniciales
      )}
    </div>
  );
}

export default function ControlAsistenciaTabla({
  filas = [],
  cargando = false,
  onVerHorario,
}) {
  const cargandoInicial = cargando && filas.length === 0;
  const sinDatos = !cargandoInicial && filas.length === 0;

  return (
    <>
      <div className="hidden md:block">
        <Table>
          <TableHead>
            <TableRow>
              <TableHeader>Usuario</TableHeader>
              <TableHeader className="text-center">Horario</TableHeader>
              <TableHeader>Rastreo</TableHeader>
              <TableHeader>Acumulado</TableHeader>
              <TableHeader className="text-center">Entrada</TableHeader>
              <TableHeader className="text-center">Inicio desc.</TableHeader>
              <TableHeader className="text-center">Fin desc.</TableHeader>
              <TableHeader className="text-center">Duración</TableHeader>
              <TableHeader className="text-center">Salida</TableHeader>
              <TableHeader>Estado</TableHeader>
            </TableRow>
          </TableHead>
          {cargandoInicial ? (
            <TableBody hover={false}>
              <TableSkeletonRows columnas={10} filas={5} />
            </TableBody>
          ) : sinDatos ? (
            <TableBody hover={false}>
              <TableRow>
                <TableCell colSpan={10} className="py-0">
                  <EmptyState icono={<Clock size={28} />} titulo="No hay usuarios con esos filtros." />
                </TableCell>
              </TableRow>
            </TableBody>
          ) : (
            <TableBody>
              {filas.map((f) => (
                <TableRow key={f.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <AvatarUsuario fila={f} />
                      <div className="min-w-0">
                        <p className="m-0 truncate font-medium text-neutral-900 dark:text-steel-50">
                          {f.nombre} {f.apellido}
                        </p>
                        <p className="m-0 truncate text-xs text-neutral-500 dark:text-steel-400">{f.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="text-center">
                    <button
                      type="button"
                      className="accion"
                      onClick={() => onVerHorario(f.id, `${f.nombre} ${f.apellido}`)}
                      title="Ver horario"
                    >
                      <Calendar size={16} />
                    </button>
                  </TableCell>
                  <TableCell>
                    <span className="text-neutral-500 dark:text-steel-400">
                      {formatearFechaTabla(f.inicioRastreo)}
                    </span>
                  </TableCell>
                  <TableCell>{formatearTiempoAcumulado(f.horasAcumuladas)}</TableCell>
                  <TableCell className="text-center">{formatearHora(f.entrada)}</TableCell>
                  <TableCell className="text-center">{formatearHora(f.breakInicio)}</TableCell>
                  <TableCell className="text-center">{formatearHora(f.breakFin)}</TableCell>
                  <TableCell className="text-center">
                    <span className="text-neutral-500 dark:text-steel-400">{f.duracion}</span>
                  </TableCell>
                  <TableCell className="text-center">{formatearHora(f.salida)}</TableCell>
                  <TableCell>
                    <EstadoBadge estado={f.estado} />
                  </TableCell>
                </TableRow>
              ))}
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
                <div className="h-3 w-24 rounded bg-neutral-200 dark:bg-steel-800" />
              </div>
            ))
          ) : sinDatos ? (
            <EmptyState icono={<Clock size={28} />} titulo="No hay usuarios con esos filtros." />
          ) : (
            filas.map((f) => (
              <div key={f.id} className="flex flex-col gap-3 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <AvatarUsuario fila={f} />
                    <div className="min-w-0">
                      <p className="m-0 truncate text-sm font-medium text-neutral-900 dark:text-steel-50">
                        {f.nombre} {f.apellido}
                      </p>
                      <p className="m-0 truncate text-xs text-neutral-500 dark:text-steel-400">{f.email}</p>
                    </div>
                  </div>
                  <EstadoBadge estado={f.estado} />
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <p className="m-0 text-neutral-500 dark:text-steel-500">Entrada</p>
                    <p className="m-0 text-neutral-800 dark:text-steel-200">{formatearHora(f.entrada)}</p>
                  </div>
                  <div>
                    <p className="m-0 text-neutral-500 dark:text-steel-500">Salida</p>
                    <p className="m-0 text-neutral-800 dark:text-steel-200">{formatearHora(f.salida)}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="m-0 text-neutral-500 dark:text-steel-500">Descanso</p>
                    <p className="m-0 text-neutral-800 dark:text-steel-200">
                      {formatearHora(f.breakInicio)} - {formatearHora(f.breakFin)} ({f.duracion})
                    </p>
                  </div>
                  <div>
                    <p className="m-0 text-neutral-500 dark:text-steel-500">Rastreo</p>
                    <p className="m-0 text-neutral-700 dark:text-steel-300">{formatearFechaTabla(f.inicioRastreo)}</p>
                  </div>
                  <div>
                    <p className="m-0 text-neutral-500 dark:text-steel-500">Acumulado</p>
                    <p className="m-0 text-neutral-700 dark:text-steel-300">{formatearTiempoAcumulado(f.horasAcumuladas)}</p>
                  </div>
                </div>

                <div className="flex justify-end border-t border-neutral-200 pt-2 dark:border-steel-800">
                  <button
                    type="button"
                    className="accion"
                    onClick={() => onVerHorario(f.id, `${f.nombre} ${f.apellido}`)}
                    title="Ver horario"
                  >
                    <Calendar size={16} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
