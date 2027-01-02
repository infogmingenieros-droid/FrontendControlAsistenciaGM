import {
  Archive,
  ArchiveRestore,
  FolderKanban,
  Pencil,
  Trash2,
} from "lucide-react";
import Badge from "../../../shared/Badge";
import EmptyState from "../../../shared/EmptyState";
import Table from "../../../shared/table/Table";

const ESTADOS = {
  ACTIVO: { label: "Activo", variant: "success" },
  PAUSADO: { label: "Pausado", variant: "warning" },
  FINALIZADO: { label: "Finalizado", variant: "info" },
  ARCHIVADO: { label: "Archivado", variant: "neutral" },
};

function formatearHoras(horas = 0) {
  return `${Number(horas).toFixed(2)} h`;
}

function Acciones({ proyecto, onEditar, onArchivar, onRestaurar, onEliminar }) {
  return (
    <div className="flex items-center justify-start gap-1">
      <button
        type="button"
        onClick={() => onEditar(proyecto)}
        title="Editar"
        className="accion"
      >
        <Pencil size={16} />
      </button>
      {proyecto.archivado ? (
        <button
          type="button"
          onClick={() => onRestaurar(proyecto)}
          title="Restaurar"
          className="accion"
        >
          <ArchiveRestore size={16} />
        </button>
      ) : (
        <button
          type="button"
          onClick={() => onArchivar(proyecto)}
          title="Archivar"
          className="accion"
        >
          <Archive size={16} />
        </button>
      )}
      <button
        type="button"
        onClick={() => onEliminar(proyecto)}
        title="Eliminar"
        className="accion"
      >
        <Trash2 size={16} />
      </button>
    </div>
  );
}

export default function ProyectosTabla({
  proyectos = [],
  cargando = false,
  onEditar,
  onArchivar,
  onRestaurar,
  onEliminar,
}) {
  const cargandoInicial = cargando && proyectos.length === 0;
  const sinDatos = !cargandoInicial && proyectos.length === 0;

  const columnas = [
    {
      key: "proyecto",
      header: "Proyecto",
      width: "w-2/5",
      render: (proyecto) => (
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className="h-2.5 w-2.5 shrink-0 rounded-full"
            style={{ backgroundColor: proyecto.color }}
          />
          <span
            className={`truncate font-medium ${
              proyecto.archivado
                ? "text-neutral-400 dark:text-mist-400"
                : "text-neutral-900 dark:text-mist-50"
            }`}
          >
            {proyecto.nombre}
          </span>
        </div>
      ),
    },
    {
      key: "cliente",
      header: "Cliente",
      width: "w-auto",
      render: (proyecto) => (
        <span className="block truncate text-neutral-500 dark:text-mist-400">
          {proyecto.cliente}
        </span>
      ),
    },
    {
      key: "horas",
      header: "Horas",
      width: "w-28",
      render: (proyecto) => formatearHoras(proyecto.horas_registradas),
    },
    {
      key: "estado",
      header: "Estado",
      width: "w-32",
      render: (proyecto) => {
        const estado = ESTADOS[proyecto.estado] || {
          label: proyecto.estado,
          variant: "neutral",
        };
        return <Badge variant={estado.variant}>{estado.label}</Badge>;
      },
    },
    {
      key: "acciones",
      header: "Acciones",
      width: "w-36",
      render: (proyecto) => (
        <Acciones
          proyecto={proyecto}
          onEditar={onEditar}
          onArchivar={onArchivar}
          onRestaurar={onRestaurar}
          onEliminar={onEliminar}
        />
      ),
    },
  ];

  return (
    <>
      <div className="hidden md:block">
        <Table
          columns={columnas}
          data={proyectos}
          loading={cargandoInicial}
          empty={
            <EmptyState
              icono={<FolderKanban size={28} />}
              titulo="No se encontraron proyectos."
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
              icono={<FolderKanban size={28} />}
              titulo="No se encontraron proyectos."
            />
          ) : (
            proyectos.map((proyecto) => {
              const estado = ESTADOS[proyecto.estado] || {
                label: proyecto.estado,
                variant: "neutral",
              };
              return (
                <div key={proyecto.id} className="flex flex-col gap-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: proyecto.color }}
                      />
                      <div className="min-w-0">
                        <p
                          className={`m-0 truncate text-sm font-medium ${
                            proyecto.archivado
                              ? "text-neutral-400 dark:text-mist-400"
                              : "text-neutral-900 dark:text-mist-50"
                          }`}
                        >
                          {proyecto.nombre}
                        </p>
                        <p className="m-0 mt-0.5 truncate text-xs text-neutral-500 dark:text-mist-400">
                          {proyecto.cliente}
                        </p>
                      </div>
                    </div>
                    <Badge variant={estado.variant}>{estado.label}</Badge>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs text-neutral-500 dark:text-mist-400">
                      {formatearHoras(proyecto.horas_registradas)}
                    </span>
                    <Acciones
                      proyecto={proyecto}
                      onEditar={onEditar}
                      onArchivar={onArchivar}
                      onRestaurar={onRestaurar}
                      onEliminar={onEliminar}
                    />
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
