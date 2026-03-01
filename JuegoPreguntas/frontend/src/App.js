import { useState } from "react";
import Inicio from "./pages/Inicio";
import Juego from "./pages/Juego";
import Historial from "./pages/Historial";
import "./styles/estilos.css";

function App() {
  const [partida, setPartida] = useState(null);

  if (!partida) {
    return <Inicio setPartida={setPartida} />;
  }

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

        <Historial />
      </div>
    </div>
  );
}

  return <Juego partida={partida} setPartida={setPartida} />;
}

export default App;