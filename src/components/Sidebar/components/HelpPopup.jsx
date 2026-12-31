import { HelpCircle } from "lucide-react";
import Popup from "../../../shared/Popup";
import { useHelpPopup } from "../hooks/useHelpPopup";

export default function HelpPopup() {
  const { abierto, ref, opciones, alternar, elegir } = useHelpPopup();

  return (
    <div className="relative flex" ref={ref}>
      <button type="button" onClick={alternar} className="accion" title="Ayuda">
        <HelpCircle size={18} />
      </button>

      {abierto && (
        <Popup className="bottom-full left-0 mb-2">
          {opciones.map((op) => {
            const Icono = op.icono;
            return (
              <button
                key={op.id}
                type="button"
                onClick={() => elegir(op)}
                className="flex w-full cursor-pointer items-center gap-3 rounded-lg border-0 bg-transparent px-3 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 dark:text-steel-300 dark:hover:bg-steel-800 dark:hover:text-steel-100"
              >
                <Icono size={16} />
                <span>{op.texto}</span>
              </button>
            );
          })}
        </Popup>
      )}
    </div>
  );
}
