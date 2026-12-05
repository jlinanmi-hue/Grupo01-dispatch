import { useState, useEffect, useRef } from "react";
import * as XLSX from "xlsx";
import "../../styles/Reportes.css";

export default function ReportesView() {
  const [tabActiva, setTabActiva] = useState("operativo");
  const [paginaActual, setPaginaActual] = useState(1);
  const [filtro, setFiltro] = useState("todos");
  const [busqueda, setBusqueda] = useState("");
  const [detalleAbierto, setDetalleAbierto] = useState(null);
  const REGISTROS_POR_PAGINA = 10;

  const dialogRef = useRef(null); // ✅ REF PARA EL MODAL NATIVO

  // ✅ EFECTO PARA ABRIR/CERRAR EL DIALOG
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (detalleAbierto) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [detalleAbierto]);

  // ===== DATOS OPERATIVOS (según Excel) =====
  const reportesOperativos = [
    { id: 1, operador: "ALEJANDRO ARROYO", cargo: "OPERADOR DE VOLQUETE", fecha: "19/01/2026", turno: "DIA", carguio: "EEX-043", capacidadCarguio: "3.6m3", acarreo: "ECV-141", capacidadAcarreo: "20m3", fechaHora: "19/01/2026 08:33", origen: "ACOPIO B", longitud: "-100.0000", latitud: "-11.1515", enCola: "08:35", fase: "02.23.23", tipoMaterial: "RELLENO", inicioCarga: "08:40", finCarga: "08:43", fechaHora2: "19/01/2026 08:33", destino: "PPO PLATAFORMA", longitud2: "-100.0000", latitud2: "-11.1515", enCola2: "08:50", inicioDescarga: "08:50", finDescarga: "08:52", horometroIni: "542", horometroFin: "550", kmIni: "48000", kmFin: "58000", combustible: "40GL", mantPreventivo: "Cambio de llantas", mantCorrectivo: "—" },
    { id: 2, operador: "BRUNO ARROYO", cargo: "OPERADOR DE EXCAVADORA", fecha: "19/01/2026", turno: "NOCHE", carguio: "EEX-043", capacidadCarguio: "3.6m3", acarreo: "ECV-142", capacidadAcarreo: "18m3", fechaHora: "19/01/2026 08:35", origen: "ACOPIO C", longitud: "—", latitud: "—", enCola: "08:43", fase: "02.01.09", tipoMaterial: "FUNDACIÓN", inicioCarga: "08:46", finCarga: "08:48", fechaHora2: "19/01/2026 08:35", destino: "—", longitud2: "—", latitud2: "—", enCola2: "—", inicioDescarga: "—", finDescarga: "—", horometroIni: "605", horometroFin: "612", kmIni: "32000", kmFin: "32450", combustible: "30GL", mantPreventivo: "Cambio de cucharón", mantCorrectivo: "—" },
    { id: 3, operador: "ALEJANDRO ARROYO", cargo: "OPERADOR DE VOLQUETE", fecha: "19/01/2026", turno: "NOCHE", carguio: "EEX-043", capacidadCarguio: "3.6m3", acarreo: "ECV-143", capacidadAcarreo: "17m3", fechaHora: "19/01/2026 09:16", origen: "ACOPIO C", longitud: "—", latitud: "—", enCola: "09:20", fase: "02.01.09", tipoMaterial: "FUNDACIÓN", inicioCarga: "09:25", finCarga: "09:28", fechaHora2: "19/01/2026 09:16", destino: "DME BOTADERO", longitud2: "—", latitud2: "—", enCola2: "09:35", inicioDescarga: "09:38", finDescarga: "09:42", horometroIni: "485", horometroFin: "492", kmIni: "29000", kmFin: "29300", combustible: "50GL", mantPreventivo: "—", mantCorrectivo: "Inoperativo por llanta baja" },
    { id: 4, operador: "BRUNO ARROYO", cargo: "OPERADOR DE EXCAVADORA", fecha: "19/01/2026", turno: "DIA", carguio: "EEX-043", capacidadCarguio: "3.6m3", acarreo: "ECV-171", capacidadAcarreo: "20m3", fechaHora: "19/01/2026 08:35", origen: "ACOPIO C", longitud: "—", latitud: "—", enCola: "08:43", fase: "02.01.09", tipoMaterial: "FUNDACIÓN", inicioCarga: "08:46", finCarga: "08:48", fechaHora2: "19/01/2026 08:35", destino: "PLATAFORMA NORTE", longitud2: "—", latitud2: "—", enCola2: "08:55", inicioDescarga: "08:58", finDescarga: "09:01", horometroIni: "720", horometroFin: "728", kmIni: "44000", kmFin: "44500", combustible: "35GL", mantPreventivo: "—", mantCorrectivo: "Inoperativo por llanta baja" },
    { id: 5, operador: "JHON LETURNE", cargo: "OPERADOR DE EXCAVADORA", fecha: "19/01/2026", turno: "DIA", carguio: "EEX-044", capacidadCarguio: "2.41m3", acarreo: "ECV-141", capacidadAcarreo: "20m3", fechaHora: "19/01/2026 08:35", origen: "ACOPIO C", longitud: "—", latitud: "—", enCola: "08:43", fase: "02.01.09", tipoMaterial: "FUNDACIÓN", inicioCarga: "08:46", finCarga: "08:48", fechaHora2: "19/01/2026 08:35", destino: "PPO PLATAFORMA", longitud2: "—", latitud2: "—", enCola2: "08:55", inicioDescarga: "08:58", finDescarga: "09:01", horometroIni: "810", horometroFin: "818", kmIni: "38000", kmFin: "38400", combustible: "28GL", mantPreventivo: "—", mantCorrectivo: "Inoperativo por llanta baja" },
    { id: 6, operador: "HECTOR CASANOVA", cargo: "OPERADOR DE VOLQUETE", fecha: "19/01/2026", turno: "DIA", carguio: "EEX-045", capacidadCarguio: "2.41m3", acarreo: "ECV-244", capacidadAcarreo: "18m3", fechaHora: "19/01/2026 08:35", origen: "ACOPIO C", longitud: "—", latitud: "—", enCola: "08:43", fase: "02.01.09", tipoMaterial: "FUNDACIÓN", inicioCarga: "08:46", finCarga: "08:48", fechaHora2: "19/01/2026 08:35", destino: "PLATAFORMA SUR", longitud2: "—", latitud2: "—", enCola2: "08:55", inicioDescarga: "08:58", finDescarga: "09:01", horometroIni: "715", horometroFin: "720", kmIni: "61000", kmFin: "61200", combustible: "50GL", mantPreventivo: "PREVENTIVO", mantCorrectivo: "—" },
    { id: 7, operador: "HECTOR CASANOVA", cargo: "OPERADOR DE VOLQUETE", fecha: "19/01/2026", turno: "DIA", carguio: "EEX-045", capacidadCarguio: "2.41m3", acarreo: "ECV-141", capacidadAcarreo: "20m3", fechaHora: "19/01/2026 09:15", origen: "ACOPIO B", longitud: "-100.0000", latitud: "-11.1515", enCola: "09:18", fase: "02.23.23", tipoMaterial: "RELLENO", inicioCarga: "09:22", finCarga: "09:25", fechaHora2: "19/01/2026 09:15", destino: "PLATAFORMA NORTE", longitud2: "—", latitud2: "—", enCola2: "09:32", inicioDescarga: "09:35", finDescarga: "09:38", horometroIni: "720", horometroFin: "728", kmIni: "61200", kmFin: "61500", combustible: "—", mantPreventivo: "—", mantCorrectivo: "—" },
    { id: 8, operador: "JHON LETURNE", cargo: "OPERADOR DE VOLQUETE", fecha: "19/01/2026", turno: "DIA", carguio: "EEX-043", capacidadCarguio: "3.6m3", acarreo: "ECV-142", capacidadAcarreo: "18m3", fechaHora: "19/01/2026 09:45", origen: "ACOPIO B", longitud: "-100.0000", latitud: "-11.1515", enCola: "09:48", fase: "02.23.23", tipoMaterial: "RELLENO", inicioCarga: "09:52", finCarga: "09:55", fechaHora2: "19/01/2026 09:45", destino: "DME BOTADERO", longitud2: "—", latitud2: "—", enCola2: "10:03", inicioDescarga: "10:06", finDescarga: "10:09", horometroIni: "818", horometroFin: "826", kmIni: "38400", kmFin: "38800", combustible: "45GL", mantPreventivo: "—", mantCorrectivo: "—" },
    { id: 9, operador: "BRUNO ARROYO", cargo: "OPERADOR DE EXCAVADORA", fecha: "19/01/2026", turno: "DIA", carguio: "EEX-043", capacidadCarguio: "3.6m3", acarreo: "ECV-143", capacidadAcarreo: "17m3", fechaHora: "19/01/2026 10:10", origen: "ACOPIO C", longitud: "—", latitud: "—", enCola: "10:13", fase: "02.01.09", tipoMaterial: "FUNDACIÓN", inicioCarga: "10:17", finCarga: "10:20", fechaHora2: "19/01/2026 10:10", destino: "PPO PLATAFORMA", longitud2: "—", latitud2: "—", enCola2: "10:28", inicioDescarga: "10:31", finDescarga: "10:34", horometroIni: "728", horometroFin: "736", kmIni: "44500", kmFin: "44900", combustible: "40GL", mantPreventivo: "—", mantCorrectivo: "—" },
    { id: 10, operador: "ALEJANDRO ARROYO", cargo: "OPERADOR DE VOLQUETE", fecha: "19/01/2026", turno: "DIA", carguio: "EEX-044", capacidadCarguio: "2.41m3", acarreo: "ECV-144", capacidadAcarreo: "18m3", fechaHora: "19/01/2026 10:35", origen: "ACOPIO C", longitud: "—", latitud: "—", enCola: "10:38", fase: "02.01.09", tipoMaterial: "FUNDACIÓN", inicioCarga: "10:42", finCarga: "10:45", fechaHora2: "19/01/2026 10:35", destino: "PLATAFORMA SUR", longitud2: "—", latitud2: "—", enCola2: "10:53", inicioDescarga: "10:56", finDescarga: "10:59", horometroIni: "492", horometroFin: "500", kmIni: "29300", kmFin: "29700", combustible: "—", mantPreventivo: "—", mantCorrectivo: "—" },
    { id: 11, operador: "HECTOR CASANOVA", cargo: "OPERADOR DE VOLQUETE", fecha: "19/01/2026", turno: "DIA", carguio: "EEX-043", capacidadCarguio: "3.6m3", acarreo: "ECV-145", capacidadAcarreo: "20m3", fechaHora: "19/01/2026 11:00", origen: "ACOPIO B", longitud: "-100.0000", latitud: "-11.1515", enCola: "11:03", fase: "02.23.23", tipoMaterial: "RELLENO", inicioCarga: "11:07", finCarga: "11:10", fechaHora2: "19/01/2026 11:00", destino: "PLATAFORMA NORTE", longitud2: "—", latitud2: "—", enCola2: "11:18", inicioDescarga: "11:21", finDescarga: "11:24", horometroIni: "720", horometroFin: "728", kmIni: "61500", kmFin: "61900", combustible: "42GL", mantPreventivo: "—", mantCorrectivo: "—" },
    { id: 12, operador: "JHON LETURNE", cargo: "OPERADOR DE EXCAVADORA", fecha: "19/01/2026", turno: "DIA", carguio: "EEX-042", capacidadCarguio: "3.6m3", acarreo: "ECV-146", capacidadAcarreo: "17m3", fechaHora: "19/01/2026 11:25", origen: "ACOPIO C", longitud: "—", latitud: "—", enCola: "11:28", fase: "02.01.09", tipoMaterial: "FUNDACIÓN", inicioCarga: "11:32", finCarga: "11:35", fechaHora2: "19/01/2026 11:25", destino: "DME BOTADERO", longitud2: "—", latitud2: "—", enCola2: "11:43", inicioDescarga: "11:46", finDescarga: "11:49", horometroIni: "826", horometroFin: "834", kmIni: "38800", kmFin: "39200", combustible: "48GL", mantPreventivo: "—", mantCorrectivo: "—" },
    { id: 13, operador: "BRUNO ARROYO", cargo: "OPERADOR DE VOLQUETE", fecha: "19/01/2026", turno: "NOCHE", carguio: "EEX-043", capacidadCarguio: "3.6m3", acarreo: "ECV-147", capacidadAcarreo: "20m3", fechaHora: "19/01/2026 19:30", origen: "ACOPIO B", longitud: "-100.0000", latitud: "-11.1515", enCola: "19:33", fase: "02.23.23", tipoMaterial: "RELLENO", inicioCarga: "19:37", finCarga: "19:40", fechaHora2: "19/01/2026 19:30", destino: "PPO PLATAFORMA", longitud2: "—", latitud2: "—", enCola2: "19:48", inicioDescarga: "19:51", finDescarga: "19:54", horometroIni: "736", horometroFin: "744", kmIni: "44900", kmFin: "45300", combustible: "38GL", mantPreventivo: "—", mantCorrectivo: "—" },
    { id: 14, operador: "ALEJANDRO ARROYO", cargo: "OPERADOR DE VOLQUETE", fecha: "19/01/2026", turno: "NOCHE", carguio: "EEX-044", capacidadCarguio: "2.41m3", acarreo: "ECV-148", capacidadAcarreo: "18m3", fechaHora: "19/01/2026 20:00", origen: "ACOPIO C", longitud: "—", latitud: "—", enCola: "20:03", fase: "02.01.09", tipoMaterial: "FUNDACIÓN", inicioCarga: "20:07", finCarga: "20:10", fechaHora2: "19/01/2026 20:00", destino: "PLATAFORMA SUR", longitud2: "—", latitud2: "—", enCola2: "20:18", inicioDescarga: "20:21", finDescarga: "20:24", horometroIni: "500", horometroFin: "508", kmIni: "29700", kmFin: "30100", combustible: "50GL", mantPreventivo: "—", mantCorrectivo: "—" },
    { id: 15, operador: "HECTOR CASANOVA", cargo: "OPERADOR DE VOLQUETE", fecha: "19/01/2026", turno: "NOCHE", carguio: "EEX-043", capacidadCarguio: "3.6m3", acarreo: "ECV-149", capacidadAcarreo: "20m3", fechaHora: "19/01/2026 20:45", origen: "ACOPIO B", longitud: "-100.0000", latitud: "-11.1515", enCola: "20:48", fase: "02.23.23", tipoMaterial: "RELLENO", inicioCarga: "20:52", finCarga: "20:55", fechaHora2: "19/01/2026 20:45", destino: "PLATAFORMA NORTE", longitud2: "—", latitud2: "—", enCola2: "21:03", inicioDescarga: "21:06", finDescarga: "21:09", horometroIni: "728", horometroFin: "736", kmIni: "61900", kmFin: "62300", combustible: "45GL", mantPreventivo: "—", mantCorrectivo: "—" },
    { id: 16, operador: "JHON LETURNE", cargo: "OPERADOR DE VOLQUETE", fecha: "19/01/2026", turno: "NOCHE", carguio: "EEX-042", capacidadCarguio: "3.6m3", acarreo: "ECV-150", capacidadAcarreo: "17m3", fechaHora: "19/01/2026 21:30", origen: "ACOPIO C", longitud: "—", latitud: "—", enCola: "21:33", fase: "02.01.09", tipoMaterial: "FUNDACIÓN", inicioCarga: "21:37", finCarga: "21:40", fechaHora2: "19/01/2026 21:30", destino: "DME BOTADERO", longitud2: "—", latitud2: "—", enCola2: "21:48", inicioDescarga: "21:51", finDescarga: "21:54", horometroIni: "834", horometroFin: "842", kmIni: "39200", kmFin: "39600", combustible: "52GL", mantPreventivo: "—", mantCorrectivo: "—" },
    { id: 17, operador: "BRUNO ARROYO", cargo: "OPERADOR DE EXCAVADORA", fecha: "19/01/2026", turno: "NOCHE", carguio: "EEX-043", capacidadCarguio: "3.6m3", acarreo: "ECV-151", capacidadAcarreo: "20m3", fechaHora: "19/01/2026 22:15", origen: "ACOPIO C", longitud: "—", latitud: "—", enCola: "22:18", fase: "02.01.09", tipoMaterial: "FUNDACIÓN", inicioCarga: "22:22", finCarga: "22:25", fechaHora2: "19/01/2026 22:15", destino: "PPO PLATAFORMA", longitud2: "—", latitud2: "—", enCola2: "22:33", inicioDescarga: "22:36", finDescarga: "22:39", horometroIni: "744", horometroFin: "752", kmIni: "45300", kmFin: "45700", combustible: "36GL", mantPreventivo: "—", mantCorrectivo: "—" },
    { id: 18, operador: "ALEJANDRO ARROYO", cargo: "OPERADOR DE VOLQUETE", fecha: "20/01/2026", turno: "DIA", carguio: "EEX-045", capacidadCarguio: "2.41m3", acarreo: "ECV-141", capacidadAcarreo: "20m3", fechaHora: "20/01/2026 07:00", origen: "ACOPIO B", longitud: "-100.0000", latitud: "-11.1515", enCola: "07:03", fase: "02.23.23", tipoMaterial: "RELLENO", inicioCarga: "07:07", finCarga: "07:10", fechaHora2: "20/01/2026 07:00", destino: "PLATAFORMA NORTE", longitud2: "—", latitud2: "—", enCola2: "07:18", inicioDescarga: "07:21", finDescarga: "07:24", horometroIni: "508", horometroFin: "516", kmIni: "30100", kmFin: "30500", combustible: "40GL", mantPreventivo: "—", mantCorrectivo: "—" },
    { id: 19, operador: "HECTOR CASANOVA", cargo: "OPERADOR DE VOLQUETE", fecha: "20/01/2026", turno: "DIA", carguio: "EEX-043", capacidadCarguio: "3.6m3", acarreo: "ECV-142", capacidadAcarreo: "18m3", fechaHora: "20/01/2026 07:45", origen: "ACOPIO C", longitud: "—", latitud: "—", enCola: "07:48", fase: "02.01.09", tipoMaterial: "FUNDACIÓN", inicioCarga: "07:52", finCarga: "07:55", fechaHora2: "20/01/2026 07:45", destino: "DME BOTADERO", longitud2: "—", latitud2: "—", enCola2: "08:03", inicioDescarga: "08:06", finDescarga: "08:09", horometroIni: "736", horometroFin: "744", kmIni: "62300", kmFin: "62700", combustible: "44GL", mantPreventivo: "—", mantCorrectivo: "—" },
    { id: 20, operador: "JHON LETURNE", cargo: "OPERADOR DE VOLQUETE", fecha: "20/01/2026", turno: "DIA", carguio: "EEX-044", capacidadCarguio: "2.41m3", acarreo: "ECV-143", capacidadAcarreo: "17m3", fechaHora: "20/01/2026 08:30", origen: "ACOPIO B", longitud: "-100.0000", latitud: "-11.1515", enCola: "08:33", fase: "02.23.23", tipoMaterial: "RELLENO", inicioCarga: "08:37", finCarga: "08:40", fechaHora2: "20/01/2026 08:30", destino: "PPO PLATAFORMA", longitud2: "—", latitud2: "—", enCola2: "08:48", inicioDescarga: "08:51", finDescarga: "08:54", horometroIni: "842", horometroFin: "850", kmIni: "39600", kmFin: "40000", combustible: "38GL", mantPreventivo: "—", mantCorrectivo: "—" },
    { id: 21, operador: "BRUNO ARROYO", cargo: "OPERADOR DE EXCAVADORA", fecha: "20/01/2026", turno: "DIA", carguio: "EEX-043", capacidadCarguio: "3.6m3", acarreo: "ECV-144", capacidadAcarreo: "18m3", fechaHora: "20/01/2026 09:15", origen: "ACOPIO C", longitud: "—", latitud: "—", enCola: "09:18", fase: "02.01.09", tipoMaterial: "FUNDACIÓN", inicioCarga: "09:22", finCarga: "09:25", fechaHora2: "20/01/2026 09:15", destino: "PLATAFORMA SUR", longitud2: "—", latitud2: "—", enCola2: "09:33", inicioDescarga: "09:36", finDescarga: "09:39", horometroIni: "752", horometroFin: "760", kmIni: "45700", kmFin: "46100", combustible: "50GL", mantPreventivo: "—", mantCorrectivo: "—" },
    { id: 22, operador: "ALEJANDRO ARROYO", cargo: "OPERADOR DE VOLQUETE", fecha: "20/01/2026", turno: "DIA", carguio: "EEX-045", capacidadCarguio: "2.41m3", acarreo: "ECV-145", capacidadAcarreo: "20m3", fechaHora: "20/01/2026 10:00", origen: "ACOPIO B", longitud: "-100.0000", latitud: "-11.1515", enCola: "10:03", fase: "02.23.23", tipoMaterial: "RELLENO", inicioCarga: "10:07", finCarga: "10:10", fechaHora2: "20/01/2026 10:00", destino: "PLATAFORMA NORTE", longitud2: "—", latitud2: "—", enCola2: "10:18", inicioDescarga: "10:21", finDescarga: "10:24", horometroIni: "516", horometroFin: "524", kmIni: "30500", kmFin: "30900", combustible: "42GL", mantPreventivo: "—", mantCorrectivo: "—" },
    { id: 23, operador: "HECTOR CASANOVA", cargo: "OPERADOR DE VOLQUETE", fecha: "20/01/2026", turno: "DIA", carguio: "EEX-042", capacidadCarguio: "3.6m3", acarreo: "ECV-146", capacidadAcarreo: "17m3", fechaHora: "20/01/2026 10:45", origen: "ACOPIO C", longitud: "—", latitud: "—", enCola: "10:48", fase: "02.01.09", tipoMaterial: "FUNDACIÓN", inicioCarga: "10:52", finCarga: "10:55", fechaHora2: "20/01/2026 10:45", destino: "DME BOTADERO", longitud2: "—", latitud2: "—", enCola2: "11:03", inicioDescarga: "11:06", finDescarga: "11:09", horometroIni: "744", horometroFin: "752", kmIni: "62700", kmFin: "63100", combustible: "48GL", mantPreventivo: "—", mantCorrectivo: "—" },
    { id: 24, operador: "JHON LETURNE", cargo: "OPERADOR DE EXCAVADORA", fecha: "20/01/2026", turno: "NOCHE", carguio: "EEX-043", capacidadCarguio: "3.6m3", acarreo: "ECV-147", capacidadAcarreo: "20m3", fechaHora: "20/01/2026 19:30", origen: "ACOPIO B", longitud: "-100.0000", latitud: "-11.1515", enCola: "19:33", fase: "02.23.23", tipoMaterial: "RELLENO", inicioCarga: "19:37", finCarga: "19:40", fechaHora2: "20/01/2026 19:30", destino: "PPO PLATAFORMA", longitud2: "—", latitud2: "—", enCola2: "19:48", inicioDescarga: "19:51", finDescarga: "19:54", horometroIni: "850", horometroFin: "858", kmIni: "40000", kmFin: "40400", combustible: "40GL", mantPreventivo: "—", mantCorrectivo: "—" },
    { id: 25, operador: "BRUNO ARROYO", cargo: "OPERADOR DE VOLQUETE", fecha: "20/01/2026", turno: "NOCHE", carguio: "EEX-044", capacidadCarguio: "2.41m3", acarreo: "ECV-148", capacidadAcarreo: "18m3", fechaHora: "20/01/2026 20:15", origen: "ACOPIO C", longitud: "—", latitud: "—", enCola: "20:18", fase: "02.01.09", tipoMaterial: "FUNDACIÓN", inicioCarga: "20:22", finCarga: "20:25", fechaHora2: "20/01/2026 20:15", destino: "PLATAFORMA SUR", longitud2: "—", latitud2: "—", enCola2: "20:33", inicioDescarga: "20:36", finDescarga: "20:39", horometroIni: "760", horometroFin: "768", kmIni: "46100", kmFin: "46500", combustible: "46GL", mantPreventivo: "—", mantCorrectivo: "—" },
  ];

  // ===== DATOS DE EXCAVADORAS (Carguío) =====
  const reportesExcavadoras = [
    { id: 1, equipo: "EEX-046", operador: "ALEJANDRO ARROYO", fechaHora: "19/01/2026 08:33", origen: "ACOPIO B", longitud: "-100.0000", latitud: "-11.1515", enCola: "08:35", inicioCarga: "08:40", finCarga: "08:43", cargadora: "ECV-140", fase: "02.23.23", tipoMaterial: "RELLENO", capacidad: "20M3", horometroIni: "542", horometroFin: "550", combustible: "40GL", mantPreventivo: "Cambio de llantas", mantCorrectivo: "—" },
    { id: 2, equipo: "EEX-042", operador: "BRUNO ARROYO", fechaHora: "19/01/2026 08:35", origen: "ACOPIO C", longitud: "—", latitud: "—", enCola: "08:43", inicioCarga: "08:46", finCarga: "08:48", cargadora: "ECV-141", fase: "02.01.09", tipoMaterial: "FUNDACIÓN", capacidad: "17M3", horometroIni: "605", horometroFin: "612", combustible: "30GL", mantPreventivo: "Cambio de cucharón", mantCorrectivo: "—" },
    { id: 3, equipo: "EEX-046", operador: "ALEJANDRO ARROYO", fechaHora: "19/01/2026 09:16", origen: "ACOPIO C", longitud: "—", latitud: "—", enCola: "09:20", inicioCarga: "09:25", finCarga: "09:28", cargadora: "ECV-142", fase: "02.01.09", tipoMaterial: "FUNDACIÓN", capacidad: "20M3", horometroIni: "485", horometroFin: "492", combustible: "50GL", mantPreventivo: "—", mantCorrectivo: "Inoperativo por llanta baja" },
    { id: 4, equipo: "EEX-042", operador: "BRUNO ARROYO", fechaHora: "19/01/2026 08:35", origen: "ACOPIO C", longitud: "—", latitud: "—", enCola: "08:43", inicioCarga: "08:46", finCarga: "08:48", cargadora: "ECV-12", fase: "02.01.09", tipoMaterial: "FUNDACIÓN", capacidad: "17M3", horometroIni: "720", horometroFin: "728", combustible: "35GL", mantPreventivo: "—", mantCorrectivo: "Inoperativo por llanta baja" },
    { id: 5, equipo: "EEX-043", operador: "JHON LETURNE", fechaHora: "19/01/2026 08:35", origen: "ACOPIO C", longitud: "—", latitud: "—", enCola: "08:43", inicioCarga: "08:46", finCarga: "08:48", cargadora: "ECV-143", fase: "02.01.09", tipoMaterial: "FUNDACIÓN", capacidad: "17M3", horometroIni: "810", horometroFin: "818", combustible: "28GL", mantPreventivo: "—", mantCorrectivo: "Inoperativo por llanta baja" },
    { id: 6, equipo: "EEX-044", operador: "HECTOR CASANOVA", fechaHora: "19/01/2026 08:35", origen: "ACOPIO C", longitud: "—", latitud: "—", enCola: "08:43", inicioCarga: "08:46", finCarga: "08:48", cargadora: "ECV-144", fase: "02.01.09", tipoMaterial: "FUNDACIÓN", capacidad: "17M3", horometroIni: "715", horometroFin: "720", combustible: "50GL", mantPreventivo: "PREVENTIVO", mantCorrectivo: "—" },
    { id: 7, equipo: "EEX-043", operador: "JHON LETURNE", fechaHora: "19/01/2026 08:35", origen: "ACOPIO C", longitud: "—", latitud: "—", enCola: "08:43", inicioCarga: "08:46", finCarga: "08:48", cargadora: "ECV-145", fase: "02.01.09", tipoMaterial: "FUNDACIÓN", capacidad: "17M3", horometroIni: "720", horometroFin: "728", combustible: "—", mantPreventivo: "—", mantCorrectivo: "—" },
    { id: 8, equipo: "EEX-042", operador: "BRUNO ARROYO", fechaHora: "19/01/2026 08:35", origen: "ACOPIO C", longitud: "—", latitud: "—", enCola: "08:43", inicioCarga: "08:46", finCarga: "08:48", cargadora: "ECV-146", fase: "02.01.09", tipoMaterial: "FUNDACIÓN", capacidad: "17M3", horometroIni: "818", horometroFin: "826", combustible: "45GL", mantPreventivo: "—", mantCorrectivo: "—" },
    { id: 9, equipo: "EEX-046", operador: "ALEJANDRO ARROYO", fechaHora: "19/01/2026 08:33", origen: "ACOPIO B", longitud: "-100.0000", latitud: "-11.1515", enCola: "08:35", inicioCarga: "08:40", finCarga: "08:43", cargadora: "ECV-147", fase: "02.23.23", tipoMaterial: "RELLENO", capacidad: "20M3", horometroIni: "728", horometroFin: "736", combustible: "40GL", mantPreventivo: "—", mantCorrectivo: "—" },
    { id: 10, equipo: "EEX-046", operador: "ALEJANDRO ARROYO", fechaHora: "19/01/2026 08:33", origen: "ACOPIO B", longitud: "-100.0000", latitud: "-11.1515", enCola: "08:35", inicioCarga: "08:40", finCarga: "08:43", cargadora: "ECV-148", fase: "02.23.23", tipoMaterial: "RELLENO", capacidad: "20M3", horometroIni: "492", horometroFin: "500", combustible: "—", mantPreventivo: "—", mantCorrectivo: "—" },
    { id: 11, equipo: "EEX-046", operador: "ALEJANDRO ARROYO", fechaHora: "19/01/2026 08:33", origen: "ACOPIO B", longitud: "-100.0000", latitud: "-11.1515", enCola: "08:35", inicioCarga: "08:40", finCarga: "08:43", cargadora: "ECV-149", fase: "02.23.23", tipoMaterial: "RELLENO", capacidad: "20M3", horometroIni: "720", horometroFin: "728", combustible: "42GL", mantPreventivo: "—", mantCorrectivo: "—" },
    { id: 12, equipo: "EEX-046", operador: "ALEJANDRO ARROYO", fechaHora: "19/01/2026 08:33", origen: "ACOPIO B", longitud: "-100.0000", latitud: "-11.1515", enCola: "08:35", inicioCarga: "08:40", finCarga: "08:43", cargadora: "ECV-150", fase: "02.23.23", tipoMaterial: "RELLENO", capacidad: "20M3", horometroIni: "826", horometroFin: "834", combustible: "48GL", mantPreventivo: "—", mantCorrectivo: "—" },
    { id: 13, equipo: "EEX-046", operador: "ALEJANDRO ARROYO", fechaHora: "19/01/2026 08:33", origen: "ACOPIO B", longitud: "-100.0000", latitud: "-11.1515", enCola: "08:35", inicioCarga: "08:40", finCarga: "08:43", cargadora: "ECV-151", fase: "02.23.23", tipoMaterial: "RELLENO", capacidad: "20M3", horometroIni: "736", horometroFin: "744", combustible: "38GL", mantPreventivo: "—", mantCorrectivo: "—" },
  ];

  // ===== DATOS MANTENIMIENTO =====
  const reportesMantenimiento = [
    { id: 1, equipo: "ECV-141", operador: "ALEJANDRO ARROYO", fechaHora: "19/01/2026 08:33", tipo: "PREVENTIVO", detalle: "Mantenimiento preventivo — cambio de llantas", duracion: "1h 30min", responsable: "Área Mantenimiento", horometro: "542", km: "48000", combustible: "40GL", observaciones: "Cambio completo de las 4 llantas delanteras por desgaste", estado: "Completado" },
    { id: 2, equipo: "ECV-142", operador: "BRUNO ARROYO", fechaHora: "19/01/2026 08:35", tipo: "PREVENTIVO", detalle: "Cambio de cucharón de excavadora", duracion: "2h 00min", responsable: "Área Mantenimiento", horometro: "605", km: "32000", combustible: "30GL", observaciones: "Reemplazo de cucharón por desgaste severo", estado: "Completado" },
    { id: 3, equipo: "ECV-143", operador: "ALEJANDRO ARROYO", fechaHora: "19/01/2026 09:16", tipo: "CORRECTIVO", detalle: "Inoperativo por llanta baja", duracion: "45min", responsable: "Área Mantenimiento", horometro: "485", km: "29000", combustible: "50GL", observaciones: "Se pinchó la llanta trasera derecha, se parcha en campo", estado: "Completado" },
    { id: 4, equipo: "ECV-171", operador: "BRUNO ARROYO", fechaHora: "19/01/2026 08:35", tipo: "CORRECTIVO", detalle: "Inoperativo por llanta baja", duracion: "40min", responsable: "Área Mantenimiento", horometro: "720", km: "44000", combustible: "35GL", observaciones: "Reparación de llanta pinchada en el frente de carguío", estado: "Completado" },
    { id: 5, equipo: "ECV-141", operador: "JHON LETURNE", fechaHora: "19/01/2026 12:00", tipo: "PREVENTIVO", detalle: "Cambio de aceite y filtros programados", duracion: "1h 45min", responsable: "Área Mantenimiento", horometro: "826", km: "38400", combustible: "45GL", observaciones: "Cambio de aceite motor y filtro de aire", estado: "Completado" },
    { id: 6, equipo: "EEX-043", operador: "HECTOR CASANOVA", fechaHora: "19/01/2026 14:00", tipo: "CORRECTIVO", detalle: "Falla hidráulica en brazo principal", duracion: "3h 15min", responsable: "Área Mantenimiento", horometro: "728", km: "—", combustible: "—", observaciones: "Fuga de aceite hidráulico en el brazo, se reemplazó sello", estado: "Completado" },
    { id: 7, equipo: "ECV-144", operador: "ALEJANDRO ARROYO", fechaHora: "19/01/2026 15:30", tipo: "PREVENTIVO", detalle: "Revisión general de 500 horas", duracion: "2h 30min", responsable: "Área Mantenimiento", horometro: "500", km: "29700", combustible: "—", observaciones: "Revisión completa del sistema de frenos y suspensión", estado: "Completado" },
    { id: 8, equipo: "EEX-044", operador: "JHON LETURNE", fechaHora: "19/01/2026 16:45", tipo: "CORRECTIVO", detalle: "Cambio de manguera rota del sistema de refrigeración", duracion: "1h 00min", responsable: "Área Mantenimiento", horometro: "834", km: "—", combustible: "48GL", observaciones: "Manguera reventada por sobrecalentamiento del motor", estado: "Completado" },
    { id: 9, equipo: "ECV-145", operador: "HECTOR CASANOVA", fechaHora: "19/01/2026 17:00", tipo: "PREVENTIVO", detalle: "Lubricación general y engrase de chasis", duracion: "1h 15min", responsable: "Área Mantenimiento", horometro: "720", km: "61500", combustible: "42GL", observaciones: "Mantenimiento preventivo de rutina cada 250 horas", estado: "Completado" },
    { id: 10, equipo: "ECV-146", operador: "JHON LETURNE", fechaHora: "19/01/2026 18:00", tipo: "CORRECTIVO", detalle: "Cambio de pastillas de freno desgastadas", duracion: "2h 00min", responsable: "Área Mantenimiento", horometro: "826", km: "38800", combustible: "—", observaciones: "Pastillas traseras desgastadas al mínimo, se reemplazaron", estado: "Completado" },
    { id: 11, equipo: "EEX-042", operador: "BRUNO ARROYO", fechaHora: "20/01/2026 08:00", tipo: "PREVENTIVO", detalle: "Cambio de aceite hidráulico y filtros", duracion: "2h 15min", responsable: "Área Mantenimiento", horometro: "728", km: "—", combustible: "40GL", observaciones: "Cambio programado cada 500 horas de operación", estado: "Completado" },
    { id: 12, equipo: "ECV-147", operador: "BRUNO ARROYO", fechaHora: "20/01/2026 10:30", tipo: "CORRECTIVO", detalle: "Faro delantero roto por impacto", duracion: "30min", responsable: "Área Mantenimiento", horometro: "736", km: "44900", combustible: "38GL", observaciones: "Faro dañado al chocar con roca en el frente", estado: "Completado" },
    { id: 13, equipo: "ECV-148", operador: "ALEJANDRO ARROYO", fechaHora: "20/01/2026 12:00", tipo: "PREVENTIVO", detalle: "Inspección de 1000 horas", duracion: "3h 00min", responsable: "Área Mantenimiento", horometro: "500", km: "30100", combustible: "50GL", observaciones: "Inspección programada mayor del sistema de transmisión", estado: "En proceso" },
    { id: 14, equipo: "ECV-149", operador: "HECTOR CASANOVA", fechaHora: "20/01/2026 14:30", tipo: "CORRECTIVO", detalle: "Falla en sistema eléctrico de arranque", duracion: "1h 30min", responsable: "Área Mantenimiento", horometro: "728", km: "62300", combustible: "45GL", observaciones: "Batería descargada y alternador con falla, se reemplazó", estado: "Completado" },
    { id: 15, equipo: "ECV-150", operador: "JHON LETURNE", fechaHora: "20/01/2026 16:00", tipo: "PREVENTIVO", detalle: "Cambio de neumáticos preventivo", duracion: "1h 45min", responsable: "Área Mantenimiento", horometro: "842", km: "39600", combustible: "52GL", observaciones: "Rotación de neumáticos para desgaste uniforme", estado: "Completado" },
    { id: 16, equipo: "EEX-043", operador: "BRUNO ARROYO", fechaHora: "21/01/2026 09:00", tipo: "PREVENTIVO", detalle: "Revisión general de motor", duracion: "4h 00min", responsable: "Área Mantenimiento", horometro: "744", km: "—", combustible: "36GL", observaciones: "Ajuste de válvulas y cambio de correa de distribución", estado: "En proceso" },
    { id: 17, equipo: "ECV-151", operador: "ALEJANDRO ARROYO", fechaHora: "21/01/2026 11:30", tipo: "CORRECTIVO", detalle: "Reparación de tolva trasera", duracion: "2h 30min", responsable: "Área Mantenimiento", horometro: "508", km: "30500", combustible: "40GL", observaciones: "Golpe en la tolva por impacto con roca de gran tamaño", estado: "Completado" },
    { id: 18, equipo: "ECV-141", operador: "HECTOR CASANOVA", fechaHora: "21/01/2026 14:00", tipo: "PREVENTIVO", detalle: "Cambio de correa de ventilador", duracion: "1h 00min", responsable: "Área Mantenimiento", horometro: "850", km: "40000", combustible: "—", observaciones: "Mantenimiento preventivo programado cada 250 horas", estado: "Completado" },
    { id: 19, equipo: "EEX-044", operador: "JHON LETURNE", fechaHora: "21/01/2026 16:30", tipo: "CORRECTIVO", detalle: "Falla en sistema de orugas", duracion: "5h 00min", responsable: "Área Mantenimiento", horometro: "760", km: "—", combustible: "46GL", observaciones: "Cadena de oruga desgastada, requiere cambio urgente", estado: "En proceso" },
    { id: 20, equipo: "ECV-142", operador: "ALEJANDRO ARROYO", fechaHora: "22/01/2026 08:30", tipo: "PREVENTIVO", detalle: "Mantenimiento preventivo 500 horas", duracion: "3h 30min", responsable: "Área Mantenimiento", horometro: "516", km: "30900", combustible: "42GL", observaciones: "Revisión completa siguiendo protocolo de mantenimiento", estado: "En proceso" },
  ];

  // ===== EXPORTAR EXCEL =====
  const exportarAExcel = () => {
    let datos, nombreHoja;

    if (tabActiva === "operativo") {
      datos = reportesOperativos;
      nombreHoja = "Reporte Operativo";
    } else if (tabActiva === "excavadoras") {
      datos = reportesExcavadoras;
      nombreHoja = "Reporte Excavadoras";
    } else {
      datos = reportesMantenimiento;
      nombreHoja = "Reporte Mantenimiento";
    }

    const filas = datos.map((r) => {
      if (tabActiva === "operativo") {
        return {
          "Operador": r.operador,
          "Cargo": r.cargo,
          "Fecha": r.fecha,
          "Turno": r.turno,
          "Carguío": r.carguio,
          "Cap. Carguío": r.capacidadCarguio,
          "Acarreo": r.acarreo,
          "Cap. Acarreo": r.capacidadAcarreo,
          "Fecha/Hora": r.fechaHora,
          "Origen": r.origen,
          "Longitud": r.longitud,
          "Latitud": r.latitud,
          "En Cola": r.enCola,
          "Fase": r.fase,
          "Tipo Material": r.tipoMaterial,
          "Inicio Carga": r.inicioCarga,
          "Fin Carga": r.finCarga,
          "Destino": r.destino,
          "En Cola (Descarga)": r.enCola2,
          "Inicio Descarga": r.inicioDescarga,
          "Fin Descarga": r.finDescarga,
          "Horómetro Inicial": r.horometroIni,
          "Horómetro Final": r.horometroFin,
          "Kilometraje Inicial": r.kmIni,
          "Kilometraje Final": r.kmFin,
          "Combustible": r.combustible,
          "Mant. Preventivo": r.mantPreventivo,
          "Mant. Correctivo": r.mantCorrectivo,
        };
      } else if (tabActiva === "excavadoras") {
        return {
          "Equipo": r.equipo,
          "Operador": r.operador,
          "Fecha/Hora": r.fechaHora,
          "Origen": r.origen,
          "Longitud": r.longitud,
          "Latitud": r.latitud,
          "En Cola": r.enCola,
          "Inicio Carga": r.inicioCarga,
          "Fin Carga": r.finCarga,
          "Cargadora": r.cargadora,
          "Fase": r.fase,
          "Tipo Material": r.tipoMaterial,
          "Capacidad": r.capacidad,
          "Horómetro Inicial": r.horometroIni,
          "Horómetro Final": r.horometroFin,
          "Combustible": r.combustible,
          "Mant. Preventivo": r.mantPreventivo,
          "Mant. Correctivo": r.mantCorrectivo,
        };
      } else {
        return {
          "Equipo": r.equipo,
          "Operador": r.operador,
          "Fecha/Hora": r.fechaHora,
          "Tipo": r.tipo,
          "Detalle": r.detalle,
          "Duración": r.duracion,
          "Responsable": r.responsable,
          "Horómetro": r.horometro,
          "Kilometraje": r.km,
          "Combustible": r.combustible,
          "Observaciones": r.observaciones,
          "Estado": r.estado,
        };
      }
    });

    const worksheet = XLSX.utils.json_to_sheet(filas);

    const columnas = Object.keys(filas[0] || {});
    const anchos = columnas.map((col) => {
      const anchoMax = Math.max(
        col.length,
        ...filas.map((f) => String(f[col] || "").length)
      );
      return { wch: Math.min(anchoMax + 2, 40) };
    });
    worksheet["!cols"] = anchos;
    worksheet["!freeze"] = { xSplit: 0, ySplit: 1 };

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, nombreHoja);

    const fecha = new Date().toISOString().slice(0, 10);
    const nombreArchivo = `Reporte_${tabActiva}_${fecha}.xlsx`;

    XLSX.writeFile(workbook, nombreArchivo);
  };

  // ===== FILTRAR Y PAGINAR =====
  const datosFiltrados = (
    tabActiva === "operativo"
      ? reportesOperativos
      : tabActiva === "excavadoras"
      ? reportesExcavadoras
      : reportesMantenimiento
  ).filter((r) => {
    const t = busqueda.toLowerCase();
    return (
      (r.operador || "").toLowerCase().includes(t) ||
      (r.equipo || r.acarreo || r.carguio || "").toLowerCase().includes(t) ||
      (r.tipoMaterial || "").toLowerCase().includes(t)
    );
  });

  const totalPaginas = Math.ceil(datosFiltrados.length / REGISTROS_POR_PAGINA);
  const inicio = (paginaActual - 1) * REGISTROS_POR_PAGINA;
  const datosPagina = datosFiltrados.slice(inicio, inicio + REGISTROS_POR_PAGINA);

  return (
    <div className="reportes-view-container">
      {/* HEADER */}
      <div className="view-header">
        <div>
          <h2 className="view-title">Reportes del Sistema</h2>
          <p className="view-subtitle">
            Reporte Operativo, Excavadoras y Mantenimiento en tiempo real
          </p>
        </div>
        <button className="btn-export-excel" onClick={exportarAExcel}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" y1="15" x2="12" y2="3" />
          </svg>
          Exportar a Excel
        </button>
      </div>

      {/* TABS */}
      <div className="reportes-main-tabs" role="tablist" aria-label="Tipos de reportes">
        <button
          role="tab"
          aria-selected={tabActiva === "operativo"}
          className={`main-tab ${tabActiva === "operativo" ? "active" : ""}`}
          onClick={() => { setTabActiva("operativo"); setPaginaActual(1); }}
        >
          📊 Reporte Operativo Volquetes
        </button>
        <button
          role="tab"
          aria-selected={tabActiva === "excavadoras"}
          className={`main-tab ${tabActiva === "excavadoras" ? "active" : ""}`}
          onClick={() => { setTabActiva("excavadoras"); setPaginaActual(1); }}
        >
          ⛏ Reporte Excavadoras
        </button>
        <button
          role="tab"
          aria-selected={tabActiva === "mantenimiento"}
          className={`main-tab ${tabActiva === "mantenimiento" ? "active" : ""}`}
          onClick={() => { setTabActiva("mantenimiento"); setPaginaActual(1); }}
        >
          🛠 Reporte de Mantenimiento
        </button>
      </div>

      {/* BUSCADOR */}
      <div className="reportes-filter-bar">
        <div className="search-input-wrap">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Buscar por operador, equipo o material..."
            value={busqueda}
            onChange={(e) => { setBusqueda(e.target.value); setPaginaActual(1); }}
            aria-label="Buscar en los reportes"
          />
        </div>
        <span className="results-count">
          {datosFiltrados.length} registros
        </span>
      </div>

      {/* ===== TABLA OPERATIVA (VOLQUETES) ===== */}
      {tabActiva === "operativo" && (
        <div className="table-wrapper">
          <table className="dispatch-table">
            <thead>
              <tr>
                <th>OPERADOR</th>
                <th>CARGO</th>
                <th>FECHA</th>
                <th>TURNO</th>
                <th>CARGUÍO</th>
                <th>CAP.</th>
                <th>ACARREO</th>
                <th>CAP.</th>
                <th>FECHA/HORA</th>
                <th>ORIGEN</th>
                <th>LONG.</th>
                <th>LAT.</th>
                <th>EN COLA</th>
                <th>FASE</th>
                <th>MATERIAL</th>
                <th>INI. CARGA</th>
                <th>FIN CARGA</th>
                <th>DESTINO</th>
                <th>EN COLA</th>
                <th>INI. DESCARGA</th>
                <th>FIN DESCARGA</th>
                <th>HORÓM. INI.</th>
                <th>HORÓM. FIN.</th>
                <th>KM INI.</th>
                <th>KM FIN.</th>
                <th>COMB.</th>
                <th>MANT. PREV.</th>
                <th>MANT. CORR.</th>
              </tr>
            </thead>
            <tbody>
              {datosPagina.map((r) => (
                <tr key={r.id}>
                  <td className="cell-bold">{r.operador}</td>
                  <td>{r.cargo}</td>
                  <td>{r.fecha}</td>
                  <td>
                    <span className={`badge-turno ${r.turno === "DIA" ? "dia" : "noche"}`}>
                      {r.turno}
                    </span>
                  </td>
                  <td><span className="badge-cargadora">{r.carguio}</span></td>
                  <td>{r.capacidadCarguio}</td>
                  <td><span className="badge-codigo">{r.acarreo}</span></td>
                  <td>{r.capacidadAcarreo}</td>
                  <td>{r.fechaHora}</td>
                  <td>{r.origen}</td>
                  <td>{r.longitud}</td>
                  <td>{r.latitud}</td>
                  <td>{r.enCola}</td>
                  <td>{r.fase}</td>
                  <td>
                    <span className={`badge-material ${(r.tipoMaterial || "").toLowerCase()}`}>
                      {r.tipoMaterial}
                    </span>
                  </td>
                  <td>{r.inicioCarga}</td>
                  <td>{r.finCarga}</td>
                  <td>{r.destino}</td>
                  <td>{r.enCola2}</td>
                  <td>{r.inicioDescarga}</td>
                  <td>{r.finDescarga}</td>
                  <td>{r.horometroIni}</td>
                  <td>{r.horometroFin}</td>
                  <td>{r.kmIni}</td>
                  <td>{r.kmFin}</td>
                  <td>{r.combustible}</td>
                  <td>{r.mantPreventivo}</td>
                  <td>{r.mantCorrectivo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ===== TABLA EXCAVADORAS ===== */}
      {tabActiva === "excavadoras" && (
        <div className="table-wrapper">
          <table className="dispatch-table">
            <thead>
              <tr>
                <th>EQUIPO</th>
                <th>OPERADOR</th>
                <th>FECHA/HORA</th>
                <th>ORIGEN</th>
                <th>LONG.</th>
                <th>LAT.</th>
                <th>EN COLA</th>
                <th>INI. CARGA</th>
                <th>FIN CARGA</th>
                <th>CARGADORA</th>
                <th>FASE</th>
                <th>MATERIAL</th>
                <th>CAPACIDAD</th>
                <th>HORÓM. INI.</th>
                <th>HORÓM. FIN.</th>
                <th>COMB.</th>
                <th>MANT. PREV.</th>
                <th>MANT. CORR.</th>
              </tr>
            </thead>
            <tbody>
              {datosPagina.map((r) => (
                <tr key={r.id}>
                  <td><span className="badge-codigo">{r.equipo}</span></td>
                  <td className="cell-bold">{r.operador}</td>
                  <td>{r.fechaHora}</td>
                  <td>{r.origen}</td>
                  <td>{r.longitud}</td>
                  <td>{r.latitud}</td>
                  <td>{r.enCola}</td>
                  <td>{r.inicioCarga}</td>
                  <td>{r.finCarga}</td>
                  <td><span className="badge-cargadora">{r.cargadora}</span></td>
                  <td>{r.fase}</td>
                  <td>
                    <span className={`badge-material ${(r.tipoMaterial || "").toLowerCase()}`}>
                      {r.tipoMaterial}
                    </span>
                  </td>
                  <td>{r.capacidad}</td>
                  <td>{r.horometroIni}</td>
                  <td>{r.horometroFin}</td>
                  <td>{r.combustible}</td>
                  <td>{r.mantPreventivo}</td>
                  <td>{r.mantCorrectivo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ===== TABLA MANTENIMIENTO ===== */}
      {tabActiva === "mantenimiento" && (
        <div className="table-wrapper">
          <table className="dispatch-table">
            <thead>
              <tr>
                <th>EQUIPO</th>
                <th>OPERADOR</th>
                <th>FECHA/HORA</th>
                <th>TIPO</th>
                <th>DETALLE</th>
                <th>DURACIÓN</th>
                <th>RESPONSABLE</th>
                <th>ESTADO</th>
                <th>DETALLE</th>
              </tr>
            </thead>
            <tbody>
              {datosPagina.map((r) => (
                <tr key={r.id}>
                  <td><span className="badge-codigo">{r.equipo}</span></td>
                  <td className="cell-bold">{r.operador}</td>
                  <td>{r.fechaHora}</td>
                  <td>
                    <span className={`badge-material ${r.tipo === "PREVENTIVO" ? "fundacion" : "inadecuado"}`}>
                      {r.tipo}
                    </span>
                  </td>
                  <td>{r.detalle}</td>
                  <td>{r.duracion}</td>
                  <td>{r.responsable}</td>
                  <td>
                    <span className={`status-pill ${r.estado === "Completado" ? "ok" : "warning"}`}>
                      {r.estado}
                    </span>
                  </td>
                  <td>
                    <button
                      className="btn-ojo"
                      onClick={() => setDetalleAbierto(r)}
                      title="Ver detalle"
                      aria-label={`Ver detalle de mantenimiento del equipo ${r.equipo}`}
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* PAGINACIÓN */}
      <div className="paginacion">
        <button
          className="btn-pagina"
          onClick={() => setPaginaActual((p) => Math.max(1, p - 1))}
          disabled={paginaActual === 1}
          aria-label="Página anterior"
        >
          ← Anterior
        </button>

        <span className="pagina-info">
          Página <strong>{paginaActual}</strong> de <strong>{totalPaginas || 1}</strong>
        </span>

        <button
          className="btn-pagina"
          onClick={() => setPaginaActual((p) => Math.min(totalPaginas, p + 1))}
          disabled={paginaActual >= totalPaginas}
          aria-label="Página siguiente"
        >
          Siguiente →
        </button>
      </div>

      {/* ✅ MODAL DE DETALLE COMO <dialog> NATIVO */}
      {detalleAbierto && (
        <dialog
          ref={dialogRef}
          className="modal-backdrop-dialog"
          onClose={() => setDetalleAbierto(null)}
          onCancel={() => setDetalleAbierto(null)}
          aria-labelledby="modal-title-detalle-mant"
        >
          <div className="modal-detalle" onClick={(e) => e.stopPropagation()}>
            <button 
              className="modal-close" 
              onClick={() => setDetalleAbierto(null)}
              aria-label="Cerrar ventana de detalle"
            >
              ×
            </button>

            <div className="modal-header">
              <span className={`badge-material ${detalleAbierto.tipo === "PREVENTIVO" ? "fundacion" : "inadecuado"}`}>
                {detalleAbierto.tipo}
              </span>
              <h3 id="modal-title-detalle-mant">Detalle de Mantenimiento</h3>
            </div>

            <div className="modal-body">
              <div className="detalle-row">
                <span>Equipo:</span>
                <strong>{detalleAbierto.equipo}</strong>
              </div>
              <div className="detalle-row">
                <span>Operador:</span>
                <strong>{detalleAbierto.operador}</strong>
              </div>
              <div className="detalle-row">
                <span>Fecha / Hora:</span>
                <strong>{detalleAbierto.fechaHora}</strong>
              </div>
              <div className="detalle-row">
                <span>Detalle del mantenimiento:</span>
                <strong>{detalleAbierto.detalle}</strong>
              </div>
              <div className="detalle-row">
                <span>Duración:</span>
                <strong>{detalleAbierto.duracion}</strong>
              </div>
              <div className="detalle-row">
                <span>Responsable:</span>
                <strong>{detalleAbierto.responsable}</strong>
              </div>
              <div className="detalle-row">
                <span>Horómetro:</span>
                <strong>{detalleAbierto.horometro}</strong>
              </div>
              <div className="detalle-row">
                <span>Kilometraje:</span>
                <strong>{detalleAbierto.km}</strong>
              </div>
              <div className="detalle-row">
                <span>Combustible:</span>
                <strong>{detalleAbierto.combustible}</strong>
              </div>
              <div className="detalle-observaciones">
                <span>Observaciones:</span>
                <p>{detalleAbierto.observaciones}</p>
              </div>
              <div className="detalle-row">
                <span>Estado:</span>
                <span className={`status-pill ${detalleAbierto.estado === "Completado" ? "ok" : "warning"}`}>
                  {detalleAbierto.estado}
                </span>
              </div>
            </div>

            <div className="modal-footer">
              <button className="btn-cerrar" onClick={() => setDetalleAbierto(null)}>
                Cerrar
              </button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}