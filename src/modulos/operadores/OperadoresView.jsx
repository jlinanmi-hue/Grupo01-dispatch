import { useState, useMemo, useEffect, useRef } from "react";
import RegistrarOperadorView from "./RegistrarOperadorView";

export default function OperadoresView() {
  const [modoRegistro, setModoRegistro] = useState(false);
  const [busqueda, setBusqueda] = useState("");
  const [filtroTurno, setFiltroTurno] = useState("todos");
  const [filtroEquipo, setFiltroEquipo] = useState("todos");
  const [operadorSeleccionado, setOperadorSeleccionado] = useState(null);
  const [mensajeExito, setMensajeExito] = useState("");

  const dialogRef = useRef(null); // ✅ REF PARA EL MODAL

  // Paginación
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(6);

  // ✅ EFECTO PARA ABRIR/CERRAR EL DIALOG NATIVO
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (operadorSeleccionado) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [operadorSeleccionado]);

  // Base de datos Mock ampliada de Operadores Mineros (21 en total)
  const [operadores, setOperadores] = useState([
    {
      codigo: "OP-345039",
      nin: "72849102",
      nombre: "Carlos Eduardo Quispe Mamani",
      turno: "Turno A - Día (7x7)",
      equipo: "Camión Minero CAT 797F",
      tipoEquipo: "Acarreo Pesado",
      estado: "Pendiente de Documentos",
      telefono: "987 654 321",
      licencia: "A-IIIb (MTC)",
      guardia: "Guardia 2 - Puma",
      fechaIngreso: "15/01/2026",
    },
    {
      codigo: "OP-345012",
      nin: "70528452",
      nombre: "Néstor Alejandro Arroyo Velásquez",
      turno: "Turno Día",
      equipo: "EEX-043 (Excavadora Cat 349)",
      tipoEquipo: "Carguío Frente A",
      estado: "Operando",
      telefono: "951 842 103",
      licencia: "Especial MPT",
      guardia: "Guardia 1 - Cóndor",
      fechaIngreso: "04/03/2024",
    },
    {
      codigo: "OP-345015",
      nin: "72149581",
      nombre: "Alejandro Arroyo",
      turno: "Turno Día",
      equipo: "ECV-141 (Volquete 20m³)",
      tipoEquipo: "Acarreo",
      estado: "Operando",
      telefono: "964 125 890",
      licencia: "A-IIIb (MTC)",
      guardia: "Guardia 1 - Cóndor",
      fechaIngreso: "12/08/2023",
    },
    {
      codigo: "OP-345018",
      nin: "71842093",
      nombre: "Bruno Arroyo",
      turno: "Turno Día",
      equipo: "ECV-142 (Volquete 17m³)",
      tipoEquipo: "Acarreo",
      estado: "Operando",
      telefono: "981 742 301",
      licencia: "A-IIIb (MTC)",
      guardia: "Guardia 2 - Puma",
      fechaIngreso: "19/11/2023",
    },
    {
      codigo: "OP-345022",
      nin: "73920184",
      nombre: "Jhon Leturne",
      turno: "Turno Noche",
      equipo: "ECV-143 (Volquete 17m³)",
      tipoEquipo: "Acarreo",
      estado: "Relevo",
      telefono: "945 812 369",
      licencia: "A-IIIb (MTC)",
      guardia: "Guardia 3 - Huáscar",
      fechaIngreso: "05/02/2024",
    },
    {
      codigo: "OP-345026",
      nin: "74019284",
      nombre: "Hector Casanova",
      turno: "Turno Noche",
      equipo: "ECV-144 (Volquete 20m³)",
      tipoEquipo: "Acarreo",
      estado: "En Espera",
      telefono: "912 654 789",
      licencia: "A-IIIb (MTC)",
      guardia: "Guardia 3 - Huáscar",
      fechaIngreso: "22/04/2024",
    },
    {
      codigo: "OP-345030",
      nin: "71294851",
      nombre: "Marco Antonio Paredes Saldaña",
      turno: "Turno Día",
      equipo: "ECV-145 (Volquete 20m³)",
      tipoEquipo: "Acarreo",
      estado: "Operando",
      telefono: "931 754 112",
      licencia: "A-IIIb (MTC)",
      guardia: "Guardia 1 - Cóndor",
      fechaIngreso: "10/05/2024",
    },
    {
      codigo: "OP-345033",
      nin: "75819230",
      nombre: "Guillermo Farfán Rivas",
      turno: "Turno Noche",
      equipo: "EEX-041 (Excavadora Cat 336)",
      tipoEquipo: "Carguío",
      estado: "Operando",
      telefono: "972 319 804",
      licencia: "Especial MPT",
      guardia: "Guardia 2 - Puma",
      fechaIngreso: "18/06/2024",
    },
    {
      codigo: "OP-345037",
      nin: "70921844",
      nombre: "Ricardo Palma Benítez",
      turno: "Turno A - Día (7x7)",
      equipo: "EEX-042 (Excavadora Komatsu)",
      tipoEquipo: "Carguío Frente B",
      estado: "En Espera",
      telefono: "983 451 229",
      licencia: "Especial MPT",
      guardia: "Guardia 1 - Cóndor",
      fechaIngreso: "02/09/2024",
    },
    {
      codigo: "OP-345041",
      nin: "73110295",
      nombre: "David Alva Valdivia",
      turno: "Turno Noche",
      equipo: "ECV-146 (Volquete 20m³)",
      tipoEquipo: "Acarreo",
      estado: "Operando",
      telefono: "956 718 203",
      licencia: "A-IIIb (MTC)",
      guardia: "Guardia 3 - Huáscar",
      fechaIngreso: "14/10/2024",
    },
    {
      codigo: "OP-345045",
      nin: "74820194",
      nombre: "Víctor Raúl Mendoza Huamán",
      turno: "Turno Día",
      equipo: "ECV-147 (Volquete 17m³)",
      tipoEquipo: "Acarreo",
      estado: "Pendiente de Documentos",
      telefono: "941 290 853",
      licencia: "A-IIIa",
      guardia: "Guardia 2 - Puma",
      fechaIngreso: "03/12/2024",
    },
    {
      codigo: "OP-345048",
      nin: "76192840",
      nombre: "Julio César Morales Cruz",
      turno: "Turno A - Día (7x7)",
      equipo: "Camión Minero CAT 797F",
      tipoEquipo: "Acarreo Pesado",
      estado: "Operando",
      telefono: "928 340 192",
      licencia: "A-IIIb (MTC)",
      guardia: "Guardia 1 - Cóndor",
      fechaIngreso: "11/01/2025",
    },
    {
      codigo: "OP-345050",
      nin: "70129485",
      nombre: "Juan Carlos Pérez Quispe",
      turno: "Turno Día",
      equipo: "ECV-148 (Volquete 18m³)",
      tipoEquipo: "Acarreo",
      estado: "Operando",
      telefono: "988 123 456",
      licencia: "A-IIIb (MTC)",
      guardia: "Guardia 2 - Puma",
      fechaIngreso: "20/01/2025",
    },
    {
      codigo: "OP-345052",
      nin: "71458392",
      nombre: "Pedro Miguel López Mendoza",
      turno: "Turno Noche",
      equipo: "EEX-044 (Excavadora Cat 336)",
      tipoEquipo: "Carguío",
      estado: "Operando",
      telefono: "911 234 567",
      licencia: "Especial MPT",
      guardia: "Guardia 1 - Cóndor",
      fechaIngreso: "15/02/2025",
    },
    {
      codigo: "OP-345055",
      nin: "72938475",
      nombre: "Luis Alberto García Rojas",
      turno: "Turno A - Día (7x7)",
      equipo: "ECV-149 (Volquete 20m³)",
      tipoEquipo: "Acarreo",
      estado: "En Espera",
      telefono: "922 345 678",
      licencia: "A-IIIb (MTC)",
      guardia: "Guardia 3 - Huáscar",
      fechaIngreso: "10/03/2025",
    },
    {
      codigo: "OP-345058",
      nin: "73647281",
      nombre: "Fabián Alexander Ramírez Ticona",
      turno: "Turno Noche",
      equipo: "EEX-045 (Excavadora Komatsu)",
      tipoEquipo: "Carguío",
      estado: "Operando",
      telefono: "933 456 789",
      licencia: "Especial MPT",
      guardia: "Guardia 2 - Puma",
      fechaIngreso: "05/04/2025",
    },
    {
      codigo: "OP-345060",
      nin: "74358291",
      nombre: "Diana Carolina Salas Mendoza",
      turno: "Turno Día",
      equipo: "Camión Minero CAT 797F",
      tipoEquipo: "Acarreo Pesado",
      estado: "Operando",
      telefono: "944 567 890",
      licencia: "A-IIIb (MTC)",
      guardia: "Guardia 1 - Cóndor",
      fechaIngreso: "12/05/2025",
    },
    {
      codigo: "OP-345062",
      nin: "75291847",
      nombre: "Henry Alberto Cruz Barrientos",
      turno: "Turno Día",
      equipo: "ECV-150 (Volquete 18m³)",
      tipoEquipo: "Acarreo",
      estado: "Operando",
      telefono: "955 678 901",
      licencia: "A-IIIb (MTC)",
      guardia: "Guardia 3 - Huáscar",
      fechaIngreso: "18/06/2025",
    },
    {
      codigo: "OP-345065",
      nin: "76483920",
      nombre: "Miguel Ángel Torres Valdivia",
      turno: "Turno Noche",
      equipo: "EEX-046 (Excavadora Cat 349)",
      tipoEquipo: "Carguío",
      estado: "Relevo",
      telefono: "966 789 012",
      licencia: "Especial MPT",
      guardia: "Guardia 2 - Puma",
      fechaIngreso: "22/07/2025",
    },
    {
      codigo: "OP-345068",
      nin: "77394820",
      nombre: "José Antonio Flores Huamán",
      turno: "Turno A - Día (7x7)",
      equipo: "ECV-151 (Volquete 20m³)",
      tipoEquipo: "Acarreo",
      estado: "Pendiente de Documentos",
      telefono: "977 890 123",
      licencia: "A-IIIa",
      guardia: "Guardia 1 - Cóndor",
      fechaIngreso: "30/08/2025",
    },
    {
      codigo: "OP-345070",
      nin: "78502938",
      nombre: "Roberto Carlos Mendoza Paredes",
      turno: "Turno Noche",
      equipo: "EEX-047 (Excavadora Komatsu)",
      tipoEquipo: "Carguío",
      estado: "Operando",
      telefono: "988 901 234",
      licencia: "Especial MPT",
      guardia: "Guardia 3 - Huáscar",
      fechaIngreso: "05/09/2025",
    },
  ]);

  // Manejo de nuevo operador creado desde el Wizard
  const handleGuardarNuevo = (nuevo) => {
    setOperadores((prev) => [nuevo, ...prev]);
    setModoRegistro(false);
    setCurrentPage(1);
    setMensajeExito(`¡Operador ${nuevo.nombre} registrado con éxito en el sistema!`);
    setTimeout(() => setMensajeExito(""), 5000);
  };

  // Exportar padrón a formato CSV
  const exportarPadron = () => {
    const encabezados = [
      "CODIGO", "DNI_NIN", "NOMBRE_COMPLETO", "TURNO", "EQUIPO_ASIGNADO",
      "TIPO_OPERACION", "ESTADO", "TELEFONO", "LICENCIA", "GUARDIA",
    ];
    const filas = operadores.map((op) => [
      op.codigo, op.nin, `"${op.nombre}"`, `"${op.turno}"`, `"${op.equipo}"`,
      op.tipoEquipo, op.estado, op.telefono, op.licencia, op.guardia || "N/A",
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [encabezados.join(","), ...filas.map((e) => e.join(","))].join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = `Padron_Operadores_Dispatch_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
  };

  // Filtrado multi-criterio CORREGIDO
  const operadoresFiltrados = useMemo(() => {
    return operadores.filter((op) => {
      // 1. Búsqueda
      const q = busqueda.toLowerCase().trim();
      const matchBusqueda =
        !q ||
        op.nombre.toLowerCase().includes(q) ||
        op.nin.includes(q) ||
        op.codigo.toLowerCase().includes(q) ||
        op.turno.toLowerCase().includes(q) ||
        op.equipo.toLowerCase().includes(q) ||
        op.tipoEquipo.toLowerCase().includes(q);

      // 2. Filtro Turno (sin problemas de tildes)
      let matchTurno = true;
      if (filtroTurno === "dia") {
        matchTurno = op.turno.toLowerCase().includes("dia") || op.turno.toLowerCase().includes("día");
      } else if (filtroTurno === "noche") {
        matchTurno = op.turno.toLowerCase().includes("noche");
      } else if (filtroTurno === "7x7") {
        matchTurno = op.turno.includes("7x7");
      }

      // 3. Filtro Equipo
      let matchEquipo = true;
      if (filtroEquipo === "volquetes") {
        matchEquipo = op.equipo.toLowerCase().includes("volquete");
      } else if (filtroEquipo === "excavadoras") {
        matchEquipo = op.equipo.toLowerCase().includes("excavadora");
      } else if (filtroEquipo === "camion") {
        matchEquipo = op.equipo.toLowerCase().includes("camion") || op.equipo.toLowerCase().includes("camión");
      }

      return matchBusqueda && matchTurno && matchEquipo;
    });
  }, [operadores, busqueda, filtroTurno, filtroEquipo]);

  // Cálculos de Paginación
  const totalItems = operadoresFiltrados.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const pageSeguro = Math.min(currentPage, totalPages);

  const startIndex = (pageSeguro - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, totalItems);
  const operadoresPaginados = operadoresFiltrados.slice(startIndex, endIndex);

  // Manejar cambio de búsqueda o filtros
  const handleBusquedaChange = (e) => {
    setBusqueda(e.target.value);
    setCurrentPage(1);
  };

  const handleTurnoChange = (e) => {
    setFiltroTurno(e.target.value);
    setCurrentPage(1);
  };

  const handleEquipoChange = (e) => {
    setFiltroEquipo(e.target.value);
    setCurrentPage(1);
  };

  // Si estamos en modo de registro, mostramos el Wizard
  if (modoRegistro) {
    return (
      <RegistrarOperadorView
        onCancel={() => setModoRegistro(false)}
        onSaveSuccess={handleGuardarNuevo}
      />
    );
  }

  return (
    <div className="operadores-view-container">
      {/* MENSAJE DE ÉXITO */}
      {mensajeExito && (
        <div className="toast-success-banner" role="status" aria-live="polite">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
          <span>{mensajeExito}</span>
        </div>
      )}

      {/* CABECERA */}
      <div className="view-header">
        <div>
          <h2 className="view-title">Gestión de Personal y Operadores</h2>
          <p className="view-subtitle">
            Padrón oficial de conductores, operadores de carguío y certificaciones de mina
          </p>
        </div>

        <div className="operadores-header-actions">
          <button
            type="button"
            className="btn-action-primary"
            onClick={() => setModoRegistro(true)}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            Registrar operador
          </button>

          <button
            type="button"
            className="btn-action-secondary"
            onClick={exportarPadron}
            title="Descargar padrón en formato Excel/CSV"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Exportar Padrón
          </button>
        </div>
      </div>

      {/* BARRA DE BÚSQUEDA Y FILTROS */}
      <div className="operadores-controls-bar">
        <div className="search-multi-input">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            placeholder="Buscar por DNI, nombre, turno o equipo asignado..."
            value={busqueda}
            onChange={handleBusquedaChange}
            aria-label="Buscar operadores"
          />
          {busqueda && (
            <button
              type="button"
              className="clear-search-btn"
              onClick={() => {
                setBusqueda("");
                setCurrentPage(1);
              }}
              aria-label="Limpiar búsqueda"
            >
              ✕
            </button>
          )}
        </div>

        <div className="controls-separator"></div>

        <div className="filter-dropdown-wrap">
          <label htmlFor="filtro-turno" className="filter-dropdown-label">Turno:</label>
          <select id="filtro-turno" value={filtroTurno} onChange={handleTurnoChange} className="filter-select">
            <option value="todos">Todos los Turnos</option>
            <option value="dia">Turno Día</option>
            <option value="noche">Turno Noche</option>
            <option value="7x7">Turno 7x7 (A / B)</option>
          </select>
        </div>

        <div className="filter-dropdown-wrap">
          <label htmlFor="filtro-equipo" className="filter-dropdown-label">Equipo / Categoría:</label>
          <select id="filtro-equipo" value={filtroEquipo} onChange={handleEquipoChange} className="filter-select">
            <option value="todos">Todos los Equipos</option>
            <option value="volquetes">Volquetes (Acarreo)</option>
            <option value="excavadoras">Excavadoras (Carguío)</option>
            <option value="camion">Camión Minero CAT 797F</option>
          </select>
        </div>
      </div>

      {/* GRILLA DE TARJETAS (NUEVO DISEÑO) */}
      <div className="operadores-cards-grid">
        {operadoresPaginados.map((op) => {
          let badgeClass = "en-jornada";
          if (op.estado === "Pendiente de Documentos" || op.estado === "En Espera") badgeClass = "en-espera";
          if (op.estado === "Relevo") badgeClass = "descanso";

          const numFoto = parseInt(op.codigo.replace(/\D/g, ''), 10) % 99;

          return (
            <div className="operador-card-new" key={op.nin}>
              <div className={`op-badge-status ${badgeClass}`}>
                {op.estado}
              </div>

              <div className="op-card-body">
                <div className="op-photo-section">
                  <div className="op-avatar-circle">
                    <img 
                      src={`https://randomuser.me/api/portraits/men/${numFoto}.jpg`} 
                      alt={`Fotografía de ${op.nombre}`} 
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                  
                  <div className="op-alerts-box">
                    <span className="op-alerts-label">Alerta</span>
                    
                    {op.estado === "Pendiente de Documentos" ? (
                      <span className="op-alert-text warning">🟡 Licencia vence en 12 días.</span>
                    ) : (
                      <span className="op-alert-text ok">🟢 Sin alertas.</span>
                    )}
                    
                    <div className="op-data-row">
                      <span>Código</span>
                      <strong>{op.codigo}</strong>
                    </div>
                    <div className="op-data-row">
                      <span>Turno</span>
                      <strong>{op.turno}</strong>
                    </div>
                  </div>
                </div>

                <h3 className="op-name-title">{op.nombre}</h3>
              </div>

              <button 
                className="btn-ver-mas" 
                onClick={() => setOperadorSeleccionado(op)}
                aria-label={`Ver ficha de ${op.nombre}`}
              >
                Ver más
              </button>
            </div>
          );
        })}

        {operadoresFiltrados.length === 0 && (
          <div className="equipos-empty-state" style={{ gridColumn: "1 / -1", background: "#fff", padding: "40px", borderRadius: "16px" }}>
            <h3>No se encontraron operadores</h3>
            <p>Prueba ajustando el término de búsqueda o los filtros.</p>
          </div>
        )}
      </div>

      {/* PAGINACIÓN */}
      {operadoresFiltrados.length > 0 && (
        <div className="table-pagination-bar" style={{ borderRadius: "14px", border: "1px solid #E2E8F0", marginTop: "20px" }}>
          <div className="pagination-info">
            Mostrando <strong>{startIndex + 1}</strong> a <strong>{endIndex}</strong> de <strong>{totalItems}</strong> operadores
          </div>
          
          <div className="pagination-page-size">
            <label htmlFor="items-per-page">Filas por pág:</label>
            <select
              id="items-per-page"
              value={itemsPerPage}
              onChange={(e) => {
                setItemsPerPage(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="select-page-size"
            >
              <option value={5}>5</option>
              <option value={6}>6</option>
              <option value={8}>8</option>
              <option value={12}>12</option>
            </select>
          </div>

          <div className="pagination-nav">
            <button
              type="button"
              className="page-nav-btn"
              disabled={pageSeguro <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              aria-label="Página anterior"
            >
              Anterior
            </button>

            <div className="page-numbers-list">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                <button
                  key={num}
                  type="button"
                  className={`page-num-pill ${num === pageSeguro ? "active" : ""}`}
                  onClick={() => setCurrentPage(num)}
                  aria-label={`Ir a la página ${num}`}
                  aria-current={num === pageSeguro ? "page" : undefined}
                >
                  {num}
                </button>
              ))}
            </div>

            <button
              type="button"
              className="page-nav-btn"
              disabled={pageSeguro >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              aria-label="Página siguiente"
            >
              Siguiente
            </button>
          </div>
        </div>
      )}

      {/* ✅ MODAL DETALLE DE OPERADOR COMO <dialog> NATIVO */}
      {operadorSeleccionado && (
        <dialog
          ref={dialogRef}
          className="modal-backdrop-dialog"
          onClose={() => setOperadorSeleccionado(null)}
          onCancel={() => setOperadorSeleccionado(null)} // ✅ CIERRA CON ESC O CLIC FUERA
          aria-labelledby="modal-title-operador-ficha"
        >
          <div className="modal-card-detail" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header-row">
              <h3 id="modal-title-operador-ficha">Ficha Técnica del Operador</h3>
              <button
                type="button"
                className="btn-modal-close"
                onClick={() => setOperadorSeleccionado(null)}
                aria-label="Cerrar ficha del operador"
              >
                ✕
              </button>
            </div>

            <div className="modal-detail-content">
              <div className="modal-avatar-area">
                <div className="large-avatar-circle">
                  <img 
                    src={`https://randomuser.me/api/portraits/men/${parseInt(operadorSeleccionado.codigo.replace(/\D/g, ''), 10) % 99}.jpg`} 
                    alt={`Fotografía de ${operadorSeleccionado.nombre}`} 
                    style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                  />
                </div>
                <h4>{operadorSeleccionado.nombre}</h4>
                <span>{operadorSeleccionado.tipoEquipo} · {operadorSeleccionado.codigo}</span>
              </div>

              <div className="modal-data-grid">
                <div><span className="lbl">DNI / NIN:</span><strong>{operadorSeleccionado.nin}</strong></div>
                <div><span className="lbl">Turno:</span><strong>{operadorSeleccionado.turno}</strong></div>
                <div><span className="lbl">Equipo Asignado:</span><strong>{operadorSeleccionado.equipo}</strong></div>
                <div><span className="lbl">Licencia de Conducir:</span><strong>{operadorSeleccionado.licencia}</strong></div>
                <div><span className="lbl">Teléfono de Contacto:</span><strong>{operadorSeleccionado.telefono}</strong></div>
                <div><span className="lbl">Guardia Asignada:</span><strong>{operadorSeleccionado.guardia}</strong></div>
                <div><span className="lbl">Fecha Ingreso:</span><strong>{operadorSeleccionado.fechaIngreso || "15/01/2026"}</strong></div>
                <div><span className="lbl">Estado en el Sistema:</span><strong className="text-blue">{operadorSeleccionado.estado}</strong></div>
              </div>
            </div>

            <div className="modal-footer-row">
              <button
                type="button"
                className="btn-wizard-next"
                onClick={() => setOperadorSeleccionado(null)}
              >
                Cerrar Ficha
              </button>
            </div>
          </div>
        </dialog>
      )}
    </div>
  );
}