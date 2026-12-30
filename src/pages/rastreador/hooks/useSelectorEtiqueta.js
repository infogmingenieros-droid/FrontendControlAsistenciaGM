import { useEffect, useMemo, useRef, useState } from "react";

export function useSelectorEtiqueta({
  etiquetas = [],
  seleccionadas = [],
  onCambiarSeleccionadas,
  bloqueado,
}) {
  const [abierto, setAbierto] = useState(false);
  const [busqueda, setBusqueda] = useState("");
  const contenedorRef = useRef(null);

  useEffect(() => {
    const alHacerClic = (evento) => {
      if (
        contenedorRef.current &&
        !contenedorRef.current.contains(evento.target)
      ) {
        setAbierto(false);
      }
    };

    document.addEventListener("mousedown", alHacerClic);
    return () => document.removeEventListener("mousedown", alHacerClic);
  }, []);

  const filtradas = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();
    return etiquetas.filter((etiqueta) =>
      (etiqueta.nombre || "").toLowerCase().includes(texto),
    );
  }, [etiquetas, busqueda]);

  const alternarPanel = () => setAbierto((actual) => !actual);

  const alternarEtiqueta = (etiqueta) => {
    if (bloqueado) return;

    const existe = seleccionadas.some((item) => item.id === etiqueta.id);
    onCambiarSeleccionadas(
      existe
        ? seleccionadas.filter((item) => item.id !== etiqueta.id)
        : [...seleccionadas, etiqueta],
    );
  };

  return {
    contenedorRef,
    abierto,
    alternarPanel,
    busqueda,
    setBusqueda,
    filtradas,
    alternarEtiqueta,
  };
}
