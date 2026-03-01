const preguntas = require("../data/preguntas");
const { v4: uuidv4 } = require("uuid");

let partidas = [];

exports.crearPartida = (req, res) => {// Crear una nueva partida con preguntas aleatorias
  const { nombre } = req.body;// Obtener el nombre del jugador desde el cuerpo de la solicitud

  const preguntasAleatorias = [...preguntas]// Mezclar y seleccionar 10 preguntas aleatorias
    .sort(() => Math.random() - 0.5)
    .slice(0, 10);

  const partida = {
    id: uuidv4(),// Generar un ID único para la partida
    nombre,
    preguntas: preguntasAleatorias,
    indicePregunta: 0,
    aciertos: 0,
    estado: "jugando"
  };

  partidas.push(partida);// Guardar la partida en memoria

  res.json(partida);// Devolver la partida creada
};

exports.obtenerPregunta = (req, res) => {
  const partida = partidas.find(p => p.id === req.params.id);// Buscar la partida por ID

  const pregunta = partida.preguntas[partida.indicePregunta];// Obtener la pregunta actual de la partida

  res.json(pregunta);// Devolver la pregunta actual
};

exports.responderPregunta = (req, res) => {
  const { respuesta } = req.body;
  const partida = partidas.find(p => p.id === req.params.id);

  const preguntaActual = partida.preguntas[partida.indicePregunta];

  if (respuesta === preguntaActual.correcta) {
    partida.aciertos++;
  }

  partida.indicePregunta++;

  if (partida.indicePregunta === 10) {
    partida.estado = partida.aciertos >= 6 ? "ganó" : "perdió";
  }

  res.json(partida);
};

exports.historial = (req, res) => {
  const resultados = partidas.map(p => ({
    nombre: p.nombre,
    aciertos: p.aciertos,
    estado: p.estado
  }));

  res.json(resultados);
};