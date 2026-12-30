import ModalJustificacion from "../../components/ModalJustificacion/ModalJustificacion";
import ListaMisJustificaciones from "./components/ListaMisJustificaciones";
import { useMisJustificaciones } from "./hooks/useMisJustificaciones";

function MisJustificaciones() {
  const {
    modal,
    justificaciones,
    cargando,
    error,
    abrirFalta,
    abrirEdicion,
    cerrarModal,
    alEnviar,
    intentoSiguiente,
  } = useMisJustificaciones();

  return (
    <div className="mx-auto w-full max-w-7xl text-steel-200">
      <div className="mb-4">
        <p className="mb-1 text-xs font-semibold tracking-wide text-sky-400">CONTROL PERSONAL</p>
        <h1 className="m-0 text-2xl font-normal text-white sm:text-3xl">Mis justificaciones</h1>
        <p className="mt-1 text-sm text-slate-400">Revisa y envía tus justificaciones.</p>
      </div>

      <ListaMisJustificaciones
        justificaciones={justificaciones}
        cargando={cargando}
        error={error}
        onJustificarFalta={abrirFalta}
        onEditarJustificacion={abrirEdicion}
      />

      {modal && (
        <ModalJustificacion
          abierto={Boolean(modal)}
          motivoInicial={modal.motivo}
          fechaInicial={modal.fecha}
          intentoNumero={modal.intentoNumero || intentoSiguiente}
          justificacionEditando={modal.justificacionEditando}
          justificaciones={justificaciones}
          onCerrar={cerrarModal}
          onEnviada={alEnviar}
        />
      )}
    </div>
  );
}

export default MisJustificaciones;
