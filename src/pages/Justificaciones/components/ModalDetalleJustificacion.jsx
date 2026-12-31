import { useState } from "react";
import { ImageOff } from "lucide-react";
import Button from "../../../shared/Button";
import Form from "../../../shared/Form";
import EstadoJustificacion from "./EstadoJustificacion";
import {
  dniUsuario,
  formatearFecha,
  nombreUsuario,
  normalizarEstado,
  textoTipo,
  urlEvidencia,
} from "../utils/justificacionesUtils";

function ImagenEvidencia({ url }) {
  const [fallo, setFallo] = useState(false);

  if (!url || fallo) {
    return (
      <div className="flex h-64 w-full flex-col items-center justify-center gap-2 text-steel-500">
        <ImageOff size={32} />
        <span className="text-sm">
          {url ? "No se pudo cargar la imagen" : "Sin imagen adjunta"}
        </span>
      </div>
    );
  }

  return (
    <img
      src={url}
      alt=""
      onError={() => setFallo(true)}
      className="max-h-128 w-full object-contain"
    />
  );
}

export default function ModalDetalleJustificacion({
  justificacion,
  resolviendo,
  onCerrar,
  onAceptar,
  onRechazar,
}) {
  if (!justificacion) return null;

  const estado = normalizarEstado(justificacion);
  const pendiente = estado === "PENDIENTE";
  const dni = dniUsuario(justificacion);
  const evidencia = urlEvidencia(justificacion);

  return (
    <Form
      abierto
      titulo="Detalle de justificación"
      onCerrar={onCerrar}
      className="max-w-5xl"
    >
      <div className="flex min-h-full flex-col">
        <div className="grid gap-5 p-5 lg:grid-cols-2 lg:gap-8 lg:p-6">
          <div className="flex items-center justify-center overflow-hidden rounded-xl border border-steel-800 bg-steel-950">
            <ImagenEvidencia key={evidencia} url={evidencia} />
          </div>

          <div className="flex min-w-0 flex-col gap-5">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="break-words text-base font-medium text-steel-50">
                  {nombreUsuario(justificacion)}
                </p>
                {dni && (
                  <p className="mt-1 break-words text-sm text-steel-400">
                    DNI {dni}
                  </p>
                )}
              </div>
              <EstadoJustificacion estado={estado} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-steel-800 bg-steel-850 px-3 py-2.5">
                <p className="text-xs text-steel-400">Tipo</p>
                <p className="mt-1 break-words text-sm text-steel-100">
                  {textoTipo(justificacion)}
                </p>
              </div>
              <div className="rounded-lg border border-steel-800 bg-steel-850 px-3 py-2.5">
                <p className="text-xs text-steel-400">Fecha</p>
                <p className="mt-1 text-sm text-steel-100">
                  {formatearFecha(justificacion.fecha)}
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs text-steel-400">Asunto</p>
              <p className="mt-1 break-words text-base font-medium text-steel-50">
                {justificacion.asunto || "Sin asunto"}
              </p>
            </div>

            <div>
              <p className="text-xs text-steel-400">Mensaje</p>
              <p className="mt-1 whitespace-pre-line break-words text-sm leading-relaxed text-steel-300">
                {justificacion.mensaje || "Sin mensaje"}
              </p>
            </div>

            {!pendiente && (
              <div className="rounded-lg border border-steel-800 bg-steel-850 px-3 py-2.5">
                <p className="text-xs text-steel-400">
                  {justificacion.revisado_por
                    ? `Revisada por ${justificacion.revisado_por}`
                    : "Revisada"}
                </p>
                <p className="mt-1 break-words text-sm text-steel-300">
                  {justificacion.comentario_admin?.trim() || "Sin comentario"}
                </p>
              </div>
            )}
          </div>
        </div>

        {pendiente && (
          <div className="mt-auto flex flex-col-reverse gap-2 border-t border-neutral-200 dark:border-steel-800 px-5 py-4 sm:flex-row sm:justify-end lg:px-6">
            <Button
              variant="secondary"
              onClick={onRechazar}
              disabled={resolviendo}
              className="w-full sm:w-auto"
            >
              Rechazar
            </Button>
            <Button
              onClick={onAceptar}
              disabled={resolviendo}
              className="w-full sm:w-auto"
            >
              Aceptar
            </Button>
          </div>
        )}
      </div>
    </Form>
  );
}
