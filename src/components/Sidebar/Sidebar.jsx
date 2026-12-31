import { ChevronDown, Moon, Sun } from "lucide-react";
import HelpPopup from "./components/HelpPopup";
import NotificationsButton from "./components/NotificationsButton";
import ProfilePopup from "./components/ProfilePopup";
import { useSidebar } from "./hooks/useSidebar";

export default function Sidebar({ usuario }) {
  const {
    theme,
    toggleTheme,
    perfilAbierto,
    refPerfil,
    esAdmin,
    lista,
    iniciales,
    nombre,
    urlAvatar,
    alternarPerfil,
    irA,
    esRutaActiva,
  } = useSidebar(usuario);

  return (
    <aside className="flex h-screen w-62 shrink-0 flex-col border-r border-neutral-150 bg-white dark:border-steel-800 dark:bg-steel-900">
      <div className="px-3 py-3">
        <div className="relative" ref={refPerfil}>
          <button
            type="button"
            onClick={alternarPerfil}
            className="flex w-full cursor-pointer items-center gap-3 rounded-lg border-0 bg-transparent px-2 py-1.5 text-left hover:bg-neutral-100 dark:hover:bg-steel-800"
          >
            <div className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full bg-neutral-200 text-xs font-medium text-neutral-700 dark:bg-steel-700 dark:text-steel-100">
              {urlAvatar ? (
                <img
                  src={urlAvatar}
                  alt=""
                  className="h-full w-full object-cover"
                />
              ) : (
                iniciales
              )}
            </div>
            <span className="min-w-0 flex-1 truncate text-sm font-medium text-neutral-900 dark:text-steel-100">
              {nombre}
            </span>
            <ChevronDown
              size={16}
              className="shrink-0 text-neutral-400 dark:text-steel-400"
            />
          </button>
          {perfilAbierto && <ProfilePopup />}
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-3 py-3">
        {lista.map((item, i) => {
          if (item.section) {
            return (
              <div
                key={i}
                className="px-3 pb-1 pt-4 text-xs text-neutral-500 dark:text-steel-400"
              >
                {item.section}
              </div>
            );
          }

          const Icon = item.icon;
          const active = esRutaActiva(item);

          return (
            <button
              key={item.to}
              type="button"
              onClick={() => irA(item.to)}
              className={`badge border-0 ${active ? "badge-activo" : ""}`}
            >
              <Icon size={16} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="px-3 py-3">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={toggleTheme}
            title={theme === "dark" ? "Tema claro" : "Tema oscuro"}
            className="accion"
          >
            {theme === "dark" ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <div className="flex items-center gap-1">
            {esAdmin && <NotificationsButton />}
            <HelpPopup />
          </div>
        </div>
      </div>
    </aside>
  );
}
