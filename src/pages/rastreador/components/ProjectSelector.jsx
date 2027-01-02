import { ChevronDown, Plus, Search, Star } from "lucide-react";
import Input from "../../../shared/Input";
import { useProyectos } from "../hooks/useProyectos";
import { colorProyecto } from "../utils/formato";
import ModalProyecto from "./ModalProyecto";
import ModalTarea from "./ModalTarea";

export default function ProjectSelector({
  proyecto,
  onCambiarProyecto,
  tarea,
  onCambiarTarea,
  bloqueado,
}) {
  const {
    contenedorRef,
    abierto,
    alternarPanel,
    busqueda,
    setBusqueda,
    proyectos,
    proyectosAbiertos,
    favoritos,
    tareasFavoritas,
    seleccionarProyecto,
    alternarTareas,
    seleccionarTarea,
    alternarFavorito,
    alternarFavoritoTarea,
    abrirCrearTarea,
    modalTarea,
    cerrarModalTarea,
    crearTarea,
    modalProyectoAbierto,
    abrirModalProyecto,
    cerrarModalProyecto,
    crearProyecto,
  } = useProyectos({ onCambiarProyecto, onCambiarTarea, bloqueado });

  const color = colorProyecto(proyecto?.color);
  const tituloBoton = proyecto?.nombre || "Seleccionar proyecto";

  return (
    <div ref={contenedorRef} className="relative min-w-0">
      <button
        type="button"
        onClick={alternarPanel}
        disabled={bloqueado}
        title={tarea ? `${tituloBoton} · ${tarea.nombre}` : tituloBoton}
        className="inline-flex h-9 max-w-56 cursor-pointer items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 text-sm text-neutral-700 hover:bg-neutral-100 disabled:cursor-not-allowed disabled:opacity-60 dark:border-mist-700 dark:bg-mist-850 dark:text-mist-200 dark:hover:bg-mist-800"
      >
        {proyecto ? (
          <>
            <span
              className={`h-1.5 w-1.5 shrink-0 rounded-full ${color.punto}`}
            />
            <span className="truncate">{proyecto.nombre}</span>
            {tarea && (
              <span className="truncate text-neutral-500 dark:text-mist-400">
                · {tarea.nombre}
              </span>
            )}
          </>
        ) : (
          <>
            <Plus
              size={16}
              className="shrink-0 text-neutral-500 dark:text-mist-400"
            />
            <span>Proyecto</span>
          </>
        )}
        <ChevronDown
          size={14}
          className="shrink-0 text-neutral-500 dark:text-mist-400"
        />
      </button>

      {abierto && (
        <div className="fixed inset-x-4 top-24 z-40 flex max-h-96 flex-col gap-2 rounded-xl border border-neutral-200 bg-white p-3 dark:border-mist-800 dark:bg-mist-900 md:absolute md:inset-x-auto md:right-0 md:top-full md:mt-2 md:w-80">
          <Input
            icon={<Search size={16} />}
            placeholder="Buscar proyecto o cliente"
            value={busqueda}
            onChange={(evento) => setBusqueda(evento.target.value)}
          />

          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
            {proyectos.map((item) => {
              const colorItem = colorProyecto(item.color);
              const expandido = proyectosAbiertos.includes(item.id);
              const esFavorito = favoritos.includes(item.id);

              return (
                <div key={item.id} className="flex flex-col">
                  <div className="flex items-center gap-2 rounded-lg px-2 py-1.5 hover:bg-neutral-100 dark:hover:bg-mist-850">
                    <button
                      type="button"
                      onClick={() => seleccionarProyecto(item)}
                      className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 text-left"
                    >
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${colorItem.punto}`}
                      />
                      <span
                        className={`truncate text-sm ${colorItem.texto}`}
                        title={item.nombre}
                      >
                        {item.nombre}
                      </span>
                    </button>

                    {item.tareas.length > 0 ? (
                      <div className="flex shrink-0 items-center gap-1">
                        <span className="text-xs text-neutral-500 dark:text-mist-400">
                          {item.tareas.length} tareas
                        </span>
                        <button
                          type="button"
                          onClick={() => alternarTareas(item.id)}
                          title={
                            expandido ? "Contraer tareas" : "Expandir tareas"
                          }
                          className="accion"
                        >
                          <ChevronDown
                            size={16}
                            className={expandido ? "rotate-180" : ""}
                          />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => abrirCrearTarea(item)}
                        className="shrink-0 cursor-pointer rounded-lg px-2 py-1 text-xs text-sky-600 hover:bg-neutral-100 dark:text-sky-400 dark:hover:bg-mist-800"
                      >
                        Crear tarea
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => alternarFavorito(item.id)}
                      title={
                        esFavorito
                          ? "Quitar de favoritos"
                          : "Añadir a favoritos"
                      }
                      className="accion shrink-0"
                    >
                      <Star
                        size={16}
                        className={
                          esFavorito
                            ? "fill-amber-400 text-amber-400"
                            : undefined
                        }
                      />
                    </button>
                  </div>

                  {expandido && item.tareas.length > 0 && (
                    <div className="ml-4 flex flex-col border-l border-neutral-200 pl-2 dark:border-mist-800">
                      {item.tareas.map((tareaItem) => {
                        const tareaFavorita = tareasFavoritas.includes(
                          tareaItem.id,
                        );

                        return (
                          <div
                            key={tareaItem.id}
                            className="flex items-center gap-1 rounded-lg pr-1 hover:bg-neutral-100 dark:hover:bg-mist-850"
                          >
                            <button
                              type="button"
                              onClick={() => seleccionarTarea(item, tareaItem)}
                              className="min-w-0 flex-1 cursor-pointer px-2 py-1.5 text-left text-sm text-neutral-700 dark:text-mist-300"
                            >
                              <span
                                className="block truncate"
                                title={tareaItem.nombre}
                              >
                                {tareaItem.nombre}
                              </span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                alternarFavoritoTarea(tareaItem.id)
                              }
                              title={
                                tareaFavorita
                                  ? "Quitar de favoritos"
                                  : "Añadir a favoritos"
                              }
                              className="accion shrink-0"
                            >
                              <Star
                                size={16}
                                className={
                                  tareaFavorita
                                    ? "fill-amber-400 text-amber-400"
                                    : undefined
                                }
                              />
                            </button>
                          </div>
                        );
                      })}

                      <button
                        type="button"
                        onClick={() => abrirCrearTarea(item)}
                        className="flex cursor-pointer items-center gap-1.5 rounded-lg px-2 py-1.5 text-left text-xs text-sky-600 hover:bg-neutral-100 dark:text-sky-400 dark:hover:bg-mist-850"
                      >
                        <Plus size={16} />
                        Crear nueva tarea
                      </button>
                    </div>
                  )}
                </div>
              );
            })}

            {proyectos.length === 0 && (
              <span className="px-2 py-6 text-center text-sm text-neutral-500 dark:text-mist-400">
                Sin resultados
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={abrirModalProyecto}
            className="flex shrink-0 cursor-pointer items-center gap-2 border-t border-neutral-200 px-2 pt-2 pb-1 text-left text-sm text-sky-600 hover:text-sky-500 dark:border-mist-800 dark:text-sky-400 dark:hover:text-sky-300"
          >
            <Plus size={16} />
            Crear nuevo proyecto
          </button>
        </div>
      )}

      {modalTarea && (
        <ModalTarea onCerrar={cerrarModalTarea} onGuardar={crearTarea} />
      )}

      {modalProyectoAbierto && (
        <ModalProyecto
          onCerrar={cerrarModalProyecto}
          onGuardar={crearProyecto}
        />
      )}
    </div>
  );
}
