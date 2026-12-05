import { useState, useEffect, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "../../styles/Mapas.css";

// Fix para los íconos de Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const iconoAcopio = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

const iconoPlataforma = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-orange.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

const crearIconoOperador = (color) =>
  new L.DivIcon({
    className: "custom-marker",
    html: `<div class="marker-pin-operator" style="background: ${color}; box-shadow: 0 4px 12px ${color}88;">🚛</div>`,
    iconSize: [42, 42],
    iconAnchor: [21, 21],
    popupAnchor: [0, -21],
  });

export default function MapasView() {
  const [selectedPoint, setSelectedPoint] = useState(null);
  const [selectedOperador, setSelectedOperador] = useState(null);
  const [modalOperadorAbierto, setModalOperadorAbierto] = useState(false);
  const [tabModal, setTabModal] = useState("ficha");
  const [toast, setToast] = useState("");
  
  const dialogRef = useRef(null);

  const center = [-10.6833, -76.2667];

  const puntosMapa = [
    { id: "acopio-filtro2",   nombre: "ACOPIO FILTRO 2",   tipo: "acopio",     lat: -10.6833, lng: -76.2667, cargadora: "EEX-043", volquetesEnCola: 2 },
    { id: "acopio-rampa10",   nombre: "ACOPIO RAMPA 10",   tipo: "acopio",     lat: -10.6845, lng: -76.2680, cargadora: "EEX-042", volquetesEnCola: 1 },
    { id: "acopio-relleno",   nombre: "ACOPIO RELLENO",    tipo: "acopio",     lat: -10.6820, lng: -76.2655, cargadora: "EEX-044", volquetesEnCola: 0 },
    { id: "plataforma-sur",   nombre: "PLATAFORMA SUR",    tipo: "plataforma", lat: -10.6900, lng: -76.2720, operacion: "Descarga de Inadecuado" },
    { id: "plataforma-norte", nombre: "PLATAFORMA NORTE",  tipo: "plataforma", lat: -10.6760, lng: -76.2610, operacion: "Descarga de Relleno" },
    { id: "dme-botadero",     nombre: "DME BOTADERO",      tipo: "plataforma", lat: -10.6950, lng: -76.2780, operacion: "Depósito de Material Excedente" },
  ];

  const rutas = [
    { id: "ruta-1", color: "#3B82F6", coords: [[-10.6833,-76.2667],[-10.6870,-76.2700],[-10.6900,-76.2720]] },
    { id: "ruta-2", color: "#F59E0B", coords: [[-10.6845,-76.2680],[-10.6900,-76.2730],[-10.6950,-76.2780]] },
    { id: "ruta-3", color: "#3B82F6", coords: [[-10.6820,-76.2655],[-10.6790,-76.2630],[-10.6760,-76.2610]] },
  ];

  const operadoresActivos = [
    {
      id: "op-1", nombre: "Alejandro Arroyo", equipo: "ECV-141", rol: "Operador de Volquete",
      ubicacion: "ACOPIO FILTRO 2", actividad: "CARGANDO", actividadColor: "#059669",
      fase: "02.01.09", tipoMaterial: "FUNDACIÓN", origen: "ACOPIO FILTRO 2", destino: "PLATAFORMA NORTE",
      horometro: "542", lat: -10.6835, lng: -76.2669, actualizado: "Hace 8 seg",
    },
    {
      id: "op-2", nombre: "Bruno Arroyo", equipo: "EEX-043", rol: "Operador de Excavadora",
      ubicacion: "ACOPIO RAMPA 10", actividad: "EN_COLA", actividadColor: "#F59E0B",
      fase: "02.23.23", tipoMaterial: "RELLENO MURO", origen: "ACOPIO RAMPA 10", destino: "PLATAFORMA SUR",
      horometro: "1420", lat: -10.6848, lng: -76.2682, actualizado: "Hace 12 seg",
    },
    {
      id: "op-3", nombre: "Jhon Leturne", equipo: "ECV-147", rol: "Operador de Volquete",
      ubicacion: "ACOPIO RELLENO", actividad: "VIAJANDO", actividadColor: "#2563EB",
      fase: "02.02.01", tipoMaterial: "RELLENO", origen: "ACOPIO RELLENO", destino: "DME BOTADERO",
      horometro: "512", lat: -10.6870, lng: -76.2700, actualizado: "Hace 3 seg",
    },
    {
      id: "op-4", nombre: "Hector Casanova", equipo: "ECV-144", rol: "Operador de Volquete",
      ubicacion: "PLATAFORMA SUR", actividad: "DESCARGANDO", actividadColor: "#EA580C",
      fase: "02.23.23", tipoMaterial: "RELLENO MURO", origen: "ACOPIO RAMPA 10", destino: "PLATAFORMA SUR",
      horometro: "720", lat: -10.6895, lng: -76.2715, actualizado: "Hace 20 seg",
    },
  ];

  const historialViajes = {
    "op-1": [
      { id: 1, hora: "08:35", origen: "ACOPIO FILTRO 2", destino: "PLATAFORMA NORTE", fase: "02.01.09", material: "FUNDACIÓN", duracion: "12 min", estado: "Completado" },
      { id: 2, hora: "08:20", origen: "ACOPIO FILTRO 2", destino: "PLATAFORMA NORTE", fase: "02.01.09", material: "FUNDACIÓN", duracion: "14 min", estado: "Completado" },
      { id: 3, hora: "08:05", origen: "ACOPIO FILTRO 2", destino: "PLATAFORMA SUR", fase: "02.23.23", material: "RELLENO MURO", duracion: "16 min", estado: "Completado" },
      { id: 4, hora: "07:48", origen: "ACOPIO FILTRO 2", destino: "PLATAFORMA NORTE", fase: "02.01.09", material: "FUNDACIÓN", duracion: "11 min", estado: "Completado" },
      { id: 5, hora: "07:30", origen: "ACOPIO RAMPA 10", destino: "DME BOTADERO", fase: "02.02.01", material: "RELLENO", duracion: "18 min", estado: "Completado" },
    ],
    "op-2": [
      { id: 1, hora: "08:40", origen: "ACOPIO RAMPA 10", destino: "PLATAFORMA SUR", fase: "02.23.23", material: "RELLENO MURO", duracion: "15 min", estado: "Completado" },
      { id: 2, hora: "08:22", origen: "ACOPIO RAMPA 10", destino: "PLATAFORMA SUR", fase: "02.23.23", material: "RELLENO MURO", duracion: "13 min", estado: "Completado" },
      { id: 3, hora: "08:05", origen: "ACOPIO FILTRO 2", destino: "PLATAFORMA NORTE", fase: "02.01.09", material: "FUNDACIÓN", duracion: "17 min", estado: "Completado" },
    ],
    "op-3": [
      { id: 1, hora: "08:50", origen: "ACOPIO RELLENO", destino: "DME BOTADERO", fase: "02.02.01", material: "RELLENO", duracion: "20 min", estado: "En curso" },
      { id: 2, hora: "08:30", origen: "ACOPIO RELLENO", destino: "DME BOTADERO", fase: "02.02.01", material: "RELLENO", duracion: "19 min", estado: "Completado" },
      { id: 4, hora: "08:10", origen: "ACOPIO FILTRO 2", destino: "PLATAFORMA NORTE", fase: "02.01.09", material: "FUNDACIÓN", duracion: "14 min", estado: "Completado" },
    ],
    "op-4": [
      { id: 1, hora: "08:45", origen: "ACOPIO RAMPA 10", destino: "PLATAFORMA SUR", fase: "02.23.23", material: "RELLENO MURO", duracion: "16 min", estado: "En curso" },
      { id: 2, hora: "08:25", origen: "ACOPIO FILTRO 2", destino: "PLATAFORMA SUR", fase: "02.01.09", material: "FUNDACIÓN", duracion: "15 min", estado: "Completado" },
    ],
  };

  const rutasOperadores = {
    "op-1": [[-10.6835, -76.2669], [-10.6870, -76.2700], [-10.6760, -76.2610]],
    "op-2": [[-10.6848, -76.2682], [-10.6900, -76.2730], [-10.6900, -76.2720]],
    "op-3": [[-10.6870, -76.2700], [-10.6910, -76.2745], [-10.6950, -76.2780]],
    "op-4": [[-10.6895, -76.2715], [-10.6870, -76.2700], [-10.6900, -76.2720]],
  };

  // ✅ EFECTO PARA EL DIALOG NATIVO
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (modalOperadorAbierto) {
      dialog.showModal();
    } else {
      dialog.close();
    }
  }, [modalOperadorAbierto]);

  return (
    <div className="mapas-view-container">
      <div className="view-header">
        <div>
          <h2 className="view-title">Monitoreo Satelital y GPS de Rutas</h2>
          <p className="view-subtitle">
            Localización en tiempo real de operadores, acopios y plataformas
          </p>
        </div>
        <div className="mapas-legend">
          <span className="legend-item"><span className="legend-dot blue"></span> Acopios / Carguío</span>
          <span className="legend-item"><span className="legend-dot orange"></span> Plataformas / Descarga</span>
          <span className="legend-item"><span className="legend-dot green"></span> Operadores Activos</span>
        </div>
      </div>

      <div className="mapa-interactive-wrapper">
        <div className="mapa-surface" style={{ padding: 0 }}>
          <MapContainer center={center} zoom={14} style={{ width: "100%", height: "100%" }}>
            <TileLayer
              attribution="&copy; Esri, Maxar, Earthstar Geographics"
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            />

            {puntosMapa.map((p) => (
              <Marker
                key={p.id}
                position={[p.lat, p.lng]}
                icon={p.tipo === "acopio" ? iconoAcopio : iconoPlataforma}
                eventHandlers={{ click: () => { setSelectedPoint(p); setSelectedOperador(null); } }}
              >
                <Popup>
                  <strong>{p.nombre}</strong><br />
                  {p.tipo === "acopio" ? "Frente de Carguío" : "Punto de Descarga"}
                </Popup>
              </Marker>
            ))}

            {operadoresActivos.map((op) => (
              <Marker
                key={op.id}
                position={[op.lat, op.lng]}
                icon={crearIconoOperador(op.actividadColor)}
                eventHandlers={{ click: () => { setSelectedOperador(op); setSelectedPoint(null); } }}
              >
                <Popup>
                  <div style={{ minWidth: "200px" }}>
                    <strong style={{ fontSize: "14px" }}>{op.equipo}</strong><br />
                    <span style={{ color: "#666", fontSize: "12px" }}>{op.nombre}</span><br />
                    <span style={{ display: "inline-block", marginTop: "6px", padding: "3px 10px", background: op.actividadColor, color: "#FFFFFF", borderRadius: "20px", fontSize: "10px", fontWeight: "700" }}>
                      {op.actividad.replace("_", " ")}
                    </span><br />
                    <span style={{ fontSize: "11px", color: "#666", marginTop: "4px", display: "block" }}>
                      📍 {op.ubicacion}<br />⛏ Fase {op.fase} · {op.tipoMaterial}
                    </span>
                  </div>
                </Popup>
              </Marker>
            ))}

            {rutas.map((r) => (
              <Polyline key={r.id} positions={r.coords} pathOptions={{ color: r.color, weight: 3, opacity: 0.8, dashArray: "10, 10" }} />
            ))}
          </MapContainer>

          <div className="mapa-actividades-leyenda">
            <span className="leyenda-title">ESTADO OPERADORES</span>
            <div className="leyenda-item"><span className="leyenda-dot" style={{ background: "#059669" }}></span> Cargando</div>
            <div className="leyenda-item"><span className="leyenda-dot" style={{ background: "#F59E0B" }}></span> En Cola</div>
            <div className="leyenda-item"><span className="leyenda-dot" style={{ background: "#2563EB" }}></span> Viajando</div>
            <div className="leyenda-item"><span className="leyenda-dot" style={{ background: "#EA580C" }}></span> Descargando</div>
          </div>
        </div>

        {/* Panel lateral */}
        <div className="mapa-detail-sidebar">
          {selectedOperador ? (
            <div className="operador-card">
              <div className="operador-card-header" style={{ borderTopColor: selectedOperador.actividadColor }}>
                <span className="operador-equipo-badge">{selectedOperador.equipo}</span>
                <span className="operador-actividad-badge" style={{ background: selectedOperador.actividadColor }}>
                  {selectedOperador.actividad.replace("_", " ")}
                </span>
              </div>

              <h3 className="operador-nombre">{selectedOperador.nombre}</h3>
              <p className="operador-rol">{selectedOperador.rol}</p>

              <div className="operador-meta-list">
                <div className="operador-meta-row"><span>📍 Ubicación:</span><strong>{selectedOperador.ubicacion}</strong></div>
                <div className="operador-meta-row"><span>🚦 Actividad:</span><strong style={{ color: selectedOperador.actividadColor }}>{selectedOperador.actividad.replace("_", " ")}</strong></div>
                <div className="operador-meta-row"><span>⛏ Fase:</span><strong>{selectedOperador.fase}</strong></div>
                <div className="operador-meta-row"><span>📦 Material:</span><strong>{selectedOperador.tipoMaterial}</strong></div>
                <div className="operador-meta-row highlight"><span>🏁 Origen:</span><strong>{selectedOperador.origen}</strong></div>
                <div className="operador-meta-row highlight"><span>🎯 Destino:</span><strong>{selectedOperador.destino}</strong></div>
                <div className="operador-meta-row"><span>⏱ Horómetro:</span><strong>{selectedOperador.horometro} h</strong></div>
                <div className="operador-meta-row small"><span>🔄 Actualizado:</span><em>{selectedOperador.actualizado}</em></div>
              </div>

              <button
                className="btn-select-point"
                onClick={() => {
                  setModalOperadorAbierto(true);
                  setTabModal("ficha");
                }}
              >
                🔍 Monitorear en Detalle
              </button>
            </div>
          ) : selectedPoint ? (
            <div className="point-card">
              <span className={`point-type-tag ${selectedPoint.tipo}`}>
                {selectedPoint.tipo === "acopio" ? "Frente de Carguío" : "Punto de Descarga"}
              </span>
              <h3 className="point-title">{selectedPoint.nombre}</h3>
              <p className="point-coord">Lat: {selectedPoint.lat}, Lng: {selectedPoint.lng}</p>

              <div className="point-meta-list">
                {selectedPoint.cargadora && <div className="meta-row"><span>Cargadora Asignada:</span><strong>{selectedPoint.cargadora}</strong></div>}
                {selectedPoint.volquetesEnCola !== undefined && <div className="meta-row"><span>Volquetes en Cola:</span><strong>{selectedPoint.volquetesEnCola} unidades</strong></div>}
                {selectedPoint.operacion && <div className="meta-row"><span>Actividad:</span><strong>{selectedPoint.operacion}</strong></div>}
                <div className="meta-row"><span>Estado de Ruta:</span><strong className="text-green">Despejada</strong></div>
              </div>

              <div className="punto-operadores-activos">
                <h4>Operadores aquí:</h4>
                {operadoresActivos.filter((op) => op.ubicacion === selectedPoint.nombre).map((op) => (
                  <button
                    key={op.id}
                    type="button"
                    className="operador-mini-row"
                    onClick={() => { setSelectedOperador(op); setSelectedPoint(null); }}
                    style={{ width: "100%", textAlign: "left", background: "transparent", border: "none", cursor: "pointer", fontFamily: "inherit" }}
                  >
                    <span className="mini-color-dot" style={{ background: op.actividadColor }}></span>
                    <span className="mini-equipo">{op.equipo}</span>
                    <span className="mini-nombre">{op.nombre}</span>
                    <span className="mini-actividad">{op.actividad.replace("_", " ")}</span>
                  </button>
                ))}
                {operadoresActivos.filter((op) => op.ubicacion === selectedPoint.nombre).length === 0 && (
                  <p className="no-operadores">Sin operadores en este punto</p>
                )}
              </div>
            </div>
          ) : (
            <div className="empty-point-placeholder">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
                <path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <p>Haz clic en cualquier operador, acopio o plataforma del mapa para ver el detalle en tiempo real.</p>
            </div>
          )}
        </div>
      </div>

      {/* ✅ MODAL DE MONITOREO CON onCancel (SIN onClick) */}
      {selectedOperador && (
        <dialog
          ref={dialogRef}
          className="modal-backdrop-dialog"
          onClose={() => setModalOperadorAbierto(false)}
          onCancel={() => setModalOperadorAbierto(false)}
          aria-labelledby="modal-title-operador"
        >
          <div className="modal-monitoreo">
            <div className="modal-monitoreo-header">
              <div>
                <span className="modal-operador-badge">{selectedOperador.equipo}</span>
                <h3 id="modal-title-operador">{selectedOperador.nombre}</h3>
                <p>{selectedOperador.rol}</p>
              </div>
              <button className="btn-modal-close" onClick={() => setModalOperadorAbierto(false)} aria-label="Cerrar ventana de monitoreo">✕</button>
            </div>

            <div className="modal-monitoreo-tabs" role="tablist" aria-label="Secciones de monitoreo">
              <button role="tab" aria-selected={tabModal === "ficha"} className={`mon-tab ${tabModal === "ficha" ? "active" : ""}`} onClick={() => setTabModal("ficha")}>📋 Ficha</button>
              <button role="tab" aria-selected={tabModal === "historial"} className={`mon-tab ${tabModal === "historial" ? "active" : ""}`} onClick={() => setTabModal("historial")}>📅 Historial ({historialViajes[selectedOperador.id]?.length || 0})</button>
              <button role="tab" aria-selected={tabModal === "ruta"} className={`mon-tab ${tabModal === "ruta" ? "active" : ""}`} onClick={() => setTabModal("ruta")}>🗺️ Ruta</button>
            </div>

            <div className="modal-monitoreo-body">
              {tabModal === "ficha" && (
                <div className="mon-ficha">
                  <div className="mon-ficha-grid">
                    <div className="mon-ficha-item"><span>Equipo</span><strong>{selectedOperador.equipo}</strong></div>
                    <div className="mon-ficha-item"><span>Actividad</span><strong style={{ color: selectedOperador.actividadColor }}>{selectedOperador.actividad.replace("_", " ")}</strong></div>
                    <div className="mon-ficha-item"><span>Ubicación</span><strong>{selectedOperador.ubicacion}</strong></div>
                    <div className="mon-ficha-item"><span>Fase</span><strong>{selectedOperador.fase}</strong></div>
                    <div className="mon-ficha-item"><span>Material</span><strong>{selectedOperador.tipoMaterial}</strong></div>
                    <div className="mon-ficha-item"><span>Horómetro</span><strong>{selectedOperador.horometro} h</strong></div>
                    <div className="mon-ficha-item mon-ficha-full"><span>🏁 Origen</span><strong>{selectedOperador.origen}</strong></div>
                    <div className="mon-ficha-item mon-ficha-full"><span>🎯 Destino</span><strong>{selectedOperador.destino}</strong></div>
                  </div>
                  <button className="btn-notificar-operador" onClick={() => { setToast(`📨 Notificación enviada a ${selectedOperador.nombre}`); setTimeout(() => setToast(""), 3500); }}>
                    📨 Enviar Notificación al Operador
                  </button>
                </div>
              )}

              {tabModal === "historial" && (
                <div className="mon-historial">
                  <h4>Últimos Viajes Registrados</h4>
                  <div className="mon-historial-list">
                    {(historialViajes[selectedOperador.id] || []).map((viaje) => (
                      <div key={viaje.id} className="mon-viaje-row">
                        <div className="mon-viaje-hora"><strong>{viaje.hora}</strong></div>
                        <div className="mon-viaje-info">
                          <span className="mon-viaje-ruta">{viaje.origen} → {viaje.destino}</span>
                          <span className="mon-viaje-detalle">Fase {viaje.fase} · {viaje.material} · {viaje.duracion}</span>
                        </div>
                        <div className="mon-viaje-estado">
                          <span className={`mon-estado-pill ${viaje.estado === "Completado" ? "ok" : "curso"}`}>{viaje.estado}</span>
                        </div>
                      </div>
                    ))}
                    {(!historialViajes[selectedOperador.id] || historialViajes[selectedOperador.id].length === 0) && (
                      <p className="mon-empty">Sin viajes registrados hoy</p>
                    )}
                  </div>
                </div>
              )}

              {tabModal === "ruta" && (
                <div className="mon-ruta">
                  <h4>Ruta Actual del Operador</h4>
                  <div className="mon-ruta-map">
                    <MapContainer center={[selectedOperador.lat, selectedOperador.lng]} zoom={15} style={{ width: "100%", height: "100%" }} scrollWheelZoom={false}>
                      <TileLayer attribution="&copy; Esri" url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}" />
                      <Marker position={[selectedOperador.lat, selectedOperador.lng]} icon={crearIconoOperador(selectedOperador.actividadColor)} />
                      {rutasOperadores[selectedOperador.id] && (
                        <Polyline positions={rutasOperadores[selectedOperador.id]} pathOptions={{ color: "#F97316", weight: 5, opacity: 0.9, dashArray: "12, 8" }} />
                      )}
                      <Marker position={[rutasOperadores[selectedOperador.id]?.[0]?.[0] || selectedOperador.lat, rutasOperadores[selectedOperador.id]?.[0]?.[1] || selectedOperador.lng]} icon={iconoAcopio} />
                      <Marker position={[rutasOperadores[selectedOperador.id]?.[2]?.[0] || selectedOperador.lat, rutasOperadores[selectedOperador.id]?.[2]?.[1] || selectedOperador.lng]} icon={iconoPlataforma} />
                    </MapContainer>
                  </div>
                  <div className="mon-ruta-leyenda">
                    <span>🔵 Origen: {selectedOperador.origen}</span>
                    <span>🟠 Destino: {selectedOperador.destino}</span>
                    <span>🚛 Posición actual</span>
                  </div>
                </div>
              )}
            </div>

            <div className="modal-monitoreo-footer">
              <button className="btn-modal-cancel" onClick={() => setModalOperadorAbierto(false)}>Cerrar</button>
            </div>
          </div>
        </dialog>
      )}

      {toast && <div className="toast-success-banner" role="status" aria-live="polite">{toast}</div>}
    </div>
  );
}