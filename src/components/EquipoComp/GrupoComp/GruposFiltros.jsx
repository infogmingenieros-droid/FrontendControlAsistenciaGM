import { Search } from "lucide-react";
import Input from "../../../shared/Input";
import "../Equipo.css";
import "./GruposFiltros.css";

function GruposFiltros({
    busqueda,
    setBusqueda,
    nuevoGrupo,
    setNuevoGrupo,
    onCrear
}) {
    return (
        <div className="grupos-toolbar">
            <div className="w-full sm:flex-1">
                <Input
                    icon={<Search size={16} />}
                    placeholder="Buscar por nombre de grupo..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                />
            </div>

            <div className="grupos-toolbar-der">
                <div className="w-full sm:w-64">
                    <Input
                        placeholder="Añadir nuevo grupo"
                        value={nuevoGrupo}
                        onChange={(e) => setNuevoGrupo(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") onCrear();
                        }}
                    />
                </div>

                <button
                    className="btn-anadir-grupo shrink-0"
                    onClick={onCrear}
                >
                    AÑADIR
                </button>
            </div>
        </div>
    );
}

export default GruposFiltros;
