import { useEffect } from "react";
import { X } from "lucide-react";

export default function ModalVerHorarioAdmin({
  abierto,
  usuarioNombre,
  imagenUrl,
  cargando,
  onCerrar,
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
      {cargando ? (
        <p className="m-0 text-sm text-mist-200">Cargando...</p>
      ) : imagenUrl ? (
        <img
          src={imagenUrl}
          alt={`Horario de ${usuarioNombre || ""}`}
          className="max-h-2/3 max-w-2/3 rounded-xl object-contain"
          onClick={(evento) => evento.stopPropagation()}
        />
      ) : (
        <p className="m-0 text-sm text-mist-200">No hay imagen disponible.</p>
      )}
      <button
        type="button"
        onClick={onCerrar}
        className="absolute right-4 top-4 inline-flex cursor-pointer items-center justify-center rounded-lg border-0 bg-transparent p-1.5 text-mist-50 hover:bg-mist-800 hover:text-mist-50"
        title="Cerrar"
      >
        <X size={20} />
      </button>
    </div>
  );
}
