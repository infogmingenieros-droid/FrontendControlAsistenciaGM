import { FileText, Pencil } from "lucide-react";
import Badge from "../../../shared/Badge";
import EmptyState from "../../../shared/EmptyState";
import Table from "../../../shared/table/Table";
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

  const columnas = [
    {
      key: "fecha",
      header: "Fecha",
      width: "w-28",
      render: (justificacion) => (
        <span className="whitespace-nowrap text-neutral-500 dark:text-mist-400">
          {formatearFecha(justificacion.fecha)}
        </span>
      ),
    },
    {
      key: "tipo",
      header: "Tipo",
      width: "w-44",
      render: (justificacion) => <Badge>{textoTipo(justificacion)}</Badge>,
    },
    {
      key: "asunto",
      header: "Asunto",
      width: "w-1/4",
      render: (justificacion) => {
        const asunto = justificacion.asunto || "Sin asunto";
        return (
          <span
            className="block truncate font-medium text-neutral-900 dark:text-mist-50"
            title={asunto}
          >
            {asunto}
          </span>
        );
      },
    },
    {
      key: "estado",
      header: "Estado",
      width: "w-32",
      render: (justificacion) => (
        <EstadoBadge estado={justificacion.estado || "PENDIENTE"} />
      ),
    },
    {
      key: "comentario",
      header: "Comentario",
      width: "w-auto",
      render: (justificacion) => {
        const comentario = textoComentario(justificacion);
        return (
          <span
            className="block truncate text-neutral-500 dark:text-mist-400"
            title={comentario}
          >
            {comentario}
          </span>
        );
      },
    },
    {
      key: "acciones",
      header: "Acciones",
      width: "w-24",
      render: (justificacion) =>
        puedeEditarJustificacion(justificacion, hoy) ? (
          <BotonEditar
            justificacion={justificacion}
            onEditar={onEditarJustificacion}
          />
        ) : null,
    },
  ];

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
        <Table
          columns={columnas}
          data={lista}
          loading={cargandoInicial}
          empty={
            <EmptyState
              icono={<FileText size={28} />}
              titulo="No hay justificaciones registradas."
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
                <div className="h-3 w-20 rounded bg-neutral-100 dark:bg-mist-850" />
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
                        className="m-0 truncate text-sm font-medium text-neutral-900 dark:text-mist-50"
                        title={asunto}
                      >
                        {asunto}
                      </p>
                      <p className="m-0 mt-1 truncate text-xs text-neutral-500 dark:text-mist-400">
                        {formatearFecha(justificacion.fecha)} ·{" "}
                        {textoTipo(justificacion)}
                      </p>
                    </div>
                    <EstadoBadge estado={estado} />
                  </div>
                  <div className="flex items-end justify-between gap-3">
                    <p className="m-0 min-w-0 flex-1 text-xs text-neutral-500 dark:text-mist-400">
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
