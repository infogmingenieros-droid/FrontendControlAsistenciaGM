import { useState } from "react";

export function useNuevaTarea(onGuardar) {
  const [nombre, setNombre] = useState("");
  const [guardando, setGuardando] = useState(false);

  const guardar = async (evento) => {
    evento.preventDefault();
    const titulo = nombre.trim();
    if (!titulo) return;

    setGuardando(true);
    try {
      await onGuardar(titulo);
    } finally {
      setGuardando(false);
    }
  };

  return { nombre, setNombre, guardando, guardar };
}
