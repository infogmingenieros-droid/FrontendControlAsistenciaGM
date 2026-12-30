import { useState, useRef, useEffect } from "react";
import ProfileMenu from "../ProfileMenu/ProfileMenu";
import HelpMenu from "../HelpMenu/HelpMenu";
import CampanaJustificaciones from "../CampanaJustificaciones/CampanaJustificaciones";
import {
  construirUrlAvatar,
  useUsuarioActual,
} from "../../hooks/useUsuarioActual";

export default function Navbar() {
  const usuario = useUsuarioActual();
  const [profileOpen, setProfileOpen] = useState(false);
  const refPerfil = useRef(null);

  const rol = usuario?.rol;
  const esAdmin = rol === "ADMINISTRADOR" || rol === "ADMINISTRACION";

  useEffect(() => {
    const cerrar = (e) => {
      if (refPerfil.current && !refPerfil.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", cerrar);
    return () => document.removeEventListener("mousedown", cerrar);
  }, []);

  const iniciales = (
    (usuario?.nombre?.charAt(0) || "?") + (usuario?.apellido?.charAt(0) || "")
  ).toUpperCase();

  const urlAvatar = construirUrlAvatar(
    usuario?.avatar_url || usuario?.avatar,
    usuario?._ts,
  );

  return (
    <header className="flex h-14 shrink-0 items-center justify-end gap-3 border-b border-steel-800 bg-steel-900 px-5">
      <span className="text-sm font-medium text-steel-200">
        {usuario?.nombre}
      </span>

      {esAdmin && <CampanaJustificaciones />}

      <HelpMenu />

      <div className="relative" ref={refPerfil}>
        <button
          type="button"
          onClick={() => setProfileOpen(!profileOpen)}
          className="flex h-8 w-8 cursor-pointer items-center justify-center overflow-hidden rounded-full border-0 bg-steel-700 text-xs font-semibold text-steel-100 hover:bg-steel-600"
        >
          {urlAvatar ? (
            <img
              src={urlAvatar}
              alt=""
              className="h-full w-full object-cover"
            />
          ) : (
            iniciales
          )}
        </button>

        {profileOpen && <ProfileMenu />}
      </div>
    </header>
  );
}
