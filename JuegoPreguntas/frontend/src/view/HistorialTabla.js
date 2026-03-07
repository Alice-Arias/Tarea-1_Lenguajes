/**
 * Componente visual que muestra el historial de partidas
 * en una tabla.
 */

function HistorialTabla({ historial, volver }) {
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
            {historial.map((partida, indice) => (
              <tr key={indice}>
                <td>{partida.nombre}</td>
                <td>{partida.aciertos}</td>
                <td>{partida.estado}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <button onClick={volver}>Volver</button>
      </div>
    </div>
  );
}

export default HistorialTabla;
