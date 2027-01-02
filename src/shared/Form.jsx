import { useEffect } from "react";
import { X } from "lucide-react";

export default function Form({
  abierto,
  titulo,
  onCerrar,
  className = "max-w-md",
  children,
}) {
  useEffect(() => {
    if (!abierto) return;
    const alPresionar = (evento) => {
      if (evento.key === "Escape") onCerrar?.();
    };
    window.addEventListener("keydown", alPresionar);
    return () => window.removeEventListener("keydown", alPresionar);
  }, [abierto, onCerrar]);

  if (!abierto) return null;

  return (
    <div className="bg-modal" onClick={onCerrar}>
      <div
        className={`flex max-h-full w-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-mist-900 dark:bg-mist-950 ${className}`}
        onClick={(evento) => evento.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between gap-4 border-b border-neutral-200 px-5 py-4 dark:border-mist-900">
          <h2 className="m-0 text-base font-medium text-neutral-900 dark:text-mist-200">
            {titulo}
          </h2>
          <button type="button" onClick={onCerrar} className="accion">
            <X size={16} />
          </button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
}
