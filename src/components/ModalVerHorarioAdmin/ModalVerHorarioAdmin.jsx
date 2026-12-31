import { ImageOff } from "lucide-react";
import EmptyState from "../../shared/EmptyState";
import Modal from "../../shared/Modal";

export default function ModalVerHorarioAdmin({
  abierto,
  usuarioNombre,
  imagenUrl,
  cargando,
  onCerrar,
}) {
  return (
    <Modal
      abierto={abierto}
      titulo={`Horario de ${usuarioNombre || ""}`}
      onCerrar={onCerrar}
    >
      <div className="flex flex-1 items-center justify-center bg-neutral-100 dark:bg-steel-950 p-4">
        {cargando ? (
          <p className="m-0 text-sm text-steel-400">Cargando...</p>
        ) : imagenUrl ? (
          <img
            src={imagenUrl}
            alt={`Horario de ${usuarioNombre || ""}`}
            className="block h-full w-full object-contain rounded-xl"
          />
        ) : (
          <EmptyState
            icono={<ImageOff size={28} />}
            titulo="No hay imagen disponible."
          />
        )}
      </div>
    </Modal>
  );
}
