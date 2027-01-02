import { Pencil, UserCheck, UserX, Users } from "lucide-react";
import Badge from "../../../shared/Badge";
import EmptyState from "../../../shared/EmptyState";
import Table from "../../../shared/table/Table";

const ROLES = {
  ADMINISTRADOR: "Administrador",
  ADMINISTRACION: "Administración",
  PRACTICANTE: "Practicante",
};

function AccionesUsuario({ usuario, onEditar, onAlternarActivo }) {
  const etiquetaEstado = usuario.activo ? "Desactivar" : "Activar";

  return (
    <div className="flex items-start justify-start gap-1">
      <button
        type="button"
        onClick={() => onEditar(usuario)}
        title="Editar"
        className="accion"
      >
        <Pencil size={16} />
      </button>
      <button
        type="button"
        onClick={() => onAlternarActivo(usuario)}
        title={etiquetaEstado}
        className="accion"
      >
        {usuario.activo ? <UserX size={16} /> : <UserCheck size={16} />}
      </button>
    </div>
  );
}

export default function UsuariosTabla({
  usuarios = [],
  cargando = false,
  onEditar,
  onAlternarActivo,
}) {
  const cargandoInicial = cargando && usuarios.length === 0;
  const sinDatos = !cargandoInicial && usuarios.length === 0;

  const columnas = [
    {
      key: "nombre",
      header: "Nombre",
      width: "w-1/3",
      render: (usuario) => (
        <>
          <span className="font-medium text-neutral-900 dark:text-mist-50">
            {usuario.nombre}
          </span>{" "}
          <span className="text-neutral-700 dark:text-mist-200">
            {usuario.apellido}
          </span>
        </>
      ),
    },
    {
      key: "correo",
      header: "Correo",
      width: "w-auto",
      render: (usuario) => (
        <span className="text-neutral-500 dark:text-mist-400">
          {usuario.email}
        </span>
      ),
    },
    {
      key: "rol",
      header: "Rol",
      width: "w-40",
      render: (usuario) => <Badge>{ROLES[usuario.rol] || usuario.rol}</Badge>,
    },
    {
      key: "estado",
      header: "Estado",
      width: "w-32",
      render: (usuario) => (
        <Badge variant={usuario.activo ? "success" : "neutral"}>
          {usuario.activo ? "Activo" : "Inactivo"}
        </Badge>
      ),
    },
    {
      key: "acciones",
      header: "Acciones",
      width: "w-28",
      render: (usuario) => (
        <AccionesUsuario
          usuario={usuario}
          onEditar={onEditar}
          onAlternarActivo={onAlternarActivo}
        />
      ),
    },
  ];

  return (
    <>
      <div className="hidden md:block">
        <Table
          columns={columnas}
          data={usuarios}
          loading={cargandoInicial}
          empty={
            <EmptyState
              icono={<Users size={28} />}
              titulo="No se encontraron usuarios."
            />
          }
        />
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white md:hidden dark:border-mist-800 dark:bg-mist-900">
        <div className="flex flex-col divide-y divide-neutral-200 dark:divide-mist-800">
          {cargandoInicial ? (
            Array.from({ length: 5 }).map((_, indice) => (
              <div key={indice} className="flex flex-col gap-2 p-4">
                <div className="h-4 w-40 rounded bg-neutral-100 dark:bg-mist-850" />
                <div className="h-3 w-28 rounded bg-neutral-100 dark:bg-mist-850" />
              </div>
            ))
          ) : sinDatos ? (
            <EmptyState
              icono={<Users size={28} />}
              titulo="No se encontraron usuarios."
            />
          ) : (
            usuarios.map((usuario) => (
              <div key={usuario.id} className="flex flex-col gap-3 p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="m-0 truncate text-sm font-medium text-neutral-900 dark:text-mist-50">
                      {usuario.nombre} {usuario.apellido}
                    </p>
                    <p className="m-0 mt-0.5 truncate text-xs text-neutral-500 dark:text-mist-400">
                      {usuario.email}
                    </p>
                  </div>
                  <Badge variant={usuario.activo ? "success" : "neutral"}>
                    {usuario.activo ? "Activo" : "Inactivo"}
                  </Badge>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <Badge>{ROLES[usuario.rol] || usuario.rol}</Badge>
                  <AccionesUsuario
                    usuario={usuario}
                    onEditar={onEditar}
                    onAlternarActivo={onAlternarActivo}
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
