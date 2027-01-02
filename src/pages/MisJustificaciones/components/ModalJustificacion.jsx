import { Upload, X } from "lucide-react";
import Button from "../../../shared/Button";
import Input from "../../../shared/Input";
import Form from "../../../shared/Form";
import Select from "../../../shared/Select";
import Textarea from "../../../shared/Textarea";
import { ACCEPT_IMAGEN } from "../../../shared/imagenUtils";
import { useModalJustificacion } from "../hooks/useModalJustificacion";
import { MOTIVOS } from "../utils/justificacionModalUtils";

function ErrorCampo({ children }) {
  if (!children) return null;
  return <span className="text-xs text-red-400">{children}</span>;
}

export default function ModalJustificacion({
  abierto = false,
  motivoInicial = "Falta",
  fechaInicial,
  minutosTarde,
  justificacionEditando = null,
  onCerrar,
  onEnviada,
}) {
  const {
    form,
    archivo,
    vistaPrevia,
    errores,
    enviando,
    optimizando,
    editando,
    fechaMin,
    fechaMax,
    inputArchivoRef,
    cambiarCampo,
    seleccionarArchivo,
    quitarArchivo,
    cerrar,
    enviar,
  } = useModalJustificacion({
    abierto,
    motivoInicial,
    fechaInicial,
    minutosTarde,
    justificacionEditando,
    onCerrar,
    onEnviada,
  });

  const bloqueado = enviando || optimizando;

  return (
    <Form
      abierto={abierto}
      titulo={editando ? "Editar justificación" : "Nueva justificación"}
      onCerrar={cerrar}
      className="max-w-lg"
    >
      <form className="flex flex-col" onSubmit={enviar} noValidate>
        <div className="flex flex-col gap-4 px-5 py-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <Select
                id="justificacion-motivo"
                label="Motivo"
                value={form.motivo}
                onChange={(evento) =>
                  cambiarCampo("motivo", evento.target.value)
                }
                disabled={enviando}
              >
                {MOTIVOS.map((motivo) => (
                  <option key={motivo.valor} value={motivo.valor}>
                    {motivo.etiqueta}
                  </option>
                ))}
              </Select>
              <ErrorCampo>{errores.motivo}</ErrorCampo>
            </div>

            <div className="flex flex-col gap-1.5">
              <Input
                id="justificacion-fecha"
                label="Fecha"
                type="date"
                value={form.fecha}
                min={fechaMin}
                max={fechaMax}
                onChange={(evento) =>
                  cambiarCampo("fecha", evento.target.value)
                }
                disabled={enviando}
              />
              <ErrorCampo>{errores.fecha}</ErrorCampo>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <Input
              id="justificacion-asunto"
              label="Asunto"
              value={form.asunto}
              maxLength={120}
              placeholder="Resumen breve"
              onChange={(evento) => cambiarCampo("asunto", evento.target.value)}
              disabled={enviando}
            />
            <ErrorCampo>{errores.asunto}</ErrorCampo>
          </div>

          <div className="flex flex-col gap-1.5">
            <Textarea
              id="justificacion-mensaje"
              label="Mensaje"
              rows={4}
              value={form.mensaje}
              maxLength={500}
              placeholder="Describe qué ocurrió"
              onChange={(evento) =>
                cambiarCampo("mensaje", evento.target.value)
              }
              disabled={enviando}
            />
            <ErrorCampo>{errores.mensaje}</ErrorCampo>
          </div>

          <div className="flex flex-col gap-1.5">
            <input
              ref={inputArchivoRef}
              className="hidden"
              type="file"
              accept={ACCEPT_IMAGEN}
              onChange={seleccionarArchivo}
              disabled={bloqueado}
            />
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <Button
                variant="secondary"
                onClick={() => inputArchivoRef.current?.click()}
                disabled={bloqueado}
                className="w-full sm:w-auto"
              >
                <Upload size={16} />
                {optimizando
                  ? "Optimizando..."
                  : vistaPrevia
                    ? "Cambiar imagen"
                    : "Subir imagen (opcional)"}
              </Button>
              {vistaPrevia && (
                <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-mist-700 bg-mist-850 p-1.5">
                  <img
                    src={vistaPrevia}
                    alt=""
                    className="h-8 w-8 rounded-md object-cover"
                  />
                  <span
                    className="min-w-0 flex-1 truncate text-xs text-mist-300"
                    title={archivo?.name}
                  >
                    {archivo?.name}
                  </span>
                  <button
                    type="button"
                    onClick={quitarArchivo}
                    disabled={enviando}
                    title="Quitar imagen"
                    className="accion"
                  >
                    <X size={16} />
                  </button>
                </div>
              )}
            </div>
            <ErrorCampo>{errores.adjunto}</ErrorCampo>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-2 border-t border-neutral-200 dark:border-mist-800 px-5 py-4 sm:flex-row sm:justify-end">
          <Button
            variant="secondary"
            onClick={cerrar}
            disabled={enviando}
            className="w-full sm:w-auto"
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            disabled={bloqueado}
            className="w-full sm:w-auto"
          >
            {enviando ? "Enviando..." : editando ? "Guardar cambios" : "Enviar"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
