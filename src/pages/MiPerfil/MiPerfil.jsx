import ModalCrearHorario from "../../components/ModalCrearHorario/ModalCrearHorario";
import ModalVerHorario from "../../components/ModalVerHorario/ModalVerHorario";
import { construirUrlAvatar } from "../../hooks/useUsuarioActual";
import PageHeader from "../../shared/PageHeader";
import MiPerfilSkeleton from "./components/MiPerfilSkeleton";
import PerfilFormulario from "./components/PerfilFormulario";
import PerfilIdentidad from "./components/PerfilIdentidad";
import { useMiPerfil } from "./hooks/useMiPerfil";

export default function MiPerfil() {
  const {
    datos,
    errores,
    editando,
    cargando,
    guardando,
    subiendoAvatar,
    avatarVersion,
    avatarFallidoUrl,
    modalVerHorario,
    modalCrearHorario,
    miHorario,
    cargandoHorario,
    setMiHorario,
    inputArchivoRef,
    cambiarCampo,
    iniciarEdicion,
    cancelarEdicion,
    guardarCambios,
    seleccionarFoto,
    cambiarFoto,
    marcarAvatarFallida,
    abrirVerHorario,
    abrirCrearHorario,
    cerrarModales,
    editarHorarioDesdeVista,
    recargarHorario,
  } = useMiPerfil();

  const iniciales =
    `${datos.nombre.charAt(0) || "?"}${datos.apellido.charAt(0) || ""}`.toUpperCase();
  const urlAvatar = construirUrlAvatar(datos.avatar_url, avatarVersion);

  return (
    <main className="w-full">
      <div className="mx-auto w-full max-w-5xl">
        <PageHeader
          title="Mi perfil"
          description="Consulta y actualiza tu información personal."
        />

        {cargando ? (
          <MiPerfilSkeleton />
        ) : (
          <>
            <div className="flex flex-col gap-4">
              <PerfilIdentidad
                datos={datos}
                iniciales={iniciales}
                urlAvatar={urlAvatar}
                avatarFallidoUrl={avatarFallidoUrl}
                onAvatarError={marcarAvatarFallida}
                subiendoAvatar={subiendoAvatar}
                onSeleccionarFoto={seleccionarFoto}
                onArchivoChange={cambiarFoto}
                inputArchivoRef={inputArchivoRef}
                onAbrirVerHorario={abrirVerHorario}
                onAbrirCrearHorario={abrirCrearHorario}
              />
              <PerfilFormulario
                datos={datos}
                errores={errores}
                editando={editando}
                guardando={guardando}
                onCampoChange={cambiarCampo}
                onIniciarEdicion={iniciarEdicion}
                onCancelarEdicion={cancelarEdicion}
                onSubmit={guardarCambios}
              />
            </div>

            {modalVerHorario && (
              <ModalVerHorario
                horario={miHorario}
                cargando={cargandoHorario}
                onClose={cerrarModales}
                onEdit={editarHorarioDesdeVista}
                onHorarioActualizado={setMiHorario}
              />
            )}
            {modalCrearHorario && (
              <ModalCrearHorario
                horario={miHorario}
                onClose={cerrarModales}
                onSaved={recargarHorario}
              />
            )}
          </>
        )}
      </div>
    </main>
  );
}
