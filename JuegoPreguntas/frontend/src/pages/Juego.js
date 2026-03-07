import { useEffect, useState, useCallback } from "react";
import API from "../services/api";

function Juego({ partida, setPartida }) {

  const [pregunta, setPregunta] = useState(null);
  const [animacion, setAnimacion] = useState("");
  const [numeroPregunta, setNumeroPregunta] = useState(1);

const cargarPregunta = useCallback(async () => {

  try {

    const res = await API.get(`/partida/${partida.id}`);

    setPregunta(res.data);

    setNumeroPregunta(partida.indicePregunta + 1);

  } catch (error) {

    console.error("Error al cargar pregunta:", error);

  }

}, [partida]);

  useEffect(() => {

    if (partida?.id) {
      cargarPregunta();
    }

  }, [cargarPregunta, partida?.id]);

 const responder = async (opcion) => {

  try {

    const res = await API.post(`/partida/${partida.id}/responder`, {
      respuesta: opcion
    });

    console.log(res.data); // 👈 VER ESTO EN LA CONSOLA

    if (res.data.correcta) {
      setAnimacion("correcto");
    } else {
      setAnimacion("incorrecto");
    }

      setTimeout(() => {

        setPartida(res.data);

        if (res.data.estado === "jugando") {
          cargarPregunta();
        }

        setAnimacion("");

      }, 700);

    } catch (error) {

      console.error("Error al responder:", error);

    }

  };

  if (!pregunta) {
    return (
      <div className="container">
        <div className="card">
          <p>Cargando pregunta...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">

      <div className={`card ${animacion}`}>

        <h2>Jugador: {partida.nombre}</h2>

        <p className="progreso">
          Pregunta {numeroPregunta} / 10
        </p>

        <h3 className="pregunta">
          {pregunta.pregunta}
        </h3>

        <div className="opciones">

          {pregunta.opciones.map((op, i) => (

            <button
              key={i}
              className="boton-opcion"
              onClick={() => responder(op)}
            >
              {op}
            </button>

          ))}

        </div>

      </div>

    </div>
  );
}

export default Juego;