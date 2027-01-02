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
                className="badge"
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
