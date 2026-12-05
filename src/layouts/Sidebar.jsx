import { useState } from "react";
import SidebarItem from "../components/SidebarItem"; // Ajusta la ruta si es necesario
import { getRolInfo } from "../utils/sidebarHelpers"; // Ajusta la ruta si es necesario

export default function Sidebar({
  activeTab,
  setActiveTab,
  operador,
  onLogout,
  isCollapsed,
  setIsCollapsed,
  mobileOpen,
  setMobileOpen,
}) {
  const [openEquipos, setOpenEquipos] = useState(false);

  // ✅ Lógica extraída al helper
  const { rolActual, modulosPermitidos, rolCapitalizado, estiloBadge } = getRolInfo(operador?.rol);
  const puedeVer = (modulo) => modulosPermitidos.includes(modulo);

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
    if (setMobileOpen) setMobileOpen(false);
    if (tabId === "equipos") setOpenEquipos((prev) => !prev);
  };

  const handleKeyPress = (e, callback) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      callback();
    }
  };

  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          className="sidebar-overlay"
          onClick={() => setMobileOpen(false)}
          onKeyDown={(e) => handleKeyPress(e, () => setMobileOpen(false))}
          aria-label="Cerrar menú lateral"
        />
      )}

      <aside className={`velion-sidebar ${isCollapsed ? "collapsed" : ""} ${mobileOpen ? "mobile-open" : ""}`}>
        {/* HEADER */}
        <div className="sidebar-header">
          <div className="sidebar-brand">
            <div className="sidebar-logo-box">
              <svg className="sidebar-logo-svg" viewBox="0 0 40 40" fill="none">
                <path d="M20 4L34 18L27 25L20 18L13 25L6 18L20 4Z" fill="#FFFFFF" />
                <rect x="16" y="22" width="8" height="8" transform="rotate(45 20 26)" fill="#FFFFFF" />
              </svg>
            </div>
            {!isCollapsed && (
              <div className="sidebar-brand-text">
                <span className="brand-title">DISPATCH</span>
                <span className="brand-subtitle">VELION TECH</span>
              </div>
            )}
          </div>

          <button
            className="sidebar-toggle-btn"
            onClick={() => setIsCollapsed(!isCollapsed)}
            onKeyDown={(e) => handleKeyPress(e, () => setIsCollapsed(!isCollapsed))}
            title={isCollapsed ? "Expandir menú" : "Colapsar menú"}
            aria-label="Alternar menú lateral"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              {isCollapsed ? <path d="M9 18l6-6-6-6" /> : <path d="M15 18l-6-6 6-6" />}
            </svg>
          </button>
        </div>

        {/* BADGE DE ROL */}
        {!isCollapsed && (
          <div style={{ padding: "0 16px 14px 16px", display: "flex", justifyContent: "center" }}>
            <span style={{ display: "inline-block", padding: "6px 16px", borderRadius: "20px", fontSize: "10px", fontWeight: 800, letterSpacing: "1.5px", textTransform: "uppercase", textAlign: "center", width: "100%", ...estiloBadge }}>
              {rolCapitalizado}
            </span>
          </div>
        )}

        {/* LISTA DE NAVEGACIÓN (Ahora usando SidebarItem) */}
        <nav className="sidebar-nav">
          {puedeVer("home") && (
            <SidebarItem label="Home" isActive={activeTab === "home"} isCollapsed={isCollapsed} onClick={() => handleTabClick("home")} 
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 10.5L12 3l9 7.5" /><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5" /></svg>} 
            />
          )}
          {puedeVer("dashboard") && (
            <SidebarItem label="Dashboard" isActive={activeTab === "dashboard"} isCollapsed={isCollapsed} onClick={() => handleTabClick("dashboard")} 
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18" /><path d="M18 9l-5 5-4-4-5 5" /><path d="M14 9h4v4" /></svg>} 
            />
          )}
          {puedeVer("mantenimiento") && (
            <SidebarItem label="Mantenimiento" isActive={activeTab === "mantenimiento"} isCollapsed={isCollapsed} onClick={() => handleTabClick("mantenimiento")} 
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>} 
            />
          )}
          {puedeVer("catalogos") && (
            <SidebarItem label="Catálogos" isActive={activeTab === "catalogos"} isCollapsed={isCollapsed} onClick={() => handleTabClick("catalogos")} 
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></svg>} 
            />
          )}
          {puedeVer("mapas") && (
            <SidebarItem label="Mapas" isActive={activeTab === "mapas"} isCollapsed={isCollapsed} onClick={() => handleTabClick("mapas")} 
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z" /><circle cx="12" cy="10" r="3" /></svg>} 
            />
          )}
          {puedeVer("operadores") && (
            <SidebarItem label="Operadores" isActive={activeTab === "operadores"} isCollapsed={isCollapsed} onClick={() => handleTabClick("operadores")} 
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>} 
            />
          )}
          {puedeVer("equipos") && (
            <SidebarItem label="Equipos" isActive={activeTab === "equipos"} isCollapsed={isCollapsed} onClick={() => handleTabClick("equipos")} hasDropdown={true} isDropdownOpen={openEquipos}
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 17h18" /><circle cx="7" cy="17" r="2.5" /><circle cx="17" cy="17" r="2.5" /><path d="M5 14.5L7 8h10l2 6.5" /><path d="M2 11h3" /><path d="M17 8V5h3" /></svg>} 
            />
          )}
          {puedeVer("reportes") && (
            <SidebarItem label="Reportes" isActive={activeTab === "reportes"} isCollapsed={isCollapsed} onClick={() => handleTabClick("reportes")} 
              icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /><path d="M9 21V9" /></svg>} 
            />
          )}
        </nav>

        {/* PIE DE PERFIL / USUARIO */}
        <div className="sidebar-profile-section">
          <div className="sidebar-user-card" title="Perfil de usuario">
            <div className="sidebar-user-avatar-wrapper">
              <img src="/user-avatar.png" alt="Avatar" className="sidebar-user-img" onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} />
              <div className="sidebar-avatar-fallback" style={{ display: "none" }}>
                {operador?.nombre ? operador.nombre.charAt(0).toUpperCase() : "J"}
              </div>
            </div>

            {!isCollapsed && (
              <div className="sidebar-user-meta">
                <strong className="sidebar-user-name">{operador?.nombre || "Juan Guzman..."}</strong>
                <span className={`sidebar-user-role-badge role-${rolActual}`}>{rolCapitalizado}</span>
              </div>
            )}

            <button
              className="sidebar-logout-btn"
              onClick={onLogout}
              onKeyDown={(e) => handleKeyPress(e, onLogout)}
              title="Cerrar sesión"
              aria-label="Cerrar sesión"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}