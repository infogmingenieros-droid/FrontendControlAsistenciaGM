import Button from "../../../shared/Button";
import Input from "../../../shared/Input";
import Modal from "../../../shared/Modal";
import { useEditarTiempo } from "../hooks/useEditarTiempo";

export default function EditarTiempoModal({ registro, onClose, onGuardado }) {
  const {
    inicio,
    setInicio,
    fin,
    setFin,
    descripcion,
    setDescripcion,
    motivo,
    setMotivo,
    guardando,
    guardar,
  } = useEditarTiempo(registro, onGuardado, onClose);

  return (
    <Modal
      abierto
      titulo="Editar tiempo"
      onCerrar={onClose}
      className="max-w-lg"
    >
      <form onSubmit={guardar} className="flex flex-col">
        <div className="flex flex-col gap-4 px-5 py-4">
          <p className="m-0 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-300">
            Esta acción quedará registrada en auditoría.
          </p>

          <Input
            label="Inicio"
            type="datetime-local"
            value={inicio}
            onChange={(evento) => setInicio(evento.target.value)}
          />

          <Input
            label="Fin"
            type="datetime-local"
            value={fin}
            onChange={(evento) => setFin(evento.target.value)}
          />

          <Input
            label="Descripción"
            value={descripcion}
            onChange={(evento) => setDescripcion(evento.target.value)}
          />

          <label className="flex flex-col gap-1.5">
            <span className="text-sm text-steel-300">
              Motivo de la edición *
            </span>
            <textarea
              value={motivo}
              onChange={(evento) => setMotivo(evento.target.value)}
              placeholder="Ej: Usuario olvidó detener el timer al salir a almorzar"
              rows={3}
              className="w-full resize-y rounded-xl border border-steel-700 bg-steel-850 px-3 py-2 text-sm text-steel-100 outline-none placeholder:text-steel-500 focus:border-steel-400"
            />
          </label>
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-steel-800 px-5 py-4 sm:flex-row sm:justify-end">
          <Button
            variant="secondary"
            onClick={onClose}
            className="w-full sm:w-auto"
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            disabled={guardando || motivo.trim().length < 10}
            className="w-full sm:w-auto"
          >
            {guardando ? "Guardando..." : "Guardar cambios"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
