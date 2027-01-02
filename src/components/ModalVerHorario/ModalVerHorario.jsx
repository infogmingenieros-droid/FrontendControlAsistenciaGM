import { CalendarDays } from "lucide-react";
import Button from "../../shared/Button";
import EmptyState from "../../shared/EmptyState";
import Form from "../../shared/Form";
import { useModalVerHorario } from "./hooks/useModalVerHorario";

const noOp = () => {};

export default function ModalVerHorario({
  abierto = true,
  horario,
  onClose,
  onEdit,
  onCerrar,
  onEditar,
  onHorarioActualizado,
}) {
  const cerrar = onCerrar || onClose || noOp;
  const editar = onEditar || onEdit || cerrar;

  const {
    descargando,
    imagenUrl,
    tieneImagen,
    tieneHorario,
    urlImagenFallida,
    setUrlImagenFallida,
    descargarPDF,
  } = useModalVerHorario({
    horario,
    onHorarioActualizado,
  });

  const manejarCerrar = () => {
    if (!descargando) cerrar();
  };

  return (
    <Form
      abierto={abierto !== false}
      titulo="Mi Horario"
      onCerrar={manejarCerrar}
      className="max-w-4xl"
    >
      <div className="flex flex-col gap-4 p-5">
        {tieneImagen && urlImagenFallida !== imagenUrl ? (
          <img
            className="block h-auto w-full rounded-xl object-contain"
            src={imagenUrl}
            alt="Mi horario"
            onError={() => setUrlImagenFallida(imagenUrl)}
          />
        ) : tieneImagen && urlImagenFallida === imagenUrl ? (
          <EmptyState
            icono={<CalendarDays size={28} />}
            titulo="No se pudo cargar la imagen."
            descripcion="Puede estar en proceso de generación."
          />
        ) : !imagenUrl ? (
          <EmptyState
            icono={<CalendarDays size={28} />}
            titulo="Aún no has creado tu horario."
            descripcion="Usa el botón Crear Horario en tu perfil."
            acciones={
              <Button variant="primary" onClick={editar}>
                Crear ahora
              </Button>
            }
          />
        ) : null}

        {(tieneHorario || tieneImagen) && (
          <div className="flex flex-wrap items-center justify-end gap-2 border-t border-neutral-200 pt-4 dark:border-mist-900">
            <Button variant="secondary" onClick={editar} disabled={descargando}>
              Editar
            </Button>
            {tieneImagen && (
              <Button
                variant="primary"
                onClick={descargarPDF}
                disabled={descargando}
              >
                {descargando ? "Generando PDF..." : "Descargar PDF"}
              </Button>
            )}
          </div>
        )}
      </div>
    </Form>
  );
}
