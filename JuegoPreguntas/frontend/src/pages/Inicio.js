import { useState } from "react";
import API from "../services/api";

function Inicio({ setPartida, setError, verHistorial }) {

  const [nombre, setNombre] = useState("");
  const [mensaje, setMensaje] = useState("");

  const iniciarJuego = async () => {

    // Validar nombre vacío
    if (!nombre.trim()) {
      setMensaje("⚠️ Debes escribir tu nombre");
      return;
    }

    try {

      const res = await API.post("/partida", { nombre });

      setPartida(res.data);
      setMensaje("");

    } catch (err) {

      console.error(err);

      setError("⚠️ No se pudo conectar con el backend.");

    }

  };

  return (
    <div className="container">

      <div className="card">

        <h1>Juego de Preguntas</h1>

        <input
          type="text"
          placeholder="Escribe tu nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <button onClick={iniciarJuego}>
          Iniciar partida
        </button>

        <button
          className="secundario"
          onClick={verHistorial}
        >
          Ver historial
        </button>

        {mensaje && (
          <p className="error">
            {mensaje}
          </p>
        )}

      </div>

    </div>
  );
}

export default Inicio;