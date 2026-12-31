import PanelMarca from "../../shared/PanelMarca";
import FormularioLogin from "./components/FormularioLogin";
import { useLogin } from "./hooks/useLogin";

export default function Login() {
  const {
    email,
    setEmail,
    password,
    setPassword,
    error,
    guardando,
    mostrarPassword,
    alternarPassword,
    enviarLogin,
    irARegistro,
  } = useLogin();

  return (
    <div className="flex min-h-screen w-full gap-6 bg-white p-4 dark:bg-steel-950">
      <PanelMarca />

      <FormularioLogin
        email={email}
        password={password}
        error={error}
        guardando={guardando}
        mostrarPassword={mostrarPassword}
        onCambiarEmail={setEmail}
        onCambiarPassword={setPassword}
        onAlternarPassword={alternarPassword}
        onEnviar={enviarLogin}
        onIrARegistro={irARegistro}
      />
    </div>
  );
}
