import { useState, useEffect, useMemo, useRef } from "react";

export default function DashboardView({ onNavigate }) {
  const [periodoSeleccionado, setPeriodoSeleccionado] = useState("semana");
  const [hoveredBar, setHoveredBar] = useState(null);
  const [hoveredSlice, setHoveredSlice] = useState(null);

  // ===== RELOJ EN VIVO =====
  const [horaActual, setHoraActual] = useState(new Date());
  const [ultimaSync, setUltimaSync] = useState(new Date());

  // ===== KPIs DINÁMICOS (simulan datos del móvil) =====
  const [totalViajes, setTotalViajes] = useState(142);
  const [volumen, setVolumen] = useState(850);
  const [equiposActivos, setEquiposActivos] = useState(38);
  
  // ✅ CORRECCIÓN APLICADA: useRef en lugar de useState
  const combustibleRef = useRef(1450); 

  // ===== ALERTAS ACTIVAS (vienen del móvil) =====
  const [alertas, setAlertas] = useState([
    {
      id: 1,
      tipo: "mantenimiento_correctivo",
      equipo: "ECV-142",
      operador: "Alejandro Arroyo",
      mensaje: "Correctivo: llanta pinchada en campo",
      hora: "08:45",
      hace: "Hace 5 min",
      severidad: "alta",
    },
    {
      id: 2,
      tipo: "sin_combustible",
      equipo: "EEX-043",
      operador: "Bruno Arroyo",
      mensaje: "Equipo sin combustible hace 30 min",
      hora: "08:20",
      hace: "Hace 30 min",
      severidad: "alta",
    },
    {
      id: 3,
      tipo: "mantenimiento_preventivo",
      equipo: "ECV-144",
      operador: "Hector Casanova",
      mensaje: "Preventivo programado: cambio de aceite 500h",
      hora: "08:35",
      hace: "Hace 15 min",
      severidad: "media",
    },
    {
      id: 4,
      tipo: "sin_combustible",
      equipo: "ECV-147",
      operador: "Jhon Leturne",
      mensaje: "Nivel bajo de combustible (10%)",
      hora: "08:50",
      hace: "Hace 2 min",
      severidad: "media",
    },
  ]);

  // Efecto: reloj actualiza cada segundo
  useEffect(() => {
    const interval = setInterval(() => {
      setHoraActual(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Efecto: KPIs se actualizan cada 5 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setTotalViajes((v) => v + Math.floor(Math.random() * 2));
      setVolumen((v) => v + Math.floor(Math.random() * 8));
      
      // ✅ CORRECCIÓN APLICADA: Actualizamos la referencia, no el estado
      combustibleRef.current = combustibleRef.current + Math.floor(Math.random() * 4);
      
      setUltimaSync(new Date());
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Optimización: Memorizamos los datos estáticos de los gráficos para que no se recalculen cada segundo por el reloj
  const datosBarras = useMemo(() => [
    { dia: "Lun", registros: 118, volumen: "710 m³", esHoy: false },
    { dia: "Mar", registros: 125, volumen: "750 m³", esHoy: false },
    { dia: "Mié", registros: 142, volumen: "850 m³", esHoy: true },
    { dia: "Jue", registros: 135, volumen: "810 m³", esHoy: false },
    { dia: "Vie", registros: 154, volumen: "920 m³", esHoy: false },
    { dia: "Sáb", registros: 130, volumen: "780 m³", esHoy: false },
    { dia: "Dom", registros: 98, volumen: "590 m³", esHoy: false },
  ], []);

  const datosPastel = useMemo(() => [
    {
      label: "02.23.23 - RELLENO MURO",
      porcentaje: 42,
      volumen: "357 m³",
      color: "#2563EB",
      strokeDasharray: "42 58",
      strokeDashoffset: "25",
    },
    {
      label: "02.01.09 - INADECUADO",
      porcentaje: 31,
      volumen: "263 m³",
      color: "#F97316",
      strokeDasharray: "31 69",
      strokeDashoffset: "-17",
    },
    {
      label: "02.02.01 - RELLENO PLAT.",
      porcentaje: 18,
      volumen: "153 m³",
      color: "#F59E0B",
      strokeDasharray: "18 82",
      strokeDashoffset: "-48",
    },
    {
      label: "02.23.03 - INCOMPETENTE",
      porcentaje: 9,
      volumen: "77 m³",
      color: "#10B981",
      strokeDasharray: "9 91",
      strokeDashoffset: "-66",
    },
  ], []);

  const maxRegistros = 160;

  return (
    <div className="dashboard-view-container">
      {/* CABECERA */}
      <div className="view-header">
        <div>
          {/* BADGE EN VIVO */}
          <div className="dashboard-live-badge" role="status" aria-live="polite">
            <span className="live-pulse"></span>
            <span>EN VIVO</span>
            <span className="live-time">
              {horaActual.toLocaleTimeString("es-PE", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
              })}
            </span>
          </div>

          <h2 className="view-title">Dashboard Operativo y Estadísticas</h2>
          <p className="view-subtitle">
            Monitoreo en tiempo real de registros diarios, concurrencia y distribución de carga
          </p>
          <p className="dashboard-sync-info">
            Última sincronización:{" "}
            {ultimaSync.toLocaleTimeString("es-PE", {
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
            })}
          </p>
        </div>

        {/* SELECTOR DE PERÍODO */}
        <div className="dashboard-periodo-pills" role="group" aria-label="Seleccionar período de tiempo">
          <button
            type="button"
            className={`period-btn ${periodoSeleccionado === "hoy" ? "active" : ""}`}
            onClick={() => setPeriodoSeleccionado("hoy")}
            aria-pressed={periodoSeleccionado === "hoy"}
          >
            Hoy
          </button>
          <button
            type="button"
            className={`period-btn ${periodoSeleccionado === "semana" ? "active" : ""}`}
            onClick={() => setPeriodoSeleccionado("semana")}
            aria-pressed={periodoSeleccionado === "semana"}
          >
            Esta Semana
          </button>
          <button
            type="button"
            className={`period-btn ${periodoSeleccionado === "mes" ? "active" : ""}`}
            onClick={() => setPeriodoSeleccionado("mes")}
            aria-pressed={periodoSeleccionado === "mes"}
          >
            Mensual
          </button>
        </div>
      </div>

      {/* ============ PANEL DE ALERTAS ACTIVAS ============ */}
      {alertas.length > 0 && (
        <section className="alertas-section">
          <div className="alertas-header">
            <h3>
              <span className="alertas-icon-pulse"></span>
              Alertas Activas
              <span className="alertas-count">{alertas.length}</span>
            </h3>
            <span className="alertas-subtitle">
              Recibidas del móvil en tiempo real
            </span>
          </div>

          <div className="alertas-grid">
            {alertas.map((alerta) => (
              <div
                key={alerta.id}
                className={`alerta-card ${alerta.severidad}`}
              >
                <div className="alerta-header-row">
                  <span className={`alerta-tipo-badge ${alerta.tipo}`}>
                    {alerta.tipo === "mantenimiento_preventivo" && "🔧 Preventivo"}
                    {alerta.tipo === "mantenimiento_correctivo" && "⚠️ Correctivo"}
                    {alerta.tipo === "sin_combustible" && "⛽ Sin Combustible"}
                  </span>
                  <span className="alerta-hora">{alerta.hace}</span>
                </div>

                <div className="alerta-body">
                  <div className="alerta-equipo-row">
                    <strong className="alerta-equipo">{alerta.equipo}</strong>
                    <span className="alerta-hora-exacta">{alerta.hora}</span>
                  </div>
                  <span className="alerta-operador">👤 {alerta.operador}</span>
                  <p className="alerta-mensaje">{alerta.mensaje}</p>
                </div>

                <button
                  className="alerta-btn-ver"
                  onClick={() => {
                    alert(
                      `📋 Abriendo detalle de alerta:\n\nEquipo: ${alerta.equipo}\nOperador: ${alerta.operador}\n${alerta.mensaje}`
                    );
                  }}
                  aria-label={`Ver detalle de alerta para el equipo ${alerta.equipo}`}
                >
                  Ver detalle →
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FILA DE INDICADORES CLAVE (KPIS) */}
      <div className="dashboard-metrics-grid">
        {/* 1.1 USUARIOS CONECTADOS DIARIOS */}
        <div className="dash-card featured-user-card">
          <div className="dash-card-icon blue" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
          <div className="dash-card-info">
            <div className="card-top-badge">
              <span className="live-dot-pulse"></span>
              <span className="card-lbl">1.1 Usuarios Conectados Diarios</span>
            </div>
            <strong className="card-num big-accent">{equiposActivos} Usuarios</strong>
            <div className="users-breakdown-chips">
              <span className="chip-turno dia">
                ☀️ Turno Día: <strong>26</strong>
              </span>
              <span className="chip-turno noche">
                🌙 Turno Noche: <strong>12</strong>
              </span>
            </div>
            <span className="card-trend positive">
              Pico hoy: 42 activos a las 11:30 AM
            </span>
          </div>
        </div>

        {/* TOTAL DE REGISTROS POR DÍA */}
        <div className="dash-card">
          <div className="dash-card-icon orange" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M3 9h18" />
              <path d="M9 21V9" />
            </svg>
          </div>
          <div className="dash-card-info">
            <span className="card-lbl">Total Registros por Día</span>
            <strong className="card-num">{totalViajes} Registros</strong>
            <span className="card-trend positive">↑ +18% vs. promedio diario</span>
            <span className="card-subdetail">94 Acarreo · 28 Carguío · 20 Servicios</span>
          </div>
        </div>

        {/* PRODUCCIÓN TOTAL */}
        <div className="dash-card">
          <div className="dash-card-icon green" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
            </svg>
          </div>
          <div className="dash-card-info">
            <span className="card-lbl">Producción Volumétrica</span>
            <strong className="card-num">{volumen.toLocaleString()} m³</strong>
            <span className="card-trend positive">
              {Math.floor(totalViajes / 3)} Viajes despachados
            </span>
            <span className="card-subdetail">Meta turno: 800 m³ (Cumplido 106%)</span>
          </div>
        </div>

        {/* TIEMPO MEDIO DE CICLO */}
        <div className="dash-card">
          <div className="dash-card-icon amber" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <div className="dash-card-info">
            <span className="card-lbl">Tiempo Medio de Ciclo</span>
            <strong className="card-num">24.5 min</strong>
            <span className="card-trend">Óptimo (Meta &lt; 28 min)</span>
            <span className="card-subdetail">Carga: 3.2m · Ruta: 18m · Vaciado: 3.3m</span>
          </div>
        </div>
      </div>

      {/* FILA DE GRÁFICOS */}
      <div className="dashboard-charts-row">
        {/* GRÁFICO DE BARRAS */}
        <div className="dash-chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Total de Registros por Día</h3>
              <p className="chart-subtitle">
                Frecuencia diaria de ciclos de acarreo y reportes operacionales
              </p>
            </div>
            <div className="chart-legend-box">
              <span className="legend-indicator hoy" aria-hidden="true"></span> Hoy (Miércoles)
              <span className="legend-indicator normal" aria-hidden="true"></span> Días Anteriores
            </div>
          </div>

          <div className="bar-chart-visual">
            <div className="chart-bars-container">
              {datosBarras.map((item, idx) => {
                const heightPercent = (item.registros / maxRegistros) * 100;
                const isHovered = hoveredBar === idx;

                return (
                  <div
                    key={item.dia}
                    className="bar-column-item"
                    onMouseEnter={() => setHoveredBar(idx)}
                    onMouseLeave={() => setHoveredBar(null)}
                    // Accesibilidad para gráficos
                    role="img"
                    aria-label={`${item.dia}: ${item.registros} registros, ${item.volumen}`}
                  >
                    {isHovered && (
                      <div className="bar-tooltip" aria-hidden="true">
                        <strong>{item.registros} registros</strong>
                        <span>{item.volumen}</span>
                      </div>
                    )}

                    <div className="bar-track-wrapper" aria-hidden="true">
                      <div
                        className={`bar-pillar ${item.esHoy ? "highlight-today" : ""}`}
                        style={{ height: `${heightPercent}%` }}
                      >
                        <span className="bar-count-label">{item.registros}</span>
                      </div>
                    </div>

                    <span className={`bar-day-label ${item.esHoy ? "today-label" : ""}`} aria-hidden="true">
                      {item.dia}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="chart-footer-metrics">
            <div className="footer-metric-pill">
              <span>Promedio Semanal:</span>
              <strong>128.8 reg/día</strong>
            </div>
            <div className="footer-metric-pill">
              <span>Total Acumulado Semana:</span>
              <strong>902 registros</strong>
            </div>
          </div>
        </div>

        {/* GRÁFICO PASTEL / DONUT */}
        <div className="dash-chart-card">
          <div className="chart-header">
            <div>
              <h3 className="chart-title">Distribución de Material (Gráfico Pastel)</h3>
              <p className="chart-subtitle">
                Proporción de material acarreado y fases de trabajo
              </p>
            </div>
          </div>

          <div className="donut-chart-wrapper">
            <div className="donut-svg-box">
              <svg viewBox="0 0 42 42" className="donut-svg" role="img" aria-label="Gráfico de distribución de material">
                <circle
                  cx="21"
                  cy="21"
                  r="15.91549430918954"
                  fill="transparent"
                  stroke="#F1F5F9"
                  strokeWidth="6"
                />

                <circle
                  cx="21"
                  cy="21"
                  r="15.91549430918954"
                  fill="transparent"
                  stroke="#2563EB"
                  strokeWidth="6"
                  strokeDasharray="42 58"
                  strokeDashoffset="25"
                  className={`donut-segment ${hoveredSlice === 0 ? "hovered" : ""}`}
                  onMouseEnter={() => setHoveredSlice(0)}
                  onMouseLeave={() => setHoveredSlice(null)}
                />

                <circle
                  cx="21"
                  cy="21"
                  r="15.91549430918954"
                  fill="transparent"
                  stroke="#F97316"
                  strokeWidth="6"
                  strokeDasharray="31 69"
                  strokeDashoffset="-17"
                  className={`donut-segment ${hoveredSlice === 1 ? "hovered" : ""}`}
                  onMouseEnter={() => setHoveredSlice(1)}
                  onMouseLeave={() => setHoveredSlice(null)}
                />

                <circle
                  cx="21"
                  cy="21"
                  r="15.91549430918954"
                  fill="transparent"
                  stroke="#F59E0B"
                  strokeWidth="6"
                  strokeDasharray="18 82"
                  strokeDashoffset="-48"
                  className={`donut-segment ${hoveredSlice === 2 ? "hovered" : ""}`}
                  onMouseEnter={() => setHoveredSlice(2)}
                  onMouseLeave={() => setHoveredSlice(null)}
                />

                <circle
                  cx="21"
                  cy="21"
                  r="15.91549430918954"
                  fill="transparent"
                  stroke="#10B981"
                  strokeWidth="6"
                  strokeDasharray="9 91"
                  strokeDashoffset="-66"
                  className={`donut-segment ${hoveredSlice === 3 ? "hovered" : ""}`}
                  onMouseEnter={() => setHoveredSlice(3)}
                  onMouseLeave={() => setHoveredSlice(null)}
                />
              </svg>

              <div className="donut-center-info">
                <strong>{volumen.toLocaleString()} m³</strong>
                <span>Total Hoy</span>
              </div>
            </div>

            <div className="donut-legend-list">
              {datosPastel.map((item, idx) => (
                <div
                  key={item.label}
                  className={`donut-legend-item ${hoveredSlice === idx ? "active" : ""}`}
                  onMouseEnter={() => setHoveredSlice(idx)}
                  onMouseLeave={() => setHoveredSlice(null)}
                >
                  <div className="legend-name-group">
                    <span
                      className="legend-color-dot"
                      style={{ backgroundColor: item.color }}
                    ></span>
                    <span className="legend-text">{item.label}</span>
                  </div>
                  <div className="legend-values">
                    <strong>{item.porcentaje}%</strong>
                    <small>{item.volumen}</small>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ACCESO RÁPIDO Y TELEMETRÍA DE FRENTES */}
      <div className="dashboard-split-row" style={{ marginTop: "24px" }}>
        <div className="dash-panel">
          <div className="panel-title-bar">
            <h3>Frentes de Carguío & Acopios Activos</h3>
            <span className="badge-live">GPS Conectado</span>
          </div>

          <div className="frentes-list">
            <div className="frente-item">
              <div className="frente-info">
                <strong>ACOPIO FILTRO 2</strong>
                <span>Cargadora: EEX-043 · 2 Volquetes en cola</span>
              </div>
              <span className="status-pill ok">Activo</span>
            </div>

            <div className="frente-item">
              <div className="frente-info">
                <strong>ACOPIO RAMPA 10</strong>
                <span>Cargadora: EEX-042 · 1 Volquete en cola</span>
              </div>
              <span className="status-pill ok">Activo</span>
            </div>

            <div className="frente-item">
              <div className="frente-info">
                <strong>PLATAFORMA SUR</strong>
                <span>Tractor D8 nivelando · Descarga de Inadecuado</span>
              </div>
              <span className="status-pill warning">Precaución</span>
            </div>
          </div>
        </div>

        <div className="dash-panel">
          <div className="panel-title-bar">
            <h3>Accesos Rápidos de Gestión</h3>
          </div>

          <div className="quick-access-buttons-grid">
            {/* BOTÓN MODIFICADO: AHORA ES CATÁLOGOS */}
            <button
              type="button"
              className="quick-card-btn blue"
              onClick={() => onNavigate("catalogos")}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
              <div>
                <strong>Gestión de Catálogos</strong>
                <span>Configurar Orígenes y Fases</span>
              </div>
            </button>

            <button
              type="button"
              className="quick-card-btn green"
              onClick={() => onNavigate("operadores")}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                <circle cx="8.5" cy="7" r="4" />
                <line x1="20" y1="8" x2="20" y2="14" />
                <line x1="23" y1="11" x2="17" y2="11" />
              </svg>
              <div>
                <strong>Nuevo Operador</strong>
                <span>Asistente de registro en 4 etapas</span>
              </div>
            </button>

            <button
              type="button"
              className="quick-card-btn orange"
              onClick={() => onNavigate("reportes")}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M3 9h18" />
                <path d="M9 21V9" />
              </svg>
              <div>
                <strong>Exportar Reportes a Excel</strong>
                <span>Descarga consolidada del día</span>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}