import { Check } from "lucide-react";
import Button from "../../shared/Button";
import {
  DIAS_SEMANA,
  HORAS,
  useModalCrearHorario,
} from "./hooks/useModalCrearHorario";

export default function ModalCrearHorario({ horario, onClose, onSaved }) {
  const { seleccion, guardando, totalSemanal, alternarCelda, guardar } =
    useModalCrearHorario({ horario, onClose, onSaved });

  const manejarCerrar = () => {
    if (!guardando) onClose?.();
  };

  return (
    <div className="bg-modal">
      <div className="flex max-h-full w-full max-w-5xl flex-col gap-4 overflow-y-auto">
        <div className="overflow-x-auto rounded-2xl border border-neutral-200 bg-white dark:border-mist-850 dark:bg-mist-950">
          <table className="w-full table-fixed border-collapse text-sm">
            <thead>
              <tr className="bg-neutral-50 dark:bg-mist-900">
                <th className="w-24 border-b border-neutral-200 px-2 py-2.5 dark:border-mist-850" />
                {DIAS_SEMANA.map((dia) => (
                  <th
                    key={dia.numero}
                    className="w-28 border-b border-l border-neutral-200 px-3 py-2.5 text-center text-xs font-normal text-neutral-600 dark:border-mist-800 dark:text-mist-300"
                  >
                    {dia.completo}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200 dark:divide-mist-800">
              {HORAS.map((hora) => (
                <tr key={hora}>
                  <td className="w-24 whitespace-nowrap px-2 py-1 text-center text-xs text-neutral-500 dark:text-mist-400">
                    {String(hora).padStart(2, "0")}:00–
                    {String(hora + 1).padStart(2, "0")}:00
                  </td>
                  {DIAS_SEMANA.map((dia) => {
                    const marcada = Boolean(seleccion[`${dia.numero}-${hora}`]);
                    return (
                      <td
                        key={dia.numero}
                        className="border-l border-neutral-200 p-0 text-center dark:border-mist-850"
                      >
                        <button
                          type="button"
                          onClick={() => alternarCelda(dia.numero, hora)}
                          title={`${dia.completo}, ${String(hora).padStart(2, "0")}:00`}
                          className={`flex h-8 w-full cursor-pointer items-center justify-center ${
                            marcada
                              ? "bg-sky-400 text-white dark:bg-mist-850 dark:text-mist-100"
                              : "bg-white text-transparent hover:bg-neutral-100 dark:bg-mist-950 dark:hover:bg-mist-900"
                          }`}
                        >
                          {marcada && <Check size={14} />}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between gap-3">
          <p className="m-0 inline-flex h-9 items-center rounded-xl border border-neutral-200 bg-white px-4 text-sm font-medium text-neutral-700 dark:border-mist-800 dark:bg-mist-850 dark:text-mist-200">
            Total: {totalSemanal} h
          </p>
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              onClick={manejarCerrar}
              disabled={guardando}
            >
              Cancelar
            </Button>
            <Button variant="primary" onClick={guardar} disabled={guardando}>
              {guardando ? "Guardando..." : "Guardar horario"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
