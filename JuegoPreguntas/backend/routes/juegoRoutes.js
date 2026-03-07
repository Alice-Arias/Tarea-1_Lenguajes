/**
 * Archivo que define las rutas de la API del juego. utiliza Express para crear un router
 * y conecta cada ruta con una función del controlador que maneja la lógica de la partida.
 * ejemplo para ver las preguntas ponemos : http://localhost:3001/api/preguntas
 */
const express = require("express");
const router = express.Router();
const juegoController = require("../controllers/JuegoController");

router.post("/partida", juegoController.crearPartida);
router.get("/partida/:id", juegoController.obtenerPregunta);
router.post("/partida/:id/responder", juegoController.responderPregunta);
router.get("/historial", juegoController.historial);
router.get("/preguntas", juegoController.obtenerPreguntas);

module.exports = router;