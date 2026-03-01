import { useEffect, useState } from "react";
import API from "../services/api";

function Juego({ partida, setPartida }) {
  const [pregunta, setPregunta] = useState(null);

  useEffect(() => {
    cargarPregunta();
  }, []);

  const cargarPregunta = async () => {
    const res = await API.get(`/partida/${partida.id}`);
    setPregunta(res.data);
  };

  const responder = async (opcion) => {
    const res = await API.post(`/partida/${partida.id}/responder`, {
      respuesta: opcion
    });

    setPartida(res.data);

    if (res.data.estado === "jugando") {
      cargarPregunta();
    }
  };

  if (!pregunta) return <p>Cargando pregunta...</p>;

return (
  <div className="container">
    <div className="card">
      <h2>Jugador: {partida.nombre}</h2>

      <h3>{pregunta.pregunta}</h3>

      <div className="opciones">
        {pregunta.opciones.map((op, i) => (
          <button key={i} onClick={() => responder(op)}>
            {op}
          </button>
        ))}
      </div>
    </div>
  </div>
);
}

export default Juego;