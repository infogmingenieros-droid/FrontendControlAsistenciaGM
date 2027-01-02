import { Calendar, Camera, Mail, Pencil } from "lucide-react";
import Badge from "../../../shared/Badge";
import Button from "../../../shared/Button";
import { ACCEPT_IMAGEN } from "../../../shared/imagenUtils";

export default function PerfilIdentidad({
  datos,
  iniciales,
  urlAvatar,
  avatarFallidoUrl,
  onAvatarError,
  subiendoAvatar,
  onSeleccionarFoto,
  onArchivoChange,
  inputArchivoRef,
  onAbrirVerHorario,
  onAbrirCrearHorario,
}) {
  const nombreCompleto = [datos.nombre, datos.apellido]
    .filter(Boolean)
    .join(" ");

  return (
    <section className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-mist-800 dark:bg-mist-900">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-neutral-200 bg-neutral-100 dark:border-mist-700 dark:bg-mist-800">
            {urlAvatar && avatarFallidoUrl !== urlAvatar ? (
              <img
                src={urlAvatar}
                alt={`Foto de ${nombreCompleto || "perfil"}`}
                onError={() => onAvatarError(urlAvatar)}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-lg font-medium text-neutral-700 dark:text-mist-100">
                {iniciales}
              </span>
            )}
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="m-0 text-lg font-medium text-neutral-900 dark:text-mist-50">
                {nombreCompleto || "Mi perfil"}
              </h2>
              {datos.rol && <Badge variant="info">{datos.rol}</Badge>}
            </div>
            <p className="m-0 mt-1 flex items-center gap-2 text-sm text-neutral-500 dark:text-mist-400">
              <Mail
                size={15}
                className="shrink-0 text-neutral-400 dark:text-mist-500"
              />
              <span className="truncate">{datos.email || "Sin correo"}</span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button
            variant="secondary"
            type="button"
            onClick={onSeleccionarFoto}
            disabled={subiendoAvatar}
          >
            <Camera size={16} />
            {subiendoAvatar ? "Subiendo..." : "Cambiar foto"}
          </Button>
          <Button variant="secondary" type="button" onClick={onAbrirVerHorario}>
            <Calendar size={16} />
            Ver horario
          </Button>
          <Button
            variant="secondary"
            type="button"
            onClick={onAbrirCrearHorario}
          >
            <Pencil size={16} />
            Editar horario
          </Button>
        </div>
      </div>

      <input
        ref={inputArchivoRef}
        type="file"
        accept={ACCEPT_IMAGEN}
        onChange={onArchivoChange}
        className="hidden"
      />
    </section>
  );
}
