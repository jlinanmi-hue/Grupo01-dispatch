import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Operadores() {
  const [operadores, setOperadores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    cargarOperadores();
  }, []);

  const cargarOperadores = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await api.get("/operadores");
      setOperadores(res.data);
    } catch (err) {
      console.error("Error:", err);
      setError(true);
      // Datos de prueba
      setOperadores([
        { nin: "12345678", nombre: "Néstor Arroyo", turno: "Día", tipo: "Volquete" },
        { nin: "87654321", nombre: "Alejandro Arroyo", turno: "Noche", tipo: "Excavadora" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.titulo}>OPERADORES</h2>

      {error && (
        <p style={styles.errorMsg} role="alert">
          No se pudo conectar al servidor. Mostrando datos de prueba locales.
        </p>
      )}

      {loading ? (
        <p style={styles.loadingMsg}>Cargando operadores...</p>
      ) : (
        <table style={styles.tabla}>
          <caption style={styles.srOnly}>
            Lista de operadores con su NIN, nombre, turno y tipo de equipo
          </caption>
          <thead>
            <tr>
              <th scope="col" style={styles.th}>NIN</th>
              <th scope="col" style={styles.th}>Nombre</th>
              <th scope="col" style={styles.th}>Turno</th>
              <th scope="col" style={styles.th}>Tipo</th>
            </tr>
          </thead>
          <tbody>
            {operadores.map((op) => (
              <tr key={op.nin}>
                <td style={styles.td}>{op.nin}</td>
                <td style={styles.td}>{op.nombre}</td>
                <td style={styles.td}>{op.turno}</td>
                <td style={styles.td}>{op.tipo}</td>
              </tr>
            ))}
            {operadores.length === 0 && (
              <tr>
                <td colSpan={4} style={{ textAlign: "center", padding: "20px", color: "#666" }}>
                  No hay operadores registrados.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}

      <button onClick={() => navigate("/equipos")} style={styles.volver}>
        Volver a Equipos
      </button>
    </div>
  );
}

const styles = {
  container: { maxWidth: "600px", margin: "auto", padding: "20px", fontFamily: "Arial, sans-serif" },
  titulo: { textAlign: "center", marginBottom: "20px" },
  tabla: { width: "100%", borderCollapse: "collapse" },
  th: { backgroundColor: "#f1c40f", padding: "10px", textAlign: "left", fontSize: "13px" },
  td: { padding: "10px", borderBottom: "1px solid #ddd", fontSize: "13px" },
  volver: {
    marginTop: "20px",
    padding: "10px",
    width: "100%",
    backgroundColor: "#3498db",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
  },
  // Estilos nuevos para accesibilidad y feedback
  errorMsg: { color: "#b91c1c", backgroundColor: "#fef2f2", padding: "10px", borderRadius: "4px", fontSize: "13px", textAlign: "center" },
  loadingMsg: { textAlign: "center", padding: "20px", color: "#666" },
  srOnly: {
    position: "absolute",
    width: "1px",
    height: "1px",
    padding: 0,
    margin: "-1px",
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    border: 0,
  },
};