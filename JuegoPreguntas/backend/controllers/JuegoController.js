
const preguntas = require("../data/preguntas"); 
const { v4: uuidv4 } = require("uuid"); // Importamos la función para generar IDs únicas

let partidas = []; 

/**
 * Crea una nueva partida del juego.
 * 
 * Recibe el nombre del jugador desde el cuerpo de la petición,
 * selecciona 10 preguntas aleatorias del banco de preguntas
 * y crea un objeto partida con su estado inicial.
 * 
 * La partida se guarda en memoria dentro del arreglo "partidas"
 * y se devuelve al jugador como respuesta.
 * 
 * @param {Object} req - Request de Express con los datos enviados por el cliente
 * @param {Object} res - Response de Express para enviar la respuesta
 */

exports.crearPartida = (req, res) => {

  const { nombre } = req.body; // Obtenemos el nombre del jugador 

  if (!nombre) {
    return res.status(400).json({ mensaje: "Debe enviar el nombre del jugador" });
  }

  const preguntasAleatorias = [...preguntas]
    .sort(() => Math.random() - 0.5)// Mezclamos el arreglo de preguntas
    .slice(0, 10);// Seleccionamos 10 las 10 preguntas aleatorias

  const partida = {
    id: uuidv4(),// Generamos un ID único para la partida
    nombre,
    preguntas: preguntasAleatorias,
    indicePregunta: 0,
    aciertos: 0,
    estado: "jugando"
  };

  partidas.push(partida);

  res.json(partida);
};

/**
 * Obtiene la pregunta actual de una partida específica.
 * 
 * Busca la partida utilizando el ID enviado en los parámetros
 * de la URL. Si la partida existe, devuelve la pregunta
 * correspondiente al índice actual.
 * 
 * @param {Object} req - Request con el id de la partida en params
 * @param {Object} res - Response para devolver la pregunta actual
 */
exports.obtenerPregunta = (req, res) => {

  const partida = partidas.find(p => p.id === req.params.id);

  if (!partida) {
    return res.status(404).json({ mensaje: "Partida no encontrada" });
  }

  const pregunta = partida.preguntas[partida.indicePregunta];

  res.json(pregunta);
};


/**
 * Procesa la respuesta enviada por el jugador.
 * 
 * Compara la respuesta recibida con la respuesta correcta
 * de la pregunta actual. Si coincide, aumenta el contador
 * de aciertos. Luego avanza a la siguiente pregunta.
 * 
 * Cuando se responden las 10 preguntas, se determina si
 * el jugador ganó (6 o más aciertos) o perdió.
 * 
 * @param {Object} req - Request con la respuesta del jugador
 * @param {Object} res - Response con el estado actualizado de la partida
 */
exports.responderPregunta = (req, res) => {

  const { respuesta } = req.body;
  const partida = partidas.find(p => p.id === req.params.id);

  if (!partida) {
    return res.status(404).json({ mensaje: "Partida no encontrada" });
  }

  const preguntaActual = partida.preguntas[partida.indicePregunta];

  let correcta = false;

  if (respuesta === preguntaActual.correcta) {
    partida.aciertos++;
    correcta = true;
  }

  partida.indicePregunta++;

  if (partida.indicePregunta === 10) {
    partida.estado = partida.aciertos >= 6 ? "ganó" : "perdió";
  }

  res.json({
    ...partida,
    correcta
  });

};


/**
 * Devuelve el historial de partidas jugadas.
 * 
 * Recorre todas las partidas almacenadas en memoria
 * y devuelve un resumen con el nombre del jugador,
 * la cantidad de aciertos y el estado final de la partida.
 * 
 * @param {Object} req - Request de Express
 * @param {Object} res - Response con la lista de resultados
 */
exports.historial = (req, res) => {

  const resultados = partidas.map(p => ({
    nombre: p.nombre,
    aciertos: p.aciertos,
    estado: p.estado
  }));

  res.json(resultados);
};

/**
 * Devuelve el banco completo de preguntas del juego.
 * 
 *  permite consultar todas las preguntas
 * almacenadas en el archivo de datos.
 * 
 * @param {Object} req - Request de Express
 * @param {Object} res - Response con la lista de preguntas
 */
exports.obtenerPreguntas = (req, res) => {
  res.json(preguntas);
};