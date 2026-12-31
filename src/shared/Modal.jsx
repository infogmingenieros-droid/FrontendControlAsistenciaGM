import { useEffect } from "react";
import { X } from "lucide-react";

export default function Modal({
  abierto,
  titulo,
  onCerrar,
  children,
  className = "max-w-5xl",
}) {
  useEffect(() => {
    if (!abierto) return;
    const alCerrar = (evento) => {
      if (evento.key === "Escape") onCerrar?.();
    };
    window.addEventListener("keydown", alCerrar);
    return () => window.removeEventListener("keydown", alCerrar);
  }, [abierto, onCerrar]);

  if (!abierto) return null;

  return (
    <div className="bg-modal" onClick={onCerrar}>
      <div
        className={`flex max-h-full w-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-steel-850 dark:bg-steel-900 ${className}`}
        onClick={(evento) => evento.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-neutral-200 px-5 py-4 dark:border-steel-850">
          <h2 className="m-0 truncate text-base font-medium text-neutral-900 dark:text-steel-50">
            {titulo}
          </h2>
          <button
            type="button"
            onClick={onCerrar}
            className="accion"
            title="Cerrar"
          >
            <X size={16} />
          </button>
        </div>
        <div className="flex min-h-0 flex-1 flex-col overflow-auto bg-white dark:bg-steel-900">
          {children}
        </div>
      </div>
    </div>
  );
}
