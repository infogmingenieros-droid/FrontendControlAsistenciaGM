import {
  Briefcase,
  Calendar,
  Check,
  IdCard,
  Mail,
  MapPin,
  Pencil,
  Phone,
  User,
  X,
} from "lucide-react";
import Button from "../../../shared/Button";
import Input from "../../../shared/Input";

const CAMPOS = [
  {
    id: "nombre",
    etiqueta: "Nombres",
    icono: User,
    tipo: "text",
    autoComplete: "given-name",
    maxLength: 100,
  },
  {
    id: "apellido",
    etiqueta: "Apellidos",
    icono: User,
    tipo: "text",
    autoComplete: "family-name",
    maxLength: 100,
  },
  {
    id: "email",
    etiqueta: "Correo electrónico",
    icono: Mail,
    tipo: "email",
    autoComplete: "email",
    maxLength: 255,
  },
  {
    id: "puesto",
    etiqueta: "Carrera",
    icono: Briefcase,
    tipo: "text",
    maxLength: 100,
  },
  {
    id: "telefono",
    etiqueta: "Teléfono",
    icono: Phone,
    tipo: "tel",
    autoComplete: "tel",
    maxLength: 30,
  },
  {
    id: "dni",
    etiqueta: "Documento / DNI",
    icono: IdCard,
    tipo: "text",
    maxLength: 8,
  },
  {
    id: "direccion",
    etiqueta: "Dirección",
    icono: MapPin,
    tipo: "text",
    autoComplete: "street-address",
    maxLength: 255,
    completo: true,
  },
  {
    id: "fecha_nacimiento",
    etiqueta: "Fecha de nacimiento",
    icono: Calendar,
    tipo: "date",
  },
  {
    id: "fecha_inicio_practicas",
    etiqueta: "Fecha de inicio de prácticas",
    icono: Calendar,
    tipo: "date",
  },
];

export default function PerfilFormulario({
  datos,
  errores,
  editando,
  guardando,
  onCampoChange,
  onIniciarEdicion,
  onCancelarEdicion,
  onSubmit,
}) {
  return (
    <section className="rounded-2xl border border-neutral-200 bg-white dark:border-mist-800 dark:bg-mist-900">
      <div className="flex flex-col gap-3 border-b border-neutral-200 px-5 py-4 sm:flex-row sm:items-start sm:justify-between dark:border-mist-800">
        <div>
          <h2 className="m-0 text-base font-medium text-neutral-900 dark:text-mist-50">
            Datos personales
          </h2>
          <p className="m-0 mt-1 text-sm text-neutral-500 dark:text-mist-400">
            Información asociada a tu cuenta.
          </p>
        </div>
        {!editando && (
          <Button variant="secondary" type="button" onClick={onIniciarEdicion}>
            <Pencil size={16} />
            Editar perfil
          </Button>
        )}
      </div>

      <form onSubmit={onSubmit} noValidate>
        <div className="grid gap-4 p-5 sm:grid-cols-2">
          {CAMPOS.map((campo) => {
            const Icono = campo.icono;
            const error = errores[campo.id];

            return (
              <div
                key={campo.id}
                className={campo.completo ? "sm:col-span-2" : ""}
              >
                <Input
                  id={`perfil-${campo.id}`}
                  label={campo.etiqueta}
                  type={campo.tipo}
                  value={datos[campo.id]}
                  disabled={!editando || guardando}
                  maxLength={campo.maxLength}
                  onChange={(evento) =>
                    onCampoChange(campo.id, evento.target.value)
                  }
                  autoComplete={campo.autoComplete}
                  icon={<Icono size={16} />}
                  className={
                    error
                      ? "border-red-300 focus:border-red-400 dark:border-red-800"
                      : ""
                  }
                />
                {error && (
                  <p className="m-0 mt-1 text-xs text-red-600 dark:text-red-400">
                    {error}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {editando && (
          <div className="flex flex-col-reverse gap-2 border-t border-neutral-200 p-5 sm:flex-row sm:justify-end dark:border-mist-800">
            <Button
              variant="secondary"
              type="button"
              onClick={onCancelarEdicion}
              disabled={guardando}
            >
              <X size={16} />
              Cancelar
            </Button>
            <Button type="submit" disabled={guardando}>
              <Check size={16} />
              {guardando ? "Guardando..." : "Guardar cambios"}
            </Button>
          </div>
        )}
      </form>
    </section>
  );
}
