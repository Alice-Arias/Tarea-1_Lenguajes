import { useEffect, useState } from "react";
import API from "../services/api";

function Historial() {
  const [historial, setHistorial] = useState([]);

  useEffect(() => {
    cargarHistorial();
  }, []);

  const cargarHistorial = async () => {
    const res = await API.get("/historial");
    setHistorial(res.data);
  };

  return (
    <div>
      <h1>Historial de partidas</h1>

      {historial.map((p, i) => (
        <div key={i}>
          <p>Jugador: {p.nombre}</p>
          <p>Aciertos: {p.aciertos}</p>
          <p>Estado: {p.estado}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Historial;