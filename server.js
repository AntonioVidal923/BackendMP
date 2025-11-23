const express = require("express");
const cors = require("cors");
require("dotenv").config();

const usuariosRoutes = require("./routes/usuarios.routes");
const expedientesRoutes = require("./routes/expedientes.routes");
const indiciosRoutes = require("./routes/indicios.routes");
const historialRoutes = require("./routes/historial.routes");
const authRoutes = require("./routes/auth.routes");

const app = express();
app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/usuarios", usuariosRoutes);
app.use("/api/expedientes", expedientesRoutes);
app.use("/api/indicios", indiciosRoutes);
app.use("/api/historial", historialRoutes);
app.use("/api/auth", authRoutes);

app.listen(process.env.PORT, () => {
    console.log(`Servidor REST ejecutando en puerto ${process.env.PORT}`);
});




