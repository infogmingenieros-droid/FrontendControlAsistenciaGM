const COLORES_PROYECTO = {
  "#10b981": { punto: "bg-emerald-400", texto: "text-emerald-400" },
  "#10a878": { punto: "bg-emerald-400", texto: "text-emerald-400" },
  "#34d399": { punto: "bg-emerald-400", texto: "text-emerald-400" },
  "#22c55e": { punto: "bg-emerald-400", texto: "text-emerald-400" },
  "#e6a23c": { punto: "bg-amber-400", texto: "text-amber-400" },
  "#f59e0b": { punto: "bg-amber-400", texto: "text-amber-400" },
  "#fbbf24": { punto: "bg-amber-400", texto: "text-amber-400" },
  "#f56c6c": { punto: "bg-red-400", texto: "text-red-400" },
  "#ef4444": { punto: "bg-red-400", texto: "text-red-400" },
  "#e53935": { punto: "bg-red-400", texto: "text-red-400" },
  "#10a5f5": { punto: "bg-sky-400", texto: "text-sky-400" },
  "#344650": { punto: "bg-mist-500", texto: "text-mist-400" },
};

const COLOR_PROYECTO_DEFECTO = {
  punto: "bg-sky-400",
  texto: "text-sky-400",
};

export function colorProyecto(color) {
  return (
    COLORES_PROYECTO[(color || "").toLowerCase()] || COLOR_PROYECTO_DEFECTO
  );
}

export function formatoTiempo(segundos = 0) {
  const horas = Math.floor(segundos / 3600);
  const minutos = Math.floor((segundos % 3600) / 60);
  const restantes = segundos % 60;

  return `${String(horas).padStart(2, "0")}:${String(minutos).padStart(2, "0")}:${String(restantes).padStart(2, "0")}`;
}

export function formatearHora(fecha) {
  if (!fecha) return "";

  return new Date(fecha).toLocaleTimeString("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function fechaKey(fecha) {
  const fechaObj = new Date(fecha);
  const anio = fechaObj.getFullYear();
  const mes = String(fechaObj.getMonth() + 1).padStart(2, "0");
  const dia = String(fechaObj.getDate()).padStart(2, "0");
  return `${anio}-${mes}-${dia}`;
}

function lunesDeSemana(fecha) {
  const fechaObj = new Date(fecha);
  const dia = fechaObj.getDay();
  const diff = dia === 0 ? -6 : 1 - dia;
  fechaObj.setDate(fechaObj.getDate() + diff);
  fechaObj.setHours(0, 0, 0, 0);
  return fechaObj;
}

function formatearFechaGrupo(fechaKeyStr) {
  const hoy = new Date();
  const ayer = new Date();
  ayer.setDate(hoy.getDate() - 1);

  if (fechaKeyStr === fechaKey(hoy)) return "Hoy";
  if (fechaKeyStr === fechaKey(ayer)) return "Ayer";

  const [anio, mes, dia] = fechaKeyStr.split("-").map(Number);
  const fecha = new Date(anio, mes - 1, dia);
  const texto = fecha.toLocaleDateString("es-ES", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });

  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

function formatearSemanaGrupo(lunes) {
  const hoy = new Date();
  const lunesActual = lunesDeSemana(hoy);
  const lunesAnterior = new Date(lunesActual);
  lunesAnterior.setDate(lunesActual.getDate() - 7);

  if (lunes.getTime() === lunesActual.getTime()) return "Esta semana";
  if (lunes.getTime() === lunesAnterior.getTime()) return "La semana pasada";

  const texto = lunes.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
  });

  return texto.charAt(0).toUpperCase() + texto.slice(1);
}

export function agruparRegistros(registros) {
  const semanas = new Map();

  registros.forEach((registro) => {
    const fecha = new Date(registro.horaInicio);
    const lunes = lunesDeSemana(fecha);
    const semanaKey = fechaKey(lunes);

    if (!semanas.has(semanaKey)) {
      semanas.set(semanaKey, {
        key: semanaKey,
        lunes,
        total: 0,
        dias: new Map(),
      });
    }

    const semana = semanas.get(semanaKey);
    const diaKey = fechaKey(fecha);

    if (!semana.dias.has(diaKey)) {
      semana.dias.set(diaKey, {
        key: diaKey,
        total: 0,
        registros: [],
      });
    }

    const dia = semana.dias.get(diaKey);
    dia.registros.push(registro);
    dia.total += registro.tiempo || 0;
    semana.total += registro.tiempo || 0;
  });

  return [...semanas.values()]
    .sort((a, b) => b.lunes - a.lunes)
    .map((semana) => ({
      key: semana.key,
      etiqueta: formatearSemanaGrupo(semana.lunes),
      total: semana.total,
      dias: [...semana.dias.values()]
        .sort((a, b) => b.key.localeCompare(a.key))
        .map((dia) => ({
          key: dia.key,
          etiqueta: formatearFechaGrupo(dia.key),
          total: dia.total,
          registros: dia.registros,
        })),
    }));
}

export function toLocalInput(iso) {
  if (!iso) return "";

  let isoConZona = iso;
  if (!iso.endsWith("Z") && !/[+-]\d{2}:\d{2}$/.test(iso)) {
    isoConZona = `${iso}Z`;
  }

  const fecha = new Date(isoConZona);
  const pad = (numero) => String(numero).padStart(2, "0");

  return `${fecha.getFullYear()}-${pad(fecha.getMonth() + 1)}-${pad(fecha.getDate())}T${pad(fecha.getHours())}:${pad(fecha.getMinutes())}`;
}
