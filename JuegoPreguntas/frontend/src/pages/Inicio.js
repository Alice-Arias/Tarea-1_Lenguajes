import { useState } from "react";
import API from "../services/api";

function Inicio({ setPartida }) {
  const [nombre, setNombre] = useState("");

  const iniciarJuego = async () => {
    const res = await API.post("/partida", { nombre });
    setPartida(res.data);
  };

  return (
    <div className="container">
      <div className="card">
        <h1> Juego de Preguntas</h1>

        <input
          type="text"
          placeholder="Escribe tu nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <button onClick={iniciarJuego}>
          Iniciar partida
        </button>
      </div>
    </div>
  );
}

export default Inicio;