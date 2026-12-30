import { Pencil, UserCheck, UserX, Users } from "lucide-react";

const ROLES = {
  ADMINISTRADOR: "Administrador",
  ADMINISTRACION: "Administración",
  PRACTICANTE: "Practicante",
};

function RolBadge({ rol }) {
  return (
    <span className="inline-flex items-center rounded-md border border-steel-700 bg-steel-850 px-2 py-0.5 text-xs font-medium text-steel-300">
      {ROLES[rol] || rol}
    </span>
  );
}

function EstadoBadge({ activo }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium ${
        activo ? "text-emerald-400" : "text-steel-400"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          activo ? "bg-emerald-400" : "bg-steel-500"
        }`}
      />
      {activo ? "Activo" : "Inactivo"}
    </span>
  );
}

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
  if (cargando && usuarios.length === 0) {
    return (
      <div className="flex items-center justify-center px-4 py-16 text-sm text-steel-400">
        Cargando usuarios...
      </div>
    );
  }

  if (usuarios.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 px-4 py-16 text-steel-400">
        <Users size={28} />
        <span className="text-sm">No se encontraron usuarios.</span>
      </div>
    );
  }

  return (
    <>
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full table-fixed border-collapse text-left">
          <thead>
            <tr className="border-b border-steel-800 text-xs text-steel-400">
              <th className="w-48 px-5 py-3 font-medium">Nombre</th>
              <th className="w-56 px-5 py-3 font-medium">Correo</th>
              <th className="w-28 px-5 py-3 font-medium">Rol</th>
              <th className="w-28 px-5 py-3 font-medium">Estado</th>
              <th className="w-20 px-5 py-3 text-left font-medium">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {usuarios.map((usuario) => (
              <tr
                key={usuario.id}
                className="border-b border-steel-800 text-sm text-steel-300 last:border-b-0 hover:bg-steel-850"
              >
                <td className="px-5 py-3.5">
                  <span className="font-medium text-steel-50">
                    {usuario.nombre}
                  </span>{" "}
                  {usuario.apellido}
                </td>
                <td className="px-5 py-3.5 text-steel-400">{usuario.email}</td>
                <td className="px-5 py-3.5">
                  <RolBadge rol={usuario.rol} />
                </td>
                <td className="px-5 py-3.5">
                  <EstadoBadge activo={usuario.activo} />
                </td>
                <td className="px-5 py-3.5">
                  <AccionesUsuario
                    usuario={usuario}
                    onEditar={onEditar}
                    onAlternarActivo={onAlternarActivo}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col divide-y divide-steel-800 md:hidden">
        {usuarios.map((usuario) => (
          <div key={usuario.id} className="flex flex-col gap-3 p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-steel-50">
                  {usuario.nombre} {usuario.apellido}
                </p>
                <p className="mt-0.5 truncate text-xs text-steel-400">
                  {usuario.email}
                </p>
              </div>
              <EstadoBadge activo={usuario.activo} />
            </div>
            <div className="flex items-center justify-between gap-3">
              <RolBadge rol={usuario.rol} />
              <AccionesUsuario
                usuario={usuario}
                onEditar={onEditar}
                onAlternarActivo={onAlternarActivo}
              />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
