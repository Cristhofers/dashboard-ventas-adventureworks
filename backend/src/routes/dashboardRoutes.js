const express = require("express");
const router = express.Router();

const {
  getKPIs,
  getGeografia,
  getTopProductos,
  getCategorias,
  getTendencias,
  getVendedores,
  getClientes,
} = require("../services/dashboardService");
// ===========================
// KPIs
// ===========================

router.get("/kpis", async (req, res) => {
  try {
    const data = await getKPIs();

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ===========================
// GEOGRAFÍA
// ===========================

router.get("/geografia", async (req, res) => {
  try {
    const data = await getGeografia();

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ===========================
// TOP PRODUCTOS
// ===========================

router.get("/productos", async (req, res) => {
  try {
    const data = await getTopProductos();

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ===========================
// CATEGORÍAS
// ===========================

router.get("/categorias", async (req, res) => {
  try {
    const data = await getCategorias();

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// ===========================
// TENDENCIA MENSUAL
// ===========================

router.get("/tendencias", async (req, res) => {
  try {
    const data = await getTendencias();

    res.json({
      success: true,
      data,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});


router.get("/vendedores", async (req, res) => {
  try {
    const data = await getVendedores();

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Error al obtener los vendedores",
      error: error.message,
    });
  }
}); 
router.get("/clientes", async (req, res) => {
  try {
    const data = await getClientes();

    res.status(200).json({
      success: true,
      data,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Error al obtener los clientes",
      error: error.message,
    });
  }
});

module.exports = router;