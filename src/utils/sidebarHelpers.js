export const PERMISOS_POR_ROL = {
  administrador: ["home", "dashboard", "mantenimiento", "catalogos", "mapas", "operadores", "equipos", "reportes"],
  soporte:       ["home", "dashboard", "mantenimiento", "catalogos", "mapas", "equipos", "reportes"],
  supervisor:    ["home", "dashboard", "mantenimiento", "mapas", "equipos", "reportes"],
};

export const getRolInfo = (rolString) => {
  const rolActual = (rolString || "administrador").toLowerCase();
  const modulosPermitidos = PERMISOS_POR_ROL[rolActual] || PERMISOS_POR_ROL.administrador;
  
  const rolCapitalizado = rolString
    ? rolString.charAt(0).toUpperCase() + rolString.slice(1)
    : "Administrador";

  const estiloBadge = {
    administrador: { background: "rgba(59, 130, 246, 0.18)", color: "#93C5FD", border: "1px solid rgba(147, 197, 253, 0.45)" },
    soporte: { background: "rgba(168, 85, 247, 0.18)", color: "#D8B4FE", border: "1px solid rgba(216, 180, 254, 0.45)" },
    supervisor: { background: "rgba(245, 158, 11, 0.18)", color: "#FBBF24", border: "1px solid rgba(251, 191, 36, 0.45)" },
  }[rolActual] || { background: "rgba(255, 255, 255, 0.15)", color: "#FFFFFF", border: "1px solid rgba(255, 255, 255, 0.35)" };

  return { rolActual, modulosPermitidos, rolCapitalizado, estiloBadge };
};