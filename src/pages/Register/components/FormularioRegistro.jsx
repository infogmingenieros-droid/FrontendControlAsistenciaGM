import { Eye, EyeOff } from "lucide-react";
import Button from "../../../shared/Button";
import Input from "../../../shared/Input";

export default function FormularioRegistro({
  formData,
  error,
  guardando,
  mostrarPassword,
  mostrarConfirmacion,
  onCambiarCampo,
  onAlternarPassword,
  onAlternarConfirmacion,
  onEnviar,
  onIrALogin,
}) {
  return (
    <main className="flex w-full flex-1 items-center justify-center px-2 py-6 lg:w-1/2 lg:px-10">
      <div className="w-full max-w-md">
        <h2 className="mb-8 text-2xl text-neutral-900 dark:text-mist-50">
          Crea tu cuenta
        </h2>

        <form onSubmit={onEnviar} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="Nombres"
              placeholder="Ingrese sus nombres"
              value={formData.nombre}
              onChange={(evento) =>
                onCambiarCampo("nombre", evento.target.value)
              }
            />

            <Input
              label="Apellidos"
              placeholder="Ingrese sus apellidos"
              value={formData.apellido}
              onChange={(evento) =>
                onCambiarCampo("apellido", evento.target.value)
              }
            />
          </div>

          <Input
            label="Correo"
            type="email"
            placeholder="Ingrese su correo"
            value={formData.email}
            onChange={(evento) => onCambiarCampo("email", evento.target.value)}
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              label="Contraseña"
              type={mostrarPassword ? "text" : "password"}
              placeholder="Ingrese su contraseña"
              value={formData.password}
              onChange={(evento) =>
                onCambiarCampo("password", evento.target.value)
              }
              iconoDerecho={
                <button
                  type="button"
                  onClick={onAlternarPassword}
                  title={
                    mostrarPassword
                      ? "Ocultar contraseña"
                      : "Mostrar contraseña"
                  }
                  className="accion"
                >
                  {mostrarPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
            />

            <Input
              label="Confirmar contraseña"
              type={mostrarConfirmacion ? "text" : "password"}
              placeholder="Confirme su contraseña"
              value={formData.confirmPassword}
              onChange={(evento) =>
                onCambiarCampo("confirmPassword", evento.target.value)
              }
              iconoDerecho={
                <button
                  type="button"
                  onClick={onAlternarConfirmacion}
                  title={
                    mostrarConfirmacion
                      ? "Ocultar contraseña"
                      : "Mostrar contraseña"
                  }
                  className="accion"
                >
                  {mostrarConfirmacion ? (
                    <EyeOff size={16} />
                  ) : (
                    <Eye size={16} />
                  )}
                </button>
              }
            />
          </div>

          {error && (
            <p className="m-0 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-400">
              {error}
            </p>
          )}

          <Button type="submit" disabled={guardando} className="w-full mt-4">
            {guardando ? "Registrando..." : "Registrarse"}
          </Button>

          <p className="mt-4 text-center text-sm text-neutral-500 dark:text-mist-400">
            ¿Ya tienes una cuenta?{" "}
            <button
              type="button"
              onClick={onIrALogin}
              className="cursor-pointer border-0 bg-transparent p-0 text-sm font-medium text-neutral-700 hover:text-neutral-900 dark:text-mist-300 dark:hover:text-mist-200"
            >
              Iniciar sesión
            </button>
          </p>
        </form>
      </div>
    </main>
  );
}
