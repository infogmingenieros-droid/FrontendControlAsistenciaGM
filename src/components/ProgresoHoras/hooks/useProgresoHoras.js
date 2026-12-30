import { useEffect, useMemo, useRef, useState } from "react";
import { obtenerMiPerfil } from "../../../services/perfilService";
import {
  META_DIARIA_DEFAULT,
  META_SEMANAL,
  SEGUNDO,
  calcularTiempoDesdeRegistros,
  duracion,
  extraerInicioRastreo,
  formatearFecha,
  punto,
  reloj,
  segundos,
  valorResumenSegundos,
} from "../utils/progresoHorasUtils";

export const useProgresoHoras = ({
  datos = null,
  minutosTrabajadosHoy,
  inicioBreak,
  duracionBreak,
  metaDiaria,
  estado = "SIN_ENTRADA",
  registros = [],
  onInicioRastreoConfigurado,
}) => {
  const [error, setError] = useState("");
  const [ahoraLocal, setAhoraLocal] = useState(() => new Date());
  const [metaGuardada, setMetaGuardada] = useState(META_DIARIA_DEFAULT);
  const [horas, setHoras] = useState("08");
  const [minutos, setMinutos] = useState("00");
  const [editando, setEditando] = useState(false);
  const [inicioRastreo, setInicioRastreo] = useState({
    fecha: "",
    configurado: false,
  });
  const [cargandoInicioRastreo, setCargandoInicioRastreo] = useState(true);
  const [modalInicioRastreo, setModalInicioRastreo] = useState(false);
  const horasRef = useRef(null);

  useEffect(() => {
    let activo = true;
    obtenerMiPerfil()
      .then((perfil) => {
        if (activo) setInicioRastreo(extraerInicioRastreo(perfil));
      })
      .catch(() => {
        if (activo) setInicioRastreo({ fecha: "", configurado: false });
      })
      .finally(() => {
        if (activo) setCargandoInicioRastreo(false);
      });
    return () => {
      activo = false;
    };
  }, []);

  const alConfigurarInicioRastreo = (fecha) => {
    setInicioRastreo({ fecha, configurado: true });
    onInicioRastreoConfigurado?.();
  };

  const activoReloj = estado === "TRABAJANDO" || estado === "EN_BREAK";
  useEffect(() => {
    if (!activoReloj) return undefined;
    const intervalo = window.setInterval(
      () => setAhoraLocal(new Date()),
      SEGUNDO,
    );
    return () => window.clearInterval(intervalo);
  }, [activoReloj]);

  const diario = datos?.diario || {};
  const semanal = datos?.semanal || {};
  const tiempoRegistros = calcularTiempoDesdeRegistros(
    registros,
    ahoraLocal,
    estado,
  );

  const trabajoBaseSegundos =
    registros.length > 0
      ? tiempoRegistros.trabajados
      : minutosTrabajadosHoy !== undefined
        ? Number(minutosTrabajadosHoy || 0) * 60
        : diario.trabajando_segundos !== null &&
            diario.trabajando_segundos !== undefined &&
            diario.trabajando_segundos !== ""
          ? valorResumenSegundos(diario.trabajando_segundos, "segundos")
          : segundos(
              diario.trabajado_segundos,
              diario.tiempo_trabajado,
              diario.trabajado,
              diario.trabajado_horas,
            );

  const breakBaseSegundos =
    registros.length > 0
      ? tiempoRegistros.break
      : duracionBreak !== undefined
        ? Number(duracionBreak || 0) * 60
        : segundos(
            diario.break_segundos,
            diario.tiempo_break,
            diario.break,
            diario.break_horas,
          );

  const minutosHoy = trabajoBaseSegundos / 60;
  const minutosBreak = breakBaseSegundos / 60;

  const segundosSemanaBackend = valorResumenSegundos(
    semanal.trabajadas_segundos,
    "segundos",
  );
  const segundosDiaBackend =
    diario.trabajando_segundos !== null &&
    diario.trabajando_segundos !== undefined &&
    diario.trabajando_segundos !== ""
      ? valorResumenSegundos(diario.trabajando_segundos, "segundos")
      : diario.trabajado_segundos !== null &&
          diario.trabajado_segundos !== undefined &&
          diario.trabajado_segundos !== ""
        ? valorResumenSegundos(diario.trabajado_segundos, "segundos")
        : segundos(
            diario.tiempo_trabajado,
            diario.trabajado,
            diario.trabajado_horas,
          );

  const segundosSemanaRecibidos = segundosSemanaBackend;
  const [baseSemana, setBaseSemana] = useState(() => ({
    semanaBackend: segundosSemanaRecibidos,
    diaBackend: segundosDiaBackend,
    semanaRecibida: segundosSemanaRecibidos,
    diaRecibido: segundosDiaBackend,
  }));

  if (
    baseSemana.semanaRecibida !== segundosSemanaRecibidos ||
    baseSemana.diaRecibido !== segundosDiaBackend
  ) {
    setBaseSemana({
      semanaBackend: segundosSemanaRecibidos,
      diaBackend: segundosDiaBackend,
      semanaRecibida: segundosSemanaRecibidos,
      diaRecibido: segundosDiaBackend,
    });
  }

  const segundosSemana = activoReloj
    ? baseSemana.semanaBackend + (trabajoBaseSegundos - baseSemana.diaBackend)
    : segundosSemanaBackend;
  const minutosSemana = segundosSemana / 60;
  const minutosMetaSemana =
    Number(semanal.meta_ajustada_horas || META_SEMANAL / 60) * 60;
  const metaMinutos =
    metaDiaria !== undefined ? Number(metaDiaria) : metaGuardada;
  const cumpleMeta = minutosHoy >= metaMinutos;
  const colorHoy = cumpleMeta ? "#34d399" : "#38bdf8";
  const progresoHoy =
    metaMinutos > 0 ? Math.min(100, (minutosHoy / metaMinutos) * 100) : 0;
  const progresoSemana =
    minutosMetaSemana > 0
      ? Math.min(100, (minutosSemana / minutosMetaSemana) * 100)
      : 0;
  const minutosAntesBreak =
    registros.length > 0
      ? Math.min(minutosHoy, tiempoRegistros.antesBreak / 60)
      : Math.max(0, minutosHoy - minutosBreak);
  const minutosDespuesBreak =
    registros.length > 0
      ? Math.max(0, tiempoRegistros.despuesBreak / 60)
      : minutosHoy;
  const breakPorcentaje =
    metaMinutos > 0 ? Math.min(100, (minutosBreak / metaMinutos) * 100) : 0;
  const progresoAntesBreak =
    metaMinutos > 0
      ? Math.min(100, (minutosAntesBreak / metaMinutos) * 100)
      : 0;
  const progresoDespuesBreak =
    metaMinutos > 0
      ? Math.min(
          100 - progresoAntesBreak - breakPorcentaje,
          (minutosDespuesBreak / metaMinutos) * 100,
        )
      : 0;
  const breakOffset = -progresoAntesBreak;
  const progresoDespuesOffset = -(progresoAntesBreak + breakPorcentaje);
  const pendientesSemana = Math.max(0, minutosMetaSemana - minutosSemana);

  const normalizarHoras = (valor) => valor.replace(/\D/g, "").slice(0, 2);
  const normalizarMinutos = (valor) => valor.replace(/\D/g, "").slice(0, 2);

  const iniciarEdicion = () => {
    const h = Math.floor(metaMinutos / 60);
    const m = metaMinutos % 60;
    setHoras(String(h).padStart(2, "0"));
    setMinutos(String(m).padStart(2, "0"));
    setError("");
    setEditando(true);
    requestAnimationFrame(() => horasRef.current?.focus());
  };

  const confirmar = () => {
    let h = Number(horas || 0);
    let m = Number(minutos || 0);
    if (h === 12) m = 0;
    if (h > 12) {
      setError("El maximo permitido es 12 h al dia");
      return;
    }
    if (h < 1 || (h === 0 && m < 60)) {
      setError("La meta minima es 1 h");
      return;
    }
    const nuevaMeta = h * 60 + Math.min(59, m);
    setMetaGuardada(nuevaMeta);
    setHoras(String(h).padStart(2, "0"));
    setMinutos(String(Math.min(59, m)).padStart(2, "0"));
    setError("");
    setEditando(false);
  };

  const alCambiarHoras = (valor) => {
    const limpio = normalizarHoras(valor);
    setHoras(
      limpio === ""
        ? ""
        : String(Math.min(12, Number(limpio))).padStart(
            limpio.length > 1 ? 2 : 1,
            "0",
          ),
    );
    if (Number(limpio) === 12) setMinutos("00");
    setError("");
  };

  const alCambiarMinutos = (valor) => {
    const limpio = normalizarMinutos(valor);
    setMinutos(
      limpio === ""
        ? ""
        : String(Math.min(59, Number(limpio))).padStart(
            limpio.length > 1 ? 2 : 1,
            "0",
          ),
    );
    setError("");
  };

  const completarCampo = (valor, tipo, maximo) => {
    const numero = Number(valor || 0);
    const seguro = Math.min(maximo, Math.max(0, numero));
    if (tipo === "horas") setHoras(String(seguro).padStart(2, "0"));
    else setMinutos(String(seguro).padStart(2, "0"));
  };

  const ticksSemanales = useMemo(
    () =>
      Array.from({ length: 8 }, (_, index) => {
        const hora = index * 5;
        const angulo = (hora / 40) * 360;
        return {
          hora,
          interior: punto(angulo, 170),
          exterior: punto(angulo, 177),
          etiqueta: punto(angulo, 190),
        };
      }),
    [],
  );

  const ticksDiarios = useMemo(() => {
    const totalMarcas = Math.ceil(metaMinutos / 60);
    const superioresPermitidas = metaMinutos === 480 ? 22 : 26;
    return Array.from({ length: totalMarcas + 1 }, (_, index) => {
      const hora = index;
      const angulo = ((hora * 60) / metaMinutos) * 360;
      return {
        hora,
        angulo,
        interior: punto(angulo, 126),
        exterior: punto(angulo, 121),
        etiqueta: punto(angulo, 110),
        mostrarNumero:
          hora > 0 &&
          Math.abs(angulo) > superioresPermitidas &&
          Math.abs(360 - angulo) > superioresPermitidas,
      };
    }).filter((tick) => tick.hora * 60 <= metaMinutos);
  }, [metaMinutos]);

  const horaInicioBreak = inicioBreak || null;
  const bloqueadoPorTurno = activoReloj;

  return {
    error,
    horas,
    minutos,
    editando,
    inicioRastreo,
    cargandoInicioRastreo,
    modalInicioRastreo,
    setModalInicioRastreo,
    horasRef,
    alConfigurarInicioRastreo,
    activoReloj,
    minutosHoy,
    minutosBreak,
    minutosSemana,
    minutosMetaSemana,
    metaMinutos,
    cumpleMeta,
    colorHoy,
    progresoHoy,
    progresoSemana,
    breakPorcentaje,
    progresoAntesBreak,
    progresoDespuesBreak,
    breakOffset,
    progresoDespuesOffset,
    pendientesSemana,
    iniciarEdicion,
    confirmar,
    alCambiarHoras,
    alCambiarMinutos,
    completarCampo,
    ticksSemanales,
    ticksDiarios,
    horaInicioBreak,
    bloqueadoPorTurno,
    formatearFecha,
    reloj,
    duracion,
    punto,
  };
};
