import PanelMarca from "../../shared/PanelMarca";
import FormularioRegistro from "./components/FormularioRegistro";
import { useRegister } from "./hooks/useRegister";

export default function Register() {
  const {
    formData,
    error,
    guardando,
    mostrarPassword,
    mostrarConfirmacion,
    actualizarCampo,
    alternarPassword,
    alternarConfirmacion,
    enviarRegistro,
    irALogin,
  } = useRegister();

  return (
    <div className="flex min-h-screen w-full gap-6 bg-white p-4 dark:bg-steel-950">
      <PanelMarca />

      <FormularioRegistro
        formData={formData}
        error={error}
        guardando={guardando}
        mostrarPassword={mostrarPassword}
        mostrarConfirmacion={mostrarConfirmacion}
        onCambiarCampo={actualizarCampo}
        onAlternarPassword={alternarPassword}
        onAlternarConfirmacion={alternarConfirmacion}
        onEnviar={enviarRegistro}
        onIrALogin={irALogin}
      />
    </div>
  );
}
