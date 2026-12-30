import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { obtenerClientes } from "../../../services/clientesService";

const FORMULARIO_INICIAL = {
  nombre: "",
  descripcion: "",
  cliente_id: "",
  estado: "ACTIVO",
  color: "#344650",
};

export function useNuevoProyecto(onGuardar) {
  const [formData, setFormData] = useState(FORMULARIO_INICIAL);
  const [clientes, setClientes] = useState([]);
  const [cargandoClientes, setCargandoClientes] = useState(true);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    let activo = true;

    obtenerClientes()
      .then((data) => {
        if (activo) {
          setClientes(
            (data || []).filter((cliente) => !cliente.archivado),
          );
        }
      })
      .catch(() => {
        if (activo) setClientes([]);
      })
      .finally(() => {
        if (activo) setCargandoClientes(false);
      });

    return () => {
      activo = false;
    };
  }, []);

  const actualizarCampo = (campo, valor) => {
    setFormData((actual) => ({ ...actual, [campo]: valor }));
  };

  const guardar = async (evento) => {
    evento.preventDefault();
    const nombre = formData.nombre.trim();

    if (!nombre) {
      toast.error("El nombre es obligatorio");
      return;
    }

    setGuardando(true);
    try {
      await onGuardar({
        ...formData,
        nombre,
        cliente_id: formData.cliente_id || null,
      });
    } finally {
      setGuardando(false);
    }
  };

  return {
    formData,
    clientes,
    cargandoClientes,
    guardando,
    actualizarCampo,
    guardar,
  };
}
