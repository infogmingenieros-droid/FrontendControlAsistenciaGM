import { Eye, EyeOff } from "lucide-react";
import Button from "../../../shared/Button";
import Input from "../../../shared/Input";

export default function FormularioLogin({
  email,
  password,
  error,
  guardando,
  mostrarPassword,
  onCambiarEmail,
  onCambiarPassword,
  onAlternarPassword,
  onEnviar,
  onIrARegistro,
}) {
  return (
    <main className="flex w-full flex-1 items-center justify-center px-2 py-6 lg:w-1/2 lg:px-10">
      <div className="w-full max-w-md">
        <h2 className="mb-8 text-2xl text-neutral-900 dark:text-mist-50">
          Inicia sesión
        </h2>

        <form onSubmit={onEnviar} className="flex flex-col gap-4">
          <Input
            label="Correo"
            type="email"
            placeholder="Ingrese su correo"
            autoComplete="email"
            value={email}
            onChange={(evento) => onCambiarEmail(evento.target.value)}
          />

          <Input
            label="Contraseña"
            type={mostrarPassword ? "text" : "password"}
            placeholder="Ingrese su contraseña"
            autoComplete="current-password"
            value={password}
            onChange={(evento) => onCambiarPassword(evento.target.value)}
            iconoDerecho={
              <button
                type="button"
                onClick={onAlternarPassword}
                title={
                  mostrarPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                }
                className="accion"
              >
                {mostrarPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            }
          />

          {error && (
            <p className="m-0 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-400">
              {error}
            </p>
          )}

          <Button type="submit" disabled={guardando} className="w-full mt-4">
            {guardando ? "Ingresando..." : "Ingresar"}
          </Button>

          <p className="mt-4 text-center text-sm text-neutral-500 dark:text-mist-400">
            ¿No tienes una cuenta?{" "}
            <button
              type="button"
              onClick={onIrARegistro}
              className="cursor-pointer border-0 bg-transparent p-0 text-sm font-medium text-neutral-700 hover:text-neutral-900 dark:text-mist-300 dark:hover:text-mist-200"
            >
              Regístrate
            </button>
          </p>
        </form>
      </div>
    </main>
  );
}
