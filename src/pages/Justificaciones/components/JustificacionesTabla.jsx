import { Eye, FileText } from "lucide-react";
import Badge from "../../../shared/Badge";
import EmptyState from "../../../shared/EmptyState";
import Table from "../../../shared/table/Table";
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

  const columnas = [
    {
      key: "persona",
      header: "Persona",
      width: "w-1/4",
      render: (justificacion) => {
        const dni = dniUsuario(justificacion);
        return (
          <>
            <span className="block truncate font-medium text-neutral-900 dark:text-mist-100">
              {nombreUsuario(justificacion)}
            </span>
            {dni && (
              <span className="mt-0.5 block truncate text-xs text-neutral-500 dark:text-mist-500">
                DNI {dni}
              </span>
            )}
          </>
        );
      },
    },
    {
      key: "tipo",
      header: "Tipo",
      width: "w-44",
      render: (justificacion) => <Badge>{textoTipo(justificacion)}</Badge>,
    },
    {
      key: "fecha",
      header: "Fecha",
      width: "w-28",
      render: (justificacion) => (
        <span className="whitespace-nowrap text-neutral-500 dark:text-mist-500">
          {formatearFecha(justificacion.fecha)}
        </span>
      ),
    },
    {
      key: "asunto",
      header: "Asunto",
      width: "w-auto",
      render: (justificacion) => (
        <span className="block truncate">
          {justificacion.asunto || "Sin asunto"}
        </span>
      ),
    },
    {
      key: "estado",
      header: "Estado",
      width: "w-36",
      render: (justificacion) => (
        <EstadoJustificacion estado={normalizarEstado(justificacion)} />
      ),
    },
    {
      key: "acciones",
      header: "Acciones",
      width: "w-24",
      render: (justificacion) => (
        <BotonVer justificacion={justificacion} onVer={onVer} />
      ),
    },
  ];

  return (
    <>
      <div className="hidden lg:block">
        <Table
          columns={columnas}
          data={justificaciones}
          loading={cargandoInicial}
          empty={
            <EmptyState
              icono={<FileText size={28} />}
              titulo="No se encontraron justificaciones."
            />
          }
        />
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white lg:hidden dark:border-mist-900 dark:bg-mist-950">
        <div className="flex flex-col divide-y divide-neutral-200 dark:divide-mist-900">
          {cargandoInicial ? (
            Array.from({ length: 5 }).map((_, indice) => (
              <div key={indice} className="flex flex-col gap-2 p-4">
                <div className="h-4 w-40 rounded bg-neutral-100 dark:bg-mist-850" />
                <div className="h-3 w-28 rounded bg-neutral-100 dark:bg-mist-850" />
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
                      <p className="m-0 truncate text-sm font-medium text-neutral-900 dark:text-mist-100">
                        {nombreUsuario(justificacion)}
                      </p>
                      {dni && (
                        <p className="m-0 mt-0.5 truncate text-xs text-neutral-500 dark:text-mist-500">
                          DNI {dni}
                        </p>
                      )}
                    </div>
                    <EstadoJustificacion
                      estado={normalizarEstado(justificacion)}
                    />
                  </div>
                  <div className="flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <p className="m-0 truncate text-sm text-neutral-700 dark:text-mist-400">
                        {asunto}
                      </p>
                      <p className="m-0 mt-1 text-xs text-neutral-500 dark:text-mist-500">
                        {formatearFecha(justificacion.fecha)} ·{" "}
                        {textoTipo(justificacion)}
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
