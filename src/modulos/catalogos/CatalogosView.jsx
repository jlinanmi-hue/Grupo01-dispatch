import { useState, useMemo } from "react";
import {
  getCatalogo,
  saveCatalogoItem,
  deleteCatalogoItem,
  resetCatalogoDefaults,
} from "../../services/catalogosService";
import "../../styles/Catalogos.css";

export default function CatalogosView({ initialCategory = "origenes" }) {
  // Categoría activa: "origenes" | "destinos" | "fases" | "materiales"
  const [categoria, setCategoria] = useState(initialCategory);

  // Filtro de estado: "activos" | "inactivos" | "todos"
  const [filtroEstado, setFiltroEstado] = useState("activos");
  const [busqueda, setBusqueda] = useState("");
  const [paginaActual, setPaginaActual] = useState(1);
  const REGISTROS_POR_PAGINA = 8;

  // Estado del formulario
  const [editandoId, setEditandoId] = useState(null);
  const [formData, setFormData] = useState({
    codigo: "",
    nombre: "",
    tipo: "",
    descripcion: "",
    estado: "activo",
  });
  const [alerta, setAlerta] = useState(null);

  // Versión de recarga para forzar actualización
  const [refreshTick, setRefreshTick] = useState(0);

  // Obtener datos del catálogo actual
  const items = useMemo(() => {
    return getCatalogo(categoria);
  }, [categoria, refreshTick]);

  // Contadores para badges (Optimizado: un solo useMemo en lugar de 4)
  const counts = useMemo(() => {
    return {
      origenes: getCatalogo("origenes").length,
      destinos: getCatalogo("destinos").length,
      fases: getCatalogo("fases").length,
      materiales: getCatalogo("materiales").length,
    };
  }, [refreshTick]);

  // Cambiar categoría y limpiar formulario
  const handleCambiarCategoria = (nuevaCat) => {
    setCategoria(nuevaCat);
    setEditandoId(null);
    setFormData({ codigo: "", nombre: "", tipo: "", descripcion: "", estado: "activo" });
    setBusqueda("");
    setPaginaActual(1);
  };

  // Filtrado de lista
  const itemsFiltrados = useMemo(() => {
    return items.filter((item) => {
      if (filtroEstado === "activos" && item.estado !== "activo") return false;
      if (filtroEstado === "inactivos" && item.estado !== "inactivo") return false;

      if (busqueda.trim()) {
        const q = busqueda.toLowerCase();
        const matchCodigo = item.codigo?.toLowerCase().includes(q);
        const matchNombre = item.nombre?.toLowerCase().includes(q);
        const matchTipo = item.tipo?.toLowerCase().includes(q);
        const matchDesc = item.descripcion?.toLowerCase().includes(q);
        return matchCodigo || matchNombre || matchTipo || matchDesc;
      }
      return true;
    });
  }, [items, filtroEstado, busqueda]);

  // Conteo de activos e inactivos
  const totalActivos = useMemo(() => items.filter((i) => i.estado === "activo").length, [items]);
  const totalInactivos = useMemo(() => items.filter((i) => i.estado === "inactivo").length, [items]);

  // Paginación
  const totalPaginas = Math.ceil(itemsFiltrados.length / REGISTROS_POR_PAGINA) || 1;
  const itemsPaginados = useMemo(() => {
    const inicio = (paginaActual - 1) * REGISTROS_POR_PAGINA;
    return itemsFiltrados.slice(inicio, inicio + REGISTROS_POR_PAGINA);
  }, [itemsFiltrados, paginaActual]);

  // Manejo de envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nombre.trim()) {
      alert("Por favor ingresa el nombre o código requerido.");
      return;
    }

    const itemToSave = {
      ...formData,
      id: editandoId || undefined,
    };

    saveCatalogoItem(categoria, itemToSave);
    setRefreshTick((t) => t + 1);

    mostrarAlerta(
      editandoId
        ? `¡Registro actualizado correctamente!`
        : `¡Nuevo registro guardado con éxito!`
    );

    cancelarEdicion();
  };

  const handleEditar = (item) => {
    setEditandoId(item.id);
    setFormData({
      codigo: item.codigo || "",
      nombre: item.nombre || "",
      tipo: item.tipo || "",
      descripcion: item.descripcion || "",
      estado: item.estado || "activo",
    });
    window.scrollTo({ top: 120, behavior: "smooth" });
  };

  const handleEliminar = (id, nombre) => {
    if (window.confirm(`¿Estás seguro de eliminar "${nombre}" de este catálogo?`)) {
      deleteCatalogoItem(categoria, id);
      setRefreshTick((t) => t + 1);
      mostrarAlerta(`Registro "${nombre}" eliminado.`);
    }
  };

  const cancelarEdicion = () => {
    setEditandoId(null);
    setFormData({ codigo: "", nombre: "", tipo: "", descripcion: "", estado: "activo" });
  };

  const handleActualizarLista = () => {
    setRefreshTick((t) => t + 1);
    mostrarAlerta("Lista de registros sincronizada.");
  };

  const handleRestaurarValoresDefecto = () => {
    if (window.confirm("¿Deseas restaurar los valores iniciales por defecto de este catálogo?")) {
      resetCatalogoDefaults(categoria);
      setRefreshTick((t) => t + 1);
      mostrarAlerta("Valores por defecto restaurados.");
    }
  };

  const mostrarAlerta = (mensaje) => {
    setAlerta(mensaje);
    setTimeout(() => setAlerta(null), 3000);
  };

  // Metadatos de la categoría
  const infoCategoria = {
    origenes: {
      titulo: "Orígenes de Acopio",
      breadcrumb: "Orígenes (Acopio)",
      subtitulo: "Configuración de puntos de carga, acopio y zonas operativas para el ciclo de acarreo.",
      labelItem: "Origen",
      placeholderNombre: "Ej. DME, ACOPIO FILTRO 2, ACOPIO RAMPA 10...",
    },
    destinos: {
      titulo: "Destinos de Descarga",
      breadcrumb: "Destinos (Plataformas/Botaderos)",
      subtitulo: "Puntos de vaciado, plataformas, botaderos y depósitos de material.",
      labelItem: "Destino",
      placeholderNombre: "Ej. PLATAFORMA NORTE, DME BOTADERO, PLATAFORMA 5...",
    },
    fases: {
      titulo: "Fases del Proyecto",
      breadcrumb: "Fases Operativas",
      subtitulo: "Códigos de fase de mina y explotación (02.01.09, 02.02.01, 23/02/03...).",
      labelItem: "Fase",
      placeholderNombre: "Ej. 02.01.09, 02.02.01, 23/02/03...",
    },
    materiales: {
      titulo: "Materiales de Acarreo",
      breadcrumb: "Materiales de Carga",
      subtitulo: "Tipos de material a transportar (INADECUADO, RELLENO, RELLENO MURO, etc.).",
      labelItem: "Material",
      placeholderNombre: "Ej. INADECUADO, RELLENO, RELLENO MURO...",
    },
  }[categoria] || {
    titulo: "Orígenes de Acopio",
    breadcrumb: "Orígenes (Acopio)",
    subtitulo: "Configuración de puntos de carga, acopio y zonas operativas para el ciclo de acarreo.",
    labelItem: "Origen",
    placeholderNombre: "Ej. DME, ACOPIO FILTRO 2, ACOPIO RAMPA 10...",
  };

  return (
    <div className="catalogos-module-container">
      <header className="catalogos-top-header">
        <span className="catalogos-breadcrumb">
          Gestión de Catálogos: {infoCategoria.breadcrumb}
        </span>

        <div className="catalogos-title-bar">
          <div className="catalogos-main-title">
            <div className="catalogos-title-icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="18" cy="5" r="3" />
                <circle cx="6" cy="12" r="3" />
                <circle cx="18" cy="19" r="3" />
                <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
                <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
              </svg>
            </div>
            <div className="catalogos-title-texts">
              <h1>{infoCategoria.titulo}</h1>
              <p>{infoCategoria.subtitulo}</p>
            </div>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <button
              type="button"
              className="catalogos-refresh-btn"
              onClick={handleActualizarLista}
              title="Refrescar lista"
              aria-label="Refrescar lista de catálogos"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="23 4 23 10 17 10" />
                <polyline points="1 20 1 14 7 14" />
                <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
              </svg>
              Actualizar Lista
            </button>

            <button
              type="button"
              className="catalogos-refresh-btn"
              onClick={handleRestaurarValoresDefecto}
              title="Restaurar valores de fábrica"
              aria-label="Restaurar valores por defecto del catálogo"
              style={{ color: "#64748B" }}
            >
              Restaurar
            </button>
          </div>
        </div>
      </header>

      {alerta && (
        <div
          style={{
            background: "#ECFDF5",
            color: "#065F46",
            padding: "10px 18px",
            borderRadius: "10px",
            border: "1px solid #A7F3D0",
            fontSize: "13.5px",
            fontWeight: "700",
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <span>✓</span>
          {alerta}
        </div>
      )}

      {/* PESTAÑAS DE CATEGORÍAS */}
      <nav className="catalogos-categories-nav">
        <button
          type="button"
          className={`category-tab-btn ${categoria === "origenes" ? "active" : ""}`}
          onClick={() => handleCambiarCategoria("origenes")}
        >
          <span>📍 1. Orígenes (Acopio)</span>
          <span className="category-count-badge">{counts.origenes}</span>
        </button>

        <button
          type="button"
          className={`category-tab-btn ${categoria === "destinos" ? "active" : ""}`}
          onClick={() => handleCambiarCategoria("destinos")}
        >
          <span>🎯 2. Destinos (Descarga)</span>
          <span className="category-count-badge">{counts.destinos}</span>
        </button>

        <button
          type="button"
          className={`category-tab-btn ${categoria === "fases" ? "active" : ""}`}
          onClick={() => handleCambiarCategoria("fases")}
        >
          <span>⚡ 3. Fases</span>
          <span className="category-count-badge">{counts.fases}</span>
        </button>

        <button
          type="button"
          className={`category-tab-btn ${categoria === "materiales" ? "active" : ""}`}
          onClick={() => handleCambiarCategoria("materiales")}
        >
          <span>🧱 4. Materiales</span>
          <span className="category-count-badge">{counts.materiales}</span>
        </button>
      </nav>

      <div className="catalogos-grid-layout">
        <section className="catalogo-form-card">
          <div className="catalogo-form-header">
            <div className="form-icon-circle">
              {editandoId ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                  <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="12" y1="8" x2="12" y2="16" />
                  <line x1="8" y1="12" x2="16" y2="12" />
                </svg>
              )}
            </div>
            <h3>
              {editandoId
                ? `Editar ${infoCategoria.labelItem}`
                : `Nuevo ${infoCategoria.labelItem}`}
            </h3>
          </div>

          <form className="catalogo-form-body" onSubmit={handleSubmit}>
            <div className="catalogo-form-group">
              <label htmlFor="catalogo-codigo">
                Código del {infoCategoria.labelItem}
                {categoria === "fases" && <span className="required">*</span>}
              </label>
              <input
                id="catalogo-codigo"
                type="text"
                className="catalogo-input"
                placeholder={
                  categoria === "fases"
                    ? "Ej. 02.01.09 o 23/02/03"
                    : `Auto-generado (ej. ${categoria === 'destinos' ? 'DES' : 'ORI'}-00007)`
                }
                value={formData.codigo}
                onChange={(e) => setFormData({ ...formData, codigo: e.target.value })}
                required={categoria === "fases"}
              />
            </div>

            <div className="catalogo-form-group">
              <label htmlFor="catalogo-nombre">
                Nombre del {infoCategoria.labelItem} <span className="required">*</span>
              </label>
              <input
                id="catalogo-nombre"
                type="text"
                className="catalogo-input"
                placeholder={infoCategoria.placeholderNombre}
                value={formData.nombre}
                onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                required
              />
            </div>

            {/* CAMPOS DINÁMICOS SEGÚN CATEGORÍA */}
            {categoria === "origenes" && (
              <div className="catalogo-form-group">
                <label htmlFor="catalogo-tipo-origen">Tipo / Ubicación de Acopio</label>
                <input
                  id="catalogo-tipo-origen"
                  type="text"
                  className="catalogo-input"
                  placeholder="Ej. Acopio Principal, Rampa, Filtro..."
                  value={formData.tipo}
                  onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                />
              </div>
            )}

            {categoria === "destinos" && (
              <div className="catalogo-form-group">
                <label htmlFor="catalogo-tipo-destino">Tipo de Destino</label>
                <select
                  id="catalogo-tipo-destino"
                  className="catalogo-select"
                  value={formData.tipo}
                  onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                >
                  <option value="">Seleccionar tipo...</option>
                  <option value="Plataforma">Plataforma</option>
                  <option value="Botadero">Botadero</option>
                  <option value="DME">DME (Depósito Material Excedente)</option>
                  <option value="Chancadora">Chancadora</option>
                </select>
              </div>
            )}

            {categoria === "fases" && (
              <div className="catalogo-form-group">
                <label htmlFor="catalogo-descripcion-fase">Descripción / Observación Operativa</label>
                <input
                  id="catalogo-descripcion-fase"
                  type="text"
                  className="catalogo-input"
                  placeholder="Ej. Corte inicial, confinamiento de talud..."
                  value={formData.descripcion}
                  onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                />
              </div>
            )}

            {categoria === "materiales" && (
              <div className="catalogo-form-group">
                <label htmlFor="catalogo-tipo-material">Tipo / Clasificación de Material</label>
                <input
                  id="catalogo-tipo-material"
                  type="text"
                  className="catalogo-input"
                  placeholder="Ej. Relleno Estructural, Desmonte, Base..."
                  value={formData.tipo}
                  onChange={(e) => setFormData({ ...formData, tipo: e.target.value })}
                />
              </div>
            )}

            <div className="catalogo-form-group">
              <label htmlFor="catalogo-estado">Estado</label>
              <select
                id="catalogo-estado"
                className="catalogo-select"
                value={formData.estado}
                onChange={(e) => setFormData({ ...formData, estado: e.target.value })}
              >
                <option value="activo">Activo (Habilitado para operaciones)</option>
                <option value="inactivo">Inactivo (Deshabilitado)</option>
              </select>
            </div>

            <button type="submit" className="catalogo-submit-btn">
              {editandoId
                ? `Actualizar ${infoCategoria.labelItem}`
                : `Guardar ${infoCategoria.labelItem}`}
            </button>

            {editandoId && (
              <button
                type="button"
                className="catalogo-cancel-btn"
                onClick={cancelarEdicion}
              >
                Cancelar Edición
              </button>
            )}
          </form>
        </section>

        <section className="catalogo-list-card">
          <div className="catalogos-list-header">
            <div className="catalogo-list-title">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <span>{infoCategoria.titulo} Registrados</span>
            </div>

            <div className="catalogo-search-box">
              <span className="catalogo-search-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </span>
              <input
                type="text"
                className="catalogo-search-input"
                placeholder={`Buscar ${infoCategoria.labelItem.toLowerCase()}...`}
                value={busqueda}
                onChange={(e) => {
                  setBusqueda(e.target.value);
                  setPaginaActual(1);
                }}
                aria-label={`Buscar ${infoCategoria.labelItem}`}
              />
            </div>
          </div>

          <div className="catalogo-status-pills">
            <button
              type="button"
              className={`status-pill-btn ${filtroEstado === "activos" ? "active" : ""}`}
              onClick={() => {
                setFiltroEstado("activos");
                setPaginaActual(1);
              }}
            >
              Activos
              <span className="pill-count">{totalActivos}</span>
            </button>

            <button
              type="button"
              className={`status-pill-btn ${filtroEstado === "inactivos" ? "active" : ""}`}
              onClick={() => {
                setFiltroEstado("inactivos");
                setPaginaActual(1);
              }}
            >
              Inactivos
              <span className="pill-count">{totalInactivos}</span>
            </button>

            <button
              type="button"
              className={`status-pill-btn ${filtroEstado === "todos" ? "active" : ""}`}
              onClick={() => {
                setFiltroEstado("todos");
                setPaginaActual(1);
              }}
            >
              Todos
              <span className="pill-count">{items.length}</span>
            </button>
          </div>

          <div className="catalogo-table-wrapper">
            <table className="catalogo-table">
              <thead>
                <tr>
                  <th>CÓDIGO</th>
                  <th>
                    {categoria === "fases"
                      ? "FASE / DESCRIPCIÓN"
                      : categoria === "materiales"
                      ? "MATERIAL"
                      : categoria === "destinos"
                      ? "DESTINO"
                      : "ORIGEN (ACOPIO)"}
                  </th>
                  <th>DETALLE / TIPO</th>
                  <th>ESTADO</th>
                  <th style={{ textAlign: "right" }}>ACCIONES</th>
                </tr>
              </thead>
              <tbody>
                {itemsPaginados.length > 0 ? (
                  itemsPaginados.map((item) => (
                    <tr key={item.id}>
                      <td className={`td-codigo ${categoria === "fases" ? "fase-code" : ""}`}>
                        {item.codigo}
                      </td>

                      <td>
                        <div className="td-nombre">{item.nombre}</div>
                        {item.descripcion && (
                          <div className="td-descripcion">{item.descripcion}</div>
                        )}
                      </td>

                      <td style={{ color: "#475569" }}>
                        {item.tipo || item.descripcion || "—"}
                      </td>

                      <td>
                        <span className={`badge-estado ${item.estado}`}>
                          {item.estado === "activo" ? "ACTIVO" : "INACTIVO"}
                        </span>
                      </td>

                      <td style={{ textAlign: "right" }}>
                        <div
                          className="catalogo-actions-group"
                          style={{ justifyContent: "flex-end" }}
                        >
                          <button
                            type="button"
                            className="action-btn-edit"
                            onClick={() => handleEditar(item)}
                            title="Editar registro"
                            aria-label={`Editar ${item.nombre}`}
                          >
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                            </svg>
                            Editar
                          </button>

                          <button
                            type="button"
                            className="action-btn-delete"
                            onClick={() => handleEliminar(item.id, item.nombre)}
                            title="Eliminar registro"
                            aria-label={`Eliminar ${item.nombre}`}
                          >
                            <svg
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                            >
                              <polyline points="3 6 5 6 21 6" />
                              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" style={{ textAlign: "center", padding: "36px", color: "#94A3B8" }}>
                      No se encontraron registros en este catálogo con los filtros actuales.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <footer className="catalogo-list-footer">
            <span className="catalogo-showing-count">
              Mostrando {itemsFiltrados.length > 0 ? (paginaActual - 1) * REGISTROS_POR_PAGINA + 1 : 0} a{" "}
              {Math.min(paginaActual * REGISTROS_POR_PAGINA, itemsFiltrados.length)} de{" "}
              {itemsFiltrados.length} registros
            </span>

            {totalPaginas > 1 && (
              <div className="catalogo-pagination">
                <button
                  type="button"
                  className="pagination-btn"
                  onClick={() => setPaginaActual((p) => Math.max(1, p - 1))}
                  disabled={paginaActual === 1}
                >
                  &lt; Anterior
                </button>

                <span className="pagination-page-active">{paginaActual}</span>

                <button
                  type="button"
                  className="pagination-btn"
                  onClick={() => setPaginaActual((p) => Math.min(totalPaginas, p + 1))}
                  disabled={paginaActual === totalPaginas}
                >
                  Siguiente &gt;
                </button>
              </div>
            )}
          </footer>
        </section>
      </div>
    </div>
  );
}