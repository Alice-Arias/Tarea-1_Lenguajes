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

  // Mostrar error si ocurre
  if (error) {
    return (
      <div className="container">
        <div className="card">

          <h1>Error de conexión</h1>

          <p className="error">
            ⚠️ No se pudo conectar con el servidor.
          </p>

          <p>
            Verifique que el backend esté activo o que la URL sea correcta.
          </p>

          <button onClick={() => setError(null)}>
            Volver al inicio
          </button>

        </div>
      </div>
    );
  }

  // Mostrar historial
  if (mostrarHistorial) {
    return (
      <Historial
        volver={() => setMostrarHistorial(false)}
      />
    );
  }

  // Pantalla de inicio
  if (!partida) {
    return (
      <Inicio
        setPartida={setPartida}
        setError={setError}
        verHistorial={() => setMostrarHistorial(true)}
      />
    );
  }

  // Resultado final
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

  // Juego
  return (
    <Juego
      partida={partida}
      setPartida={setPartida}
      setError={setError}
    />
  );
}

export default App;