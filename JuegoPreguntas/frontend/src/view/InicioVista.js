/**
 * Componente visual de la pantalla de inicio del juego.
 * Muestra el formulario para ingresar el nombre del jugador
 * y los botones para iniciar partida o ver el historial.
 */

function InicioVista({ nombre, setNombre, iniciarJuego, verHistorial, mensaje }) {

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

export default InicioVista;