// =============================================================================
// SERVICIO DE GESTIÓN DE CATÁLOGOS (Orígenes, Destinos, Fases, Materiales)
// Almacena en localStorage para persistencia y sincronización con Operaciones
// =============================================================================

const STORAGE_KEYS = {
  origenes: "dispatch_catalogo_origenes",
  destinos: "dispatch_catalogo_destinos",
  fases: "dispatch_catalogo_fases",
  materiales: "dispatch_catalogo_materiales",
};

// Configuración de prefijos para generar códigos automáticos
const PREFIJOS = {
  origenes: "ORI",
  destinos: "DES",
  fases: "FAS",
  materiales: "MAT",
};

// Datos iniciales según las operaciones y requerimientos del sistema
const DEFAULT_ORIGENES = [
  { id: 1, codigo: "ORI-00001", nombre: "DME", tipo: "Acopio Principal", estado: "activo" },
  { id: 2, codigo: "ORI-00002", nombre: "ACOPIO FILTRO 2", tipo: "Acopio Filtro", estado: "activo" },
  { id: 3, codigo: "ORI-00003", nombre: "ACOPIO RAMPA 10", tipo: "Acopio Rampa", estado: "activo" },
  { id: 4, codigo: "ORI-00004", nombre: "ACOPIO RELLENO", tipo: "Acopio Relleno", estado: "activo" },
  { id: 5, codigo: "ORI-00005", nombre: "ACOPIO DAN", tipo: "Acopio Dan", estado: "activo" },
  { id: 6, codigo: "ORI-00006", nombre: "DIRECTOR DE ACOPIO", tipo: "Control Acopio", estado: "activo" },
];

const DEFAULT_DESTINOS = [
  { id: 1, codigo: "DES-00001", nombre: "PLATAFORMA NORTE", tipo: "Plataforma", estado: "activo" },
  { id: 2, codigo: "DES-00002", nombre: "PLATAFORMA SUR", tipo: "Plataforma", estado: "activo" },
  { id: 3, codigo: "DES-00003", nombre: "PLATAFORMA 5", tipo: "Plataforma", estado: "activo" },
  { id: 4, codigo: "DES-00004", nombre: "DME BOTADERO", tipo: "DME", estado: "activo" },
  { id: 5, codigo: "DES-00005", nombre: "CHANCADORA PRIMARIA", tipo: "Chancadora", estado: "activo" },
];

const DEFAULT_FASES = [
  { id: 1, codigo: "02.01.09", nombre: "Fase 02.01.09", descripcion: "Corte y desquinche inicial", estado: "activo" },
  { id: 2, codigo: "02.02.01", nombre: "Fase 02.02.01", descripcion: "Relleno estructural en avance", estado: "activo" },
  { id: 3, codigo: "23/02/03", nombre: "Fase 23/02/03", descripcion: "Confinamiento de muros y talud", estado: "activo" },
  { id: 4, codigo: "03.23.03", nombre: "Fase 03.23.03", descripcion: "Plataforma intermedia de acarreo", estado: "activo" },
  { id: 5, codigo: "02.23.23", nombre: "Fase 02.23.23", descripcion: "Descarte de material incompetente", estado: "activo" },
];

const DEFAULT_MATERIALES = [
  { id: 1, codigo: "MAT-00001", nombre: "INADECUADO", tipo: "Desmonte / Rechazo", estado: "activo" },
  { id: 2, codigo: "MAT-00002", nombre: "RELLENO", tipo: "Material Estructural", estado: "activo" },
  { id: 3, codigo: "MAT-00003", nombre: "RELLENO MURO", tipo: "Material Clasificado", estado: "activo" },
  { id: 4, codigo: "MAT-00004", nombre: "INCOMPETENTE", tipo: "Roca Incompetente", estado: "activo" },
  { id: 5, codigo: "MAT-00005", nombre: "FUNDACIÓN", tipo: "Base Granular", estado: "activo" },
];

// Mapa unificado de datos por defecto para evitar cadenas if/else
const DEFAULT_DATA = {
  origenes: DEFAULT_ORIGENES,
  destinos: DEFAULT_DESTINOS,
  fases: DEFAULT_FASES,
  materiales: DEFAULT_MATERIALES,
};

export const getCatalogo = (categoria) => {
  const key = STORAGE_KEYS[categoria];
  if (!key) return [];
  
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      const initialData = DEFAULT_DATA[categoria] || [];
      localStorage.setItem(key, JSON.stringify(initialData));
      return initialData;
    }
    return JSON.parse(raw);
  } catch (err) {
    console.error(`Error al leer catálogo ${categoria}:`, err);
    return [];
  }
};

export const saveCatalogoItem = (categoria, item) => {
  const list = getCatalogo(categoria);
  const key = STORAGE_KEYS[categoria];

  if (item.id) {
    // Editar existente
    const index = list.findIndex((i) => i.id === item.id);
    if (index !== -1) {
      list[index] = { ...list[index], ...item };
    }
  } else {
    // Generar nuevo código sugerido si no viene
    const prefix = PREFIJOS[categoria] || "CAT";
    const nextNum = list.length + 1;
    const nuevoCodigo = item.codigo?.trim() || `${prefix}-${String(nextNum).padStart(5, "0")}`;

    const newItem = {
      ...item,
      id: Date.now(),
      codigo: nuevoCodigo,
      estado: item.estado || "activo",
    };
    list.unshift(newItem);
  }

  localStorage.setItem(key, JSON.stringify(list));
  return list;
};

export const deleteCatalogoItem = (categoria, id) => {
  const list = getCatalogo(categoria);
  const key = STORAGE_KEYS[categoria];
  const filtered = list.filter((item) => item.id !== id);
  localStorage.setItem(key, JSON.stringify(filtered));
  return filtered;
};

export const toggleEstadoCatalogoItem = (categoria, id) => {
  const list = getCatalogo(categoria);
  const key = STORAGE_KEYS[categoria];
  const item = list.find((i) => i.id === id);
  if (item) {
    item.estado = item.estado === "activo" ? "inactivo" : "activo";
    localStorage.setItem(key, JSON.stringify(list));
  }
  return list;
};

export const resetCatalogoDefaults = (categoria) => {
  const key = STORAGE_KEYS[categoria];
  const defaults = DEFAULT_DATA[categoria] || [];
  localStorage.setItem(key, JSON.stringify(defaults));
  return defaults;
};

// Obtiene solo elementos activos (para usar en OperacionesView)
export const getActivosCatalogo = (categoria) => {
  return getCatalogo(categoria).filter((i) => i.estado === "activo");
};