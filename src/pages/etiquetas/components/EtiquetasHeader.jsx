import { Plus } from "lucide-react";
import Button from "../../../shared/Button";

export default function EtiquetasHeader({ onNueva }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="m-0 text-2xl font-medium text-steel-50">Etiquetas</h1>
        <p className="mt-1 text-sm text-steel-400">
          Administra las etiquetas para clasificar los registros.
        </p>
      </div>
      <Button onClick={onNueva} className="w-full sm:w-auto">
        <Plus size={16} />
        Nueva etiqueta
      </Button>
    </div>
  );
}
