import { useEffect, useRef, useState } from "react";
import { BookOpen, Headphones, MessageCircle, PlayCircle } from "lucide-react";

const opciones = [
  { id: "ayuda", texto: "Centro de ayuda", icono: BookOpen, url: "#" },
  {
    id: "tutorial",
    texto: "Tutoriales",
    icono: PlayCircle,
    url: "https://rumble.com/user/sistemasnet26?e9s=src_v1_cmd",
  },
  { id: "soporte", texto: "Contacta con soporte", icono: Headphones, url: "#" },
  { id: "feedback", texto: "Compartir feedback", icono: MessageCircle, url: "#" },
];

export function useHelpPopup() {
  const [abierto, setAbierto] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const cerrarFuera = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setAbierto(false);
    };
    document.addEventListener("mousedown", cerrarFuera);
    return () => document.removeEventListener("mousedown", cerrarFuera);
  }, []);

  const alternar = () => setAbierto((v) => !v);

  const elegir = (opcion) => {
    setAbierto(false);
    if (opcion.url && opcion.url !== "#") {
      window.open(opcion.url, "_blank", "noopener,noreferrer");
    }
  };

  return { abierto, ref, opciones, alternar, elegir };
}
