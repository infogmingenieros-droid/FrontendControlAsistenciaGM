import ModalConfirm from "../../components/ModalConfirm/ModalConfirm";
import ModalUsuario from "./components/ModalUsuario";
import UsuariosFiltros from "./components/UsuariosFiltros";
import UsuariosHeader from "./components/UsuariosHeader";
import UsuariosTabla from "./components/UsuariosTabla";
import { useUsuarios } from "./hooks/useUsuarios";

export default function Usuarios() {
  const {
    usuarios,
    cargando,
    filtroRol,
    setFiltroRol,
    busqueda,
    setBusqueda,
    modalAbierto,
    usuarioEditando,
    formData,
    guardando,
    mostrarPassword,
    alternarPassword,
    abrirCrear,
    abrirEditar,
    cerrarModal,
    actualizarCampo,
    guardarUsuario,
    alternarActivo,
    solicitarEliminar,
    confirm,
    cerrarConfirm,
    ejecutarConfirm,
  } = useUsuarios();

  return (
    <div className="mx-auto w-full max-w-7xl">
      <UsuariosHeader onNuevo={abrirCrear} />

      <UsuariosFiltros
        filtroRol={filtroRol}
        onFiltroRolChange={setFiltroRol}
        busqueda={busqueda}
        onBusquedaChange={setBusqueda}
      />

      <div className="overflow-hidden rounded-xl border border-steel-800 bg-steel-900">
        <UsuariosTabla
          usuarios={usuarios}
          cargando={cargando}
          onEditar={abrirEditar}
          onAlternarActivo={alternarActivo}
        />
      </div>

      <ModalUsuario
        abierto={modalAbierto}
        usuarioEditando={usuarioEditando}
        formData={formData}
        guardando={guardando}
        mostrarPassword={mostrarPassword}
        onCambiarCampo={actualizarCampo}
        onAlternarPassword={alternarPassword}
        onGuardar={guardarUsuario}
        onCerrar={cerrarModal}
        onEliminar={solicitarEliminar}
      />

      <ModalConfirm
        abierto={confirm.abierto}
        titulo={confirm.titulo}
        mensaje={confirm.mensaje}
        textoConfirmar={confirm.textoConfirmar}
        tipo={confirm.tipo}
        onConfirmar={ejecutarConfirm}
        onCancelar={cerrarConfirm}
      />
    </div>
  );
}
