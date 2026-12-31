import { useState } from "react";
import Button from "../../shared/Button";
import Form from "../../shared/Form";
import Textarea from "../../shared/Textarea";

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
    <Form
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
          <div className="mt-3 flex flex-col gap-1.5">
            <Textarea
              label="Comentario"
              value={comentario}
              onChange={(evento) => {
                setComentario(evento.target.value);
                if (evento.target.value.trim()) setErrorComentario("");
              }}
              rows={4}
            />
            {errorComentario && (
              <span className="text-xs text-red-400">
                {errorComentario}
              </span>
            )}
          </div>
        )}
      </div>
      <div className="flex justify-end gap-2 border-t border-neutral-200 dark:border-steel-800 px-5 py-4">
        <Button variant="secondary" onClick={cancelar}>
          {textoCancelar}
        </Button>
        <Button onClick={confirmar}>{textoConfirmar}</Button>
      </div>
    </Form>
  );
}
