import {
  Archive,
  ArchiveRestore,
  Building2,
  Pencil,
  Trash2,
} from "lucide-react";
import Badge from "../../../shared/Badge";
import EmptyState from "../../../shared/EmptyState";
import Table from "../../../shared/table/Table";

function Acciones({ cliente, onEditar, onArchivar, onRestaurar, onEliminar }) {
  return (
    <div className="flex items-center justify-start gap-1">
      <button
        type="button"
        onClick={() => onEditar(cliente)}
        title="Editar"
        className="accion"
      >
        <Pencil size={16} />
      </button>
      {cliente.estado === "Activo" ? (
        <button
          type="button"
          onClick={() => onArchivar(cliente)}
          title="Archivar"
          className="accion"
        >
          <Archive size={16} />
        </button>
      ) : (
        <>
          <button
            type="button"
            onClick={() => onRestaurar(cliente)}
            title="Restaurar"
            className="accion"
          >
            <ArchiveRestore size={16} />
          </button>
          <button
            type="button"
            onClick={() => onEliminar(cliente)}
            title="Eliminar"
            className="accion"
          >
            <Trash2 size={16} />
          </button>
        </>
      )}
    </div>
  );
}

export default function ClientesTabla({
  clientes = [],
  cargando = false,
  onEditar,
  onArchivar,
  onRestaurar,
  onEliminar,
}) {
  const cargandoInicial = cargando && clientes.length === 0;
  const sinDatos = !cargandoInicial && clientes.length === 0;

  const columnas = [
    {
      key: "nombre",
      header: "Nombre",
      width: "w-1/4",
      render: (cliente) => (
        <span
          className={`block truncate font-medium ${
            cliente.estado === "Archivado"
              ? "text-neutral-400 dark:text-mist-400"
              : "text-neutral-900 dark:text-mist-50"
          }`}
        >
          {cliente.nombre}
        </span>
      ),
    },
    {
      key: "correo",
      header: "Correo",
      width: "w-1/5",
      render: (cliente) => (
        <span className="block truncate text-neutral-500 dark:text-mist-400">
          {cliente.email || "-"}
        </span>
      ),
    },
    {
      key: "direccion",
      header: "Dirección",
      width: "w-auto",
      render: (cliente) => (
        <span className="block truncate">{cliente.direccion || "-"}</span>
      ),
    },
    {
      key: "moneda",
      header: "Moneda",
      width: "w-24",
      render: (cliente) => <Badge>{cliente.moneda}</Badge>,
    },
    {
      key: "estado",
      header: "Estado",
      width: "w-32",
      render: (cliente) => (
        <Badge variant={cliente.estado === "Activo" ? "success" : "neutral"}>
          {cliente.estado}
        </Badge>
      ),
    },
    {
      key: "acciones",
      header: "Acciones",
      width: "w-36",
      render: (cliente) => (
        <Acciones
          cliente={cliente}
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
          data={clientes}
          loading={cargandoInicial}
          empty={
            <EmptyState
              icono={<Building2 size={28} />}
              titulo="No se encontraron clientes."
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
              icono={<Building2 size={28} />}
              titulo="No se encontraron clientes."
            />
          ) : (
            clientes.map((cliente) => (
              <div key={cliente.id} className="flex flex-col gap-3 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p
                      className={`m-0 truncate text-sm font-medium ${
                        cliente.estado === "Archivado"
                          ? "text-neutral-400 dark:text-mist-400"
                          : "text-neutral-900 dark:text-mist-50"
                      }`}
                    >
                      {cliente.nombre}
                    </p>
                    <p className="m-0 mt-0.5 truncate text-xs text-neutral-500 dark:text-mist-400">
                      {cliente.email || cliente.direccion || "-"}
                    </p>
                  </div>
                  <Badge
                    variant={
                      cliente.estado === "Activo" ? "success" : "neutral"
                    }
                  >
                    {cliente.estado}
                  </Badge>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <Badge>{cliente.moneda}</Badge>
                  <Acciones
                    cliente={cliente}
                    onEditar={onEditar}
                    onArchivar={onArchivar}
                    onRestaurar={onRestaurar}
                    onEliminar={onEliminar}
                  />
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
