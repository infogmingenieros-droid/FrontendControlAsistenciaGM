export const SEGUNDO = 1000;
export const META_DIARIA_DEFAULT = 480;
export const META_SEMANAL = 2400;

export const segundos = (...valores) => {
  for (const valor of valores) {
    if (valor === null || valor === undefined || valor === "") continue;
    const numero =
      typeof valor === "string" && valor.includes(":")
        ? valor
            .split(":")
            .reduce((total, parte) => total * 60 + Number(parte || 0), 0)
        : Number(valor);
    if (!Number.isNaN(numero)) {
      return Math.max(0, Math.round(numero > 1000 ? numero : numero * 3600));
    }
  }
  return 0;
};

export const duracion = (minutos) => {
  const valor = Math.max(0, Math.floor(Number(minutos) || 0));
  const horas = Math.floor(valor / 60);
  const resto = valor % 60;
  return `${horas}h ${String(resto).padStart(2, "0")}m`;
};

export const reloj = (minutos) => {
  const valor = Math.max(0, Math.floor(Number(minutos) || 0));
  return `${String(Math.floor(valor / 60)).padStart(2, "0")}:${String(valor % 60).padStart(2, "0")}`;
};

export const valorResumenSegundos = (valor, unidad) => {
  if (valor === null || valor === undefined || valor === "") return 0;
  if (typeof valor === "string" && valor.includes(":")) {
    return valor
      .split(":")
      .reduce(
        (total, parte, index, partes) =>
          index === partes.length - 1
            ? total + Number(parte || 0)
            : (total + Number(parte || 0)) * 60,
        0,
      );
  }
  const numero = Number(valor);
  if (!Number.isFinite(numero) || numero < 0) return 0;
  if (unidad === "segundos") return numero;
  if (unidad === "minutos") return numero * 60;
  if (unidad === "horas") return numero * 3600;
  return numero;
};

export const fechaHoraRegistro = (registro) => {
  const valor = registro?.hora || registro?.fecha || registro?.timestamp;
  if (!valor) return null;
  const horaSimple = /^\d{2}:\d{2}(?::\d{2})?$/.exec(String(valor));
  if (horaSimple) {
    const [horas, minutos, segundosValor = "0"] = horaSimple[0].split(":");
    const fecha = new Date();
    fecha.setHours(Number(horas), Number(minutos), Number(segundosValor), 0);
    return fecha;
  }
  const fechaIsoCompleta = String(valor);
  const horaIso = /^(\d{4}-\d{2}-\d{2})[T ](\d{2}:\d{2}(?::\d{2})?)/.exec(
    fechaIsoCompleta,
  );
  if (horaIso) {
    const fecha = new Date(`${horaIso[1]}T${horaIso[2]}`);
    if (!Number.isNaN(fecha.getTime())) return fecha;
  }
  const fecha = new Date(valor);
  return Number.isNaN(fecha.getTime()) ? null : fecha;
};

export const formatearFecha = (fechaIso) => {
  const [anio, mes, dia] = String(fechaIso || "")
    .slice(0, 10)
    .split("-");
  if (!anio || !mes || !dia) return "";
  return `${dia}/${mes}/${anio}`;
};

export const extraerInicioRastreo = (respuesta = {}) => {
  const datos = {
    ...(respuesta.usuario || {}),
    ...(respuesta.perfil || {}),
    ...respuesta,
  };
  const fecha = String(
    datos.fecha_inicio_rastreo ?? datos.inicio_rastreo ?? "",
  ).slice(0, 10);
  const fechaValida = /^\d{4}-\d{2}-\d{2}$/.test(fecha) ? fecha : "";

  return {
    fecha: fechaValida,
    configurado: Boolean(fechaValida) || Boolean(datos.historial_configurado),
  };
};

export const calcularTiempoDesdeRegistros = (registros, ahora, estado) => {
  const eventos = Array.isArray(registros) ? registros : [];
  const entrada = [...eventos]
    .reverse()
    .find((registro) => registro.tipo === "ENTRADA");
  const entradaFecha = fechaHoraRegistro(entrada);
  if (
    !entradaFecha ||
    !(ahora instanceof Date) ||
    Number.isNaN(ahora.getTime())
  ) {
    return { trabajados: 0, break: 0, antesBreak: 0, despuesBreak: 0 };
  }

  const entradaMs = entradaFecha.getTime();
  const salida = eventos.find(
    (registro) =>
      registro.tipo === "SALIDA" &&
      fechaHoraRegistro(registro)?.getTime() >= entradaMs,
  );
  const salidaFecha = salida ? fechaHoraRegistro(salida) : null;
  const finJornadaMs =
    estado === "FINALIZADO" && salidaFecha
      ? salidaFecha.getTime()
      : ahora.getTime();

  let breakMs = 0;
  let inicioBreakActivoMs = null;
  eventos.forEach((registro) => {
    const fecha = fechaHoraRegistro(registro);
    if (!fecha || fecha.getTime() < entradaMs) return;
    if (registro.tipo === "BREAK_INICIO") inicioBreakActivoMs = fecha.getTime();
    if (registro.tipo === "BREAK_FIN" && inicioBreakActivoMs !== null) {
      breakMs += Math.max(
        0,
        Math.min(fecha.getTime(), finJornadaMs) - inicioBreakActivoMs,
      );
      inicioBreakActivoMs = null;
    }
  });
  if (inicioBreakActivoMs !== null) {
    breakMs += Math.max(0, finJornadaMs - inicioBreakActivoMs);
  }

  const inicioBreakVisible = eventos
    .slice()
    .reverse()
    .find(
      (registro) =>
        registro.tipo === "BREAK_INICIO" &&
        fechaHoraRegistro(registro)?.getTime() >= entradaMs,
    );

  const inicioBreakFecha = fechaHoraRegistro(inicioBreakVisible);
  const inicioBreakMs = inicioBreakFecha?.getTime() ?? null;
  const finBreakVisibleMs =
    inicioBreakActivoMs !== null
      ? finJornadaMs
      : (() => {
          const ultimoFinBreak = [...eventos]
            .reverse()
            .find(
              (registro) =>
                registro.tipo === "BREAK_FIN" &&
                fechaHoraRegistro(registro)?.getTime() >= entradaMs,
            );
          return fechaHoraRegistro(ultimoFinBreak)?.getTime() ?? inicioBreakMs;
        })();
  const trabajoAntesBreakMs =
    inicioBreakMs !== null ? Math.max(0, inicioBreakMs - entradaMs) : 0;
  const breakVisibleMs =
    inicioBreakMs !== null && finBreakVisibleMs !== null
      ? Math.max(0, finBreakVisibleMs - inicioBreakMs)
      : 0;
  const trabajadosMs = Math.max(0, finJornadaMs - entradaMs);
  const trabajoDespuesBreakMs =
    inicioBreakMs !== null
      ? Math.max(0, trabajadosMs - trabajoAntesBreakMs - breakMs)
      : 0;

  return {
    trabajados: trabajadosMs / 1000,
    break: breakMs / 1000,
    antesBreak: trabajoAntesBreakMs / 1000,
    despuesBreak: trabajoDespuesBreakMs / 1000,
    breakVisible: breakVisibleMs / 1000,
  };
};

export const punto = (angulo, radio) => {
  const radianes = ((angulo - 90) * Math.PI) / 180;
  return {
    x: 210 + radio * Math.cos(radianes),
    y: 210 + radio * Math.sin(radianes),
  };
};
