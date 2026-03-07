/**
 * Archivo principal del servidor.
 * Configura Express, habilita CORS y registra las rutas del juego.
 * El servidor se ejecuta en el puerto 3001.
 */

const express = require("express");
const cors = require("cors");//  para permitir solicitudes desde el frontend

const juegoRoutes = require("./routes/juegoRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", juegoRoutes);

app.listen(3001, () => {
  console.log("Servidor corriendo en puerto 3001");
});