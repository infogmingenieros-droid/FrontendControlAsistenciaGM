import { Clock } from "lucide-react";
import { construirUrlAvatar } from "../../../hooks/useUsuarioActual";
import Badge from "../../../shared/Badge";
import EmptyState from "../../../shared/EmptyState";
import Table from "../../../shared/table/Table";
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
    <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-neutral-200 bg-neutral-100 text-xs font-medium text-neutral-700 dark:border-mist-700 dark:bg-mist-800 dark:text-mist-200">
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

  const columnas = [
    {
      key: "usuario",
      header: "Usuario",
      width: "w-auto",
      render: (f) => (
        <div className="flex items-center gap-3">
          <AvatarUsuario fila={f} />
          <div className="min-w-0">
            <p className="m-0 truncate font-medium text-neutral-900 dark:text-mist-50">
              {f.nombre} {f.apellido}
            </p>
            <p className="m-0 truncate text-xs text-neutral-500 dark:text-mist-400">
              {f.email}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "rastreo",
      header: "Rastreo",
      width: "w-28",
      render: (f) => (
        <span className="text-neutral-500 dark:text-mist-400">
          {formatearFechaTabla(f.inicioRastreo)}
        </span>
      ),
    },
    {
      key: "acumulado",
      header: "Acumulado",
      width: "w-28",
      render: (f) => formatearTiempoAcumulado(f.horasAcumuladas),
    },
    {
      key: "entrada",
      header: "Entrada",
      width: "w-28",
      className: "text-center",
      render: (f) => formatearHora(f.entrada),
    },
    {
      key: "breakInicio",
      header: "Inicio desc.",
      width: "w-28",
      className: "text-center",
      render: (f) => formatearHora(f.breakInicio),
    },
    {
      key: "breakFin",
      header: "Fin desc.",
      width: "w-28",
      className: "text-center",
      render: (f) => formatearHora(f.breakFin),
    },
    {
      key: "duracion",
      header: "Duración",
      width: "w-28",
      className: "text-center",
      render: (f) => (
        <span className="text-neutral-500 dark:text-mist-400">
          {f.duracion}
        </span>
      ),
    },
    {
      key: "salida",
      header: "Salida",
      width: "w-28",
      className: "text-center",
      render: (f) => formatearHora(f.salida),
    },
    {
      key: "estado",
      header: "Estado",
      width: "w-32",
      render: (f) => <EstadoBadge estado={f.estado} />,
    },
  ];

  return (
    <>
      <div className="hidden md:block">
        <Table
          columns={columnas}
          data={filas}
          loading={cargandoInicial}
          onRowClick={(f) => onVerHorario(f.id, `${f.nombre} ${f.apellido}`)}
          empty={
            <EmptyState
              icono={<Clock size={28} />}
              titulo="No hay usuarios con esos filtros."
            />
          }
        />
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white md:hidden dark:border-mist-800 dark:bg-mist-900">
        <div className="flex flex-col divide-y divide-neutral-200 dark:divide-mist-800">
          {cargandoInicial ? (
            Array.from({ length: 4 }).map((_, indice) => (
              <div key={indice} className="flex flex-col gap-3 p-4">
                <div className="h-4 w-40 rounded bg-neutral-100 dark:bg-mist-850" />
                <div className="h-3 w-28 rounded bg-neutral-100 dark:bg-mist-850" />
                <div className="h-3 w-24 rounded bg-neutral-100 dark:bg-mist-850" />
              </div>
            ))
          ) : sinDatos ? (
            <EmptyState
              icono={<Clock size={28} />}
              titulo="No hay usuarios con esos filtros."
            />
          ) : (
            filas.map((f) => (
              <div
                key={f.id}
                className="flex cursor-pointer flex-col gap-3 p-4"
                onClick={() =>
                  onVerHorario(f.id, `${f.nombre} ${f.apellido}`)
                }
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <AvatarUsuario fila={f} />
                    <div className="min-w-0">
                      <p className="m-0 truncate text-sm font-medium text-neutral-900 dark:text-mist-50">
                        {f.nombre} {f.apellido}
                      </p>
                      <p className="m-0 truncate text-xs text-neutral-500 dark:text-mist-400">
                        {f.email}
                      </p>
                    </div>
                  </div>
                  <EstadoBadge estado={f.estado} />
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <p className="m-0 text-neutral-500 dark:text-mist-500">
                      Entrada
                    </p>
                    <p className="m-0 text-neutral-800 dark:text-mist-200">
                      {formatearHora(f.entrada)}
                    </p>
                  </div>
                  <div>
                    <p className="m-0 text-neutral-500 dark:text-mist-500">
                      Salida
                    </p>
                    <p className="m-0 text-neutral-800 dark:text-mist-200">
                      {formatearHora(f.salida)}
                    </p>
                  </div>
                  <div className="col-span-2">
                    <p className="m-0 text-neutral-500 dark:text-mist-500">
                      Descanso
                    </p>
                    <p className="m-0 text-neutral-800 dark:text-mist-200">
                      {formatearHora(f.breakInicio)} -{" "}
                      {formatearHora(f.breakFin)} ({f.duracion})
                    </p>
                  </div>
                  <div>
                    <p className="m-0 text-neutral-500 dark:text-mist-500">
                      Rastreo
                    </p>
                    <p className="m-0 text-neutral-700 dark:text-mist-300">
                      {formatearFechaTabla(f.inicioRastreo)}
                    </p>
                  </div>
                  <div>
                    <p className="m-0 text-neutral-500 dark:text-mist-500">
                      Acumulado
                    </p>
                    <p className="m-0 text-neutral-700 dark:text-mist-300">
                      {formatearTiempoAcumulado(f.horasAcumuladas)}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
