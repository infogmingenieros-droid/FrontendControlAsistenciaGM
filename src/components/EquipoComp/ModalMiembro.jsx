import { useState } from "react";
import toast from "react-hot-toast";
import Input from "../../shared/Input";
import Select from "../../shared/Select";
import "./Equipo.css";

function ModalMiembro({
    cerrar,
    guardar,
    miembroEditar,
    grupos = []
}) {
    const [grupoId, setGrupoId] = useState(
        miembroEditar?.grupo_id || ""
    );

    const [tipoUsuario, setTipoUsuario] = useState(
        miembroEditar?.rol || "MIEMBRO"
    );

    const [estado, setEstado] = useState(
        miembroEditar?.estado || "ACTIVO"
    );

    const [claveTemp, setClaveTemp] = useState("");
    const [email, setEmail] = useState("");

    const guardarMiembro = () => {
        if (miembroEditar) {
            guardar({
                id: miembroEditar.id,
                grupo_id: grupoId ? parseInt(grupoId) : null,
                tipo_usuario: tipoUsuario,
                estado: estado,
                clave_temp: claveTemp || null
            });
        } else {
            if (!email) {
                toast.error("Debes ingresar el correo del usuario");
                return;
            }

            guardar({
                email: email.trim().toLowerCase(),
                grupo_id: grupoId ? parseInt(grupoId) : null,
                tipo_usuario: tipoUsuario,
                estado: estado,
                clave_temp: claveTemp || null
            });
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal-miembro">
                <div className="modal-header">
                    <h2>
                        {miembroEditar ? "Editar miembro" : "Añadir nuevo miembro"}
                    </h2>
                    <button onClick={cerrar}>×</button>
                </div>

                <div className="modal-body">
                    {!miembroEditar && (
                        <>
                            <Input
                                label="Correo del usuario *"
                                type="email"
                                placeholder="Ej: juan@correo.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                            <p className="mensaje-invitacion">
                                Ingresa el correo del usuario registrado que deseas agregar al equipo.
                            </p>
                        </>
                    )}

                    {miembroEditar && (
                        <>
                            <Input
                                label="Nombre"
                                type="text"
                                value={miembroEditar.nombre}
                                disabled
                            />

                            <Input
                                label="Correo"
                                type="text"
                                value={miembroEditar.correo}
                                disabled
                            />
                        </>
                    )}

                    <Select
                        label="Grupo"
                        value={grupoId}
                        onChange={(e) => setGrupoId(e.target.value)}
                    >
                        <option value="">Sin grupo</option>
                        {grupos.map(g => (
                            <option key={g.id} value={g.id}>
                                {g.nombre}
                            </option>
                        ))}
                    </Select>

                    <Select
                        label="Tipo de usuario"
                        value={tipoUsuario}
                        onChange={(e) => setTipoUsuario(e.target.value)}
                    >
                        <option value="MIEMBRO">Miembro</option>
                        <option value="ADMINISTRACION">Administración</option>
                    </Select>

                    <Select
                        label="Estado"
                        value={estado}
                        onChange={(e) => setEstado(e.target.value)}
                    >
                        <option value="ACTIVO">Activo</option>
                        <option value="INACTIVO">Inactivo</option>
                        <option value="INVITADO">Invitado</option>
                    </Select>

                    <Input
                        label="Clave temporal (opcional)"
                        type="text"
                        placeholder="Si la dejas vacía, no se cambia"
                        value={claveTemp}
                        onChange={(e) => setClaveTemp(e.target.value)}
                    />
                </div>

                <div className="modal-footer">
                    <button className="cancelar" onClick={cerrar}>
                        Cancelar
                    </button>
                    <button className="guardar" onClick={guardarMiembro}>
                        Guardar
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ModalMiembro;
