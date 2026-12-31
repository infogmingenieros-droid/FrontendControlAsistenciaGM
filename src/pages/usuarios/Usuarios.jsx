import { Plus } from "lucide-react";
import ModalConfirm from "../../components/ModalConfirm/ModalConfirm";
import Button from "../../shared/Button";
import PageHeader from "../../shared/PageHeader";
import ModalUsuario from "./components/ModalUsuario";
import UsuariosFiltros from "./components/UsuariosFiltros";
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
      <PageHeader
        title="Usuarios"
        description="Gestiona las cuentas del personal y sus permisos."
        actions={
          <Button onClick={abrirCrear} className="w-full sm:w-auto">
            <Plus size={16} />
            Nuevo usuario
          </Button>
        }
      />

      <UsuariosFiltros
        filtroRol={filtroRol}
        onFiltroRolChange={setFiltroRol}
        busqueda={busqueda}
        onBusquedaChange={setBusqueda}
      />

      <UsuariosTabla
        usuarios={usuarios}
        cargando={cargando}
        onEditar={abrirEditar}
        onAlternarActivo={alternarActivo}
      />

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
