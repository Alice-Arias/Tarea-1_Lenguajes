const express = require("express");
const cors = require("cors");

const juegoRoutes = require("./routes/juegoRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", juegoRoutes);

app.listen(3001, () => {
  console.log("Servidor corriendo en puerto 3001");
});