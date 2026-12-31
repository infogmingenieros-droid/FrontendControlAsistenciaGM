function formatoTiempo(seg = 0) {
  const h = Math.floor(seg / 3600);
  const m = Math.floor((seg % 3600) / 60);
  const s = seg % 60;
  return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
}

export default function PanelKpis({
  tiempoTotal = 0,
  tiempoHoy = 0,
  proyectoPrincipal,
  clientePrincipal,
}) {
  const tarjetas = [
    {
      etiqueta: "Total del periodo",
      valor: formatoTiempo(tiempoTotal),
      detalle: `Hoy: ${formatoTiempo(tiempoHoy)}`,
    },
    { etiqueta: "Proyecto principal", valor: proyectoPrincipal || "—" },
    { etiqueta: "Cliente principal", valor: clientePrincipal || "—" },
  ];

  return (
    <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
      {tarjetas.map((t) => (
        <div
          key={t.etiqueta}
          className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-steel-800 dark:bg-steel-900"
        >
          <p className="m-0 text-xs font-medium text-neutral-500 dark:text-steel-400">
            {t.etiqueta}
          </p>
          <p className="m-0 mt-2 truncate text-2xl font-medium text-neutral-900 dark:text-steel-50">
            {t.valor}
          </p>
          {t.detalle ? (
            <p className="m-0 mt-1 text-xs text-neutral-400 dark:text-steel-500">
              {t.detalle}
            </p>
          ) : null}
        </div>
      ))}
    </div>
  );
}
