/**
 * Componente encargado de gestionar el historial de partidas.
 * 
 * Realiza una solicitud al backend para obtener la lista de
 * partidas jugadas y guarda la información en el estado del
 * componente. Luego envía estos datos al componente visual
 * encargado de mostrarlos en pantalla.
 * 
 * @param {Function} volver - Función que permite regresar a la vista principal.
 */
import { useEffect, useState } from "react";
import API from "../services/api";
import HistorialTabla from "../view/HistorialTabla";

function Historial({ volver }) {

  // almacena la lista de partidas jugadas
  const [historial, setHistorial] = useState([]);

  useEffect(() => {
    cargarHistorial();
  }, []);

  /**
   * Obtiene el historial de partidas desde el backend.
   * 
   * Realiza una petición GET al servidor para recuperar
   * todas las partidas registradas y las guarda en el
   * estado del componente.
   * 
   * @returns {Promise<void>} Actualiza el estado con el historial.
   */
  const cargarHistorial = async () => {

    try {
      const respuestaServidor = await API.get("/historial");
      setHistorial(respuestaServidor.data);

    } catch (error) {

      console.error("Error al cargar historial:", error)
    }

  };

  return (
    <HistorialTabla 
      historial={historial}
      volver={volver}
    />
  );
}

export default Historial;