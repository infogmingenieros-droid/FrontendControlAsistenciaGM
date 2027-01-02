const TARJETAS = [
  { clave: "total", etiqueta: "Registros", obtener: (r) => r?.total ?? "—" },
  {
    clave: "usuarios",
    etiqueta: "Usuarios activos",
    obtener: (r) => r?.usuarios_activos ?? "—",
  },
  {
    clave: "crear",
    etiqueta: "Creaciones",
    obtener: (r) => r?.por_accion?.CREAR ?? 0,
  },
  {
    clave: "editar",
    etiqueta: "Ediciones",
    obtener: (r) => r?.por_accion?.EDITAR ?? 0,
  },
  {
    clave: "eliminar",
    etiqueta: "Eliminaciones",
    obtener: (r) => r?.por_accion?.ELIMINAR ?? 0,
  },
];

export default function AuditoriaResumen({ resumen }) {
  return (
    <div className="mb-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {TARJETAS.map((t) => (
        <div
          key={t.clave}
          className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-mist-800 dark:bg-mist-900"
        >
          <p className="m-0 text-xs font-medium text-neutral-500 dark:text-mist-400">
            {t.etiqueta}
          </p>
          <p className="m-0 mt-2 text-2xl font-medium text-neutral-900 dark:text-mist-50">
            {t.obtener(resumen)}
          </p>
        </div>
      ))}
    </div>
  );
}
