const preguntas = require("../data/preguntas");
const { v4: uuidv4 } = require("uuid");

let partidas = [];

exports.crearPartida = (req, res) => {

  const { nombre } = req.body;

  if (!nombre) {
    return res.status(400).json({ mensaje: "Debe enviar el nombre del jugador" });
  }

  const preguntasAleatorias = [...preguntas]
    .sort(() => Math.random() - 0.5)
    .slice(0, 10);

  const partida = {
    id: uuidv4(),
    nombre,
    preguntas: preguntasAleatorias,
    indicePregunta: 0,
    aciertos: 0,
    estado: "jugando"
  };

  partidas.push(partida);

  res.json(partida);
};

exports.obtenerPregunta = (req, res) => {

  const partida = partidas.find(p => p.id === req.params.id);

  if (!partida) {
    return res.status(404).json({ mensaje: "Partida no encontrada" });
  }

  const pregunta = partida.preguntas[partida.indicePregunta];

  res.json(pregunta);
};
exports.responderPregunta = (req, res) => {

  const { respuesta } = req.body;
  const partida = partidas.find(p => p.id === req.params.id);

  if (!partida) {
    return res.status(404).json({ mensaje: "Partida no encontrada" });
  }

  const preguntaActual = partida.preguntas[partida.indicePregunta];

  let correcta = false;

  if (respuesta.trim().toLowerCase() === preguntaActual.correcta.trim().toLowerCase()) {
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
exports.historial = (req, res) => {

  const resultados = partidas.map(p => ({
    nombre: p.nombre,
    aciertos: p.aciertos,
    estado: p.estado
  }));

  res.json(resultados);
};

exports.obtenerPreguntas = (req, res) => {
  res.json(preguntas);
};