import { useState } from "react";
import Inicio from "./pages/Inicio";
import Juego from "./pages/Juego";
import Historial from "./pages/Historial";
import "./styles/base.css";
import "./styles/card.css";
import "./styles/mensajes.css";
import "./styles/tabla.css";
import "./styles/animaciones.css";

function App() {

  const [partida, setPartida] = useState(null);
  const [error, setError] = useState(null);
  const [mostrarHistorial, setMostrarHistorial] = useState(false);

  if (error) {
    return (
      <div className="container">
        <div className="card">
          <h1>Error de conexión</h1>
          <p className="error">
            Error: No se pudo conectar con el servidor.
          </p>
          <p>
            Verifique que el backend se haya ejecutado correctamente y que la URL de conexión sea la correcta.
          </p>
          <button onClick={() => setError(null)}>
            Volver al inicio
          </button>

        </div>
      </div>
    );
  }

  /**
   * Se muestra cuando el usuario decide
   * ver las partidas jugadas anteriormente.
   */
  if (mostrarHistorial) {
    return (
      <Historial
        volver={() => setMostrarHistorial(false)}
      />
    );
  }

  /**
   * Se muestra cuando el usuario decide
   * ver las partidas jugadas anteriormente.
   */
  if (!partida) {
    return (
      <Inicio
        setPartida={setPartida}
        setError={setError}
        verHistorial={() => setMostrarHistorial(true)}
      />
    );
  }

  /**
   * Se muestra cuando la partida ha terminado,
   * mostrando los aciertos obtenidos y el estado final.
   */
  if (partida.estado !== "jugando") {
    return (
      <div className="container">
        <div className="card">
          <h1>Resultado final</h1>
          <p className="resultado">
            Aciertos: {partida.aciertos}
          </p>
          <p className="resultado">
            Estado: {partida.estado}
          </p>
          <button onClick={() => setPartida(null)}>
            Nueva partida
          </button>
          <button onClick={() => setMostrarHistorial(true)}>
            Ver historial
          </button>
        </div>
      </div>
    );
  }

  return (
    <Juego
      partida={partida}
      setPartida={setPartida}
      setError={setError}
    />
  );
}

export default App;