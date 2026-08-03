const { connectDB } = require("../config/database");

// =======================
// KPIs
// =======================

const getKPIs = async () => {
  const pool = await connectDB();

  const result = await pool.request().query(`
    SELECT
        SUM(LineTotal) AS totalVentas,
        SUM(OrderQuantity) AS productosVendidos,
        COUNT(DISTINCT CustomerKey) AS clientes,
        COUNT(DISTINCT SalesOrderID) AS pedidos
    FROM DW.FactSales
  `);

  return result.recordset[0];
};

// =======================
// REPORTE GEOGRAFÍA
// =======================

const getGeografia = async () => {
  const pool = await connectDB();

  const result = await pool.request().query(`
    SELECT
        l.CountryRegion,
        l.StateProvince,
        l.City,
        SUM(f.LineTotal) AS TotalVentas,
        SUM(f.OrderQuantity) AS ProductosVendidos
    FROM DW.FactSales f
    INNER JOIN DW.DimLocation l
        ON f.LocationKey = l.LocationKey
    GROUP BY
        l.CountryRegion,
        l.StateProvince,
        l.City
    ORDER BY TotalVentas DESC
  `);

  return result.recordset;
};

// =======================
// TOP PRODUCTOS
// =======================

const getTopProductos = async () => {
  const pool = await connectDB();

  const result = await pool.request().query(`
    SELECT TOP (10)
        p.ProductName,
        SUM(f.OrderQuantity) AS ProductosVendidos,
        SUM(f.LineTotal) AS TotalVentas
    FROM DW.FactSales f
    INNER JOIN DW.DimProduct p
        ON f.ProductKey = p.ProductKey
    GROUP BY p.ProductName
    ORDER BY TotalVentas DESC
  `);

  return result.recordset;
};

// =======================
// CATEGORÍAS
// =======================

const getCategorias = async () => {
  const pool = await connectDB();

  const result = await pool.request().query(`
    SELECT
        p.RootCategoryName,
        SUM(f.LineTotal) AS TotalVentas
    FROM DW.FactSales f
    INNER JOIN DW.DimProduct p
        ON f.ProductKey = p.ProductKey
    GROUP BY p.RootCategoryName
    ORDER BY TotalVentas DESC
  `);

  return result.recordset;
};

// =======================
// TENDENCIA MENSUAL
// =======================

const getTendencias = async () => {
  const pool = await connectDB();

  const result = await pool.request().query(`
    SELECT
        d.YearNumber,
        d.MonthNumber,
        d.MonthName,
        SUM(f.LineTotal) AS TotalVentas
    FROM DW.FactSales f
    INNER JOIN DW.DimDate d
        ON f.DateKey = d.DateKey
    GROUP BY
        d.YearNumber,
        d.MonthNumber,
        d.MonthName
    ORDER BY
        d.YearNumber,
        d.MonthNumber
  `);

  return result.recordset;
};

const getVendedores = async () => {
  const pool = await connectDB();

  const result = await pool.request().query(`
    SELECT
        c.SalesPerson,
        SUM(f.LineTotal) AS TotalVentas,
        SUM(f.OrderQuantity) AS ProductosVendidos
    FROM DW.FactSales f
    INNER JOIN DW.DimCustomer c
        ON f.CustomerKey = c.CustomerKey
    WHERE c.SalesPerson IS NOT NULL
    GROUP BY c.SalesPerson
    ORDER BY TotalVentas DESC
  `);

  return result.recordset;
};


const getClientes = async () => {
  const pool = await connectDB();

  const result = await pool.request().query(`
      SELECT TOP 10
          c.CustomerName,
          c.CustomerType,
          SUM(f.LineTotal) AS TotalVentas
      FROM DW.FactSales f
      INNER JOIN DW.DimCustomer c
          ON f.CustomerKey = c.CustomerKey
      GROUP BY
          c.CustomerName,
          c.CustomerType
      ORDER BY
          TotalVentas DESC
  `);

  return result.recordset;
};

module.exports = {
  getKPIs,
  getGeografia,
  getTopProductos,
  getCategorias,
  getTendencias,
  getVendedores,
  getClientes,
};