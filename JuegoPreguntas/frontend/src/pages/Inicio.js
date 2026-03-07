/**
 * Componente que maneja la lógica para iniciar una partida.
 * 
 * Permite ingresar el nombre del jugador, validarlo y enviar
 * una solicitud al backend para crear una nueva partida.
 * Luego pasa los datos de la partida al componente principal.
 * 
 * @param {Function} setPartida - Función para guardar la partida creada.
 * @param {Function} setError - Función para mostrar errores de conexión.
 * @param {Function} verHistorial - Función para mostrar el historial de partidas.
 */
import { useState } from "react";
import API from "../services/api";
import InicioVista from "../view/InicioVista";

function Inicio({ setPartida, setError, verHistorial }) {

  const [nombre, setNombre] = useState("");// para guardar el nombre del jugador

  const [mensaje, setMensaje] = useState("");

    /**
   * Inicia una nueva partida en el juego.
   * 
   * Valida que el nombre del jugador no esté vacío y
   * envía una petición POST al backend para crear la partida.
   * Si la operación es exitosa, guarda la partida en el estado
   * global del juego.
   * 
   * @returns {Promise<void>} Actualiza el estado de la aplicación.
   */
  const iniciarJuego = async () => {

    if (!nombre.trim()) {
      setMensaje("Error: Debes escribir tu nombre");
      return;
    }

    try {
      const respuestaServidor = await API.post("/partida", { nombre });
      setPartida(respuestaServidor.data);
      setMensaje("");

    } catch (error) {
      console.error(error);
      setError("Error: No se pudo conectar con el backend.");
    }
  };

  return (
    <InicioVista
      nombre={nombre}
      setNombre={setNombre}
      iniciarJuego={iniciarJuego}
      verHistorial={verHistorial}
      mensaje={mensaje}
    />
  );
}

export default Inicio;