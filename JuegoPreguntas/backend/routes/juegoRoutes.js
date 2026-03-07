const express = require("express");
const router = express.Router();
const juegoController = require("../controllers/JuegoController");

router.post("/partida", juegoController.crearPartida);
router.get("/partida/:id", juegoController.obtenerPregunta);
router.post("/partida/:id/responder", juegoController.responderPregunta);
router.get("/historial", juegoController.historial);
router.get("/preguntas", juegoController.obtenerPreguntas);

module.exports = router;