const express = require("express");
const cors = require("cors");

const dashboardRoutes = require("./routes/dashboardRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta principal
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Dashboard API funcionando 🚀",
  });
});

// Rutas del Dashboard
app.use("/api/dashboard", dashboardRoutes);

module.exports = app;