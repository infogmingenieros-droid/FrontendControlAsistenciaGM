import { useState } from "react";
import Button from "../../shared/Button";
import Modal from "../../shared/Modal";

export default function ModalConfirm({
  abierto,
  titulo = "¿Estás seguro?",
  mensaje,
  textoConfirmar = "Confirmar",
  textoCancelar = "Cancelar",
  onConfirmar,
  onCancelar,
  requiereComentario = false,
}) {
  const [comentario, setComentario] = useState("");
  const [errorComentario, setErrorComentario] = useState("");

  const limpiar = () => {
    setComentario("");
    setErrorComentario("");
  };

  const cancelar = () => {
    limpiar();
    onCancelar?.();
  };

  const confirmar = () => {
    if (requiereComentario && !comentario.trim()) {
      setErrorComentario("El comentario es obligatorio");
      return;
    }
    const texto = comentario.trim();
    limpiar();
    onConfirmar?.(requiereComentario ? texto : undefined);
  };

  return (
    <Modal
      abierto={abierto}
      titulo={titulo}
      onCerrar={cancelar}
      className="max-w-lg"
    >
      <div className="px-5 py-4 text-sm leading-relaxed text-steel-300">
        {typeof mensaje === "string" ? (
          <p className="m-0">{mensaje}</p>
        ) : (
          mensaje
        )}
        {requiereComentario && (
          <label className="mt-3 flex flex-col gap-2 text-steel-200">
            Comentario
            <textarea
              value={comentario}
              onChange={(evento) => {
                setComentario(evento.target.value);
                if (evento.target.value.trim()) setErrorComentario("");
              }}
              rows={4}
              className="w-full resize-y rounded-xl border border-steel-700 bg-steel-850 p-3 text-sm text-steel-100 outline-none focus:border-steel-400"
            />
            {errorComentario && (
              <span className="text-xs text-red-400">
                {errorComentario}
              </span>
            )}
          </label>
        )}
      </div>
      <div className="flex justify-end gap-2 border-t border-steel-800 px-5 py-4">
        <Button variant="secondary" onClick={cancelar}>
          {textoCancelar}
        </Button>
        <Button onClick={confirmar}>{textoConfirmar}</Button>
      </div>
    </Modal>
  );
}
