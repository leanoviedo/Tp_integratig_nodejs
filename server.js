const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const productosRoutes = require("./routes/productos");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ Conectado a MongoDB"))
  .catch((err) => console.error("❌ Error de conexión a MongoDB", err));

app.use("/api/productos", productosRoutes);

app.get("/", (req, res) => {
  res.send("📦 API de Inventario de Productos funcionando");
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
