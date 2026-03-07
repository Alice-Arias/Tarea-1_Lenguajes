import { useEffect, useState } from "react";
import API from "../services/api";

function Historial({ volver }) {

  const [historial, setHistorial] = useState([]);

  useEffect(() => {
    cargar();
  }, []);

  const cargar = async () => {

    const res = await API.get("/historial");

    setHistorial(res.data);
  };

  return (
    <div className="container">

      <div className="card grande">

        <h1>Historial de partidas</h1>

        <table>

          <thead>
            <tr>
              <th>Jugador</th>
              <th>Aciertos</th>
              <th>Estado</th>
            </tr>
          </thead>

          <tbody>

            {historial.map((p, i) => (

              <tr key={i}>
                <td>{p.nombre}</td>
                <td>{p.aciertos}</td>
                <td>{p.estado}</td>
              </tr>

            ))}

          </tbody>

        </table>

        <button onClick={volver}>
          Volver
        </button>

      </div>

    </div>
  );
}

export default Historial;