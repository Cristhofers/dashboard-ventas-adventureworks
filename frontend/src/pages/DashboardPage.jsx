import { useEffect, useState } from "react";

import {
  Box,
  CircularProgress,
  Typography,
  AppBar,
  Toolbar,
  List,
  ListItemButton,
  ListItemText,
  Divider,
} from "@mui/material";

import Grid from "@mui/material/Grid";

import {
  getKPIs,
  getGeografia,
  getTopProductos,
  getCategorias,
  getTendencias,
  getVendedores,
  getClientes,
} from "../api/dashboardApi";

import KpiCard from "../components/KpiCard";

import GeografiaChart from "../components/charts/GeografiaChart";
import CategoriasChart from "../components/charts/CategoriasChart";
import TendenciaChart from "../components/charts/TendenciaChart";
import TopProductosChart from "../components/charts/TopProductosChart";
import VendedoresChart from "../components/charts/VendedoresChart";
import ClientesChart from "../components/charts/ClientesChart";

import PaidIcon from "@mui/icons-material/Paid";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import PeopleIcon from "@mui/icons-material/People";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";

export default function DashboardPage() {
  const [loading, setLoading] = useState(true);

  // Menú lateral
  const [tab, setTab] = useState(0);

  // Datos
  const [kpis, setKpis] = useState(null);
  const [geografia, setGeografia] = useState([]);
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [tendencias, setTendencias] = useState([]);
  const [vendedores, setVendedores] = useState([]);
  const [clientes, setClientes] = useState([]);

  useEffect(() => {
    async function cargarDashboard() {
      try {
        setLoading(true);

        const [
          kpisResponse,
          geoResponse,
          productosResponse,
          categoriasResponse,
          tendenciasResponse,
          vendedoresResponse,
          clientesResponse,
        ] = await Promise.all([
          getKPIs(),
          getGeografia(),
          getTopProductos(),
          getCategorias(),
          getTendencias(),
          getVendedores(),
          getClientes(),
        ]);

        setKpis(kpisResponse.data);
        setGeografia(geoResponse.data);
        setProductos(productosResponse.data);
        setCategorias(categoriasResponse.data);
        setTendencias(tendenciasResponse.data);
        setVendedores(vendedoresResponse.data);
        setClientes(clientesResponse.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    cargarDashboard();
  }, []);

  if (loading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="100vh"
      >
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (<Box sx={{ background: "#F5F7FA", minHeight: "100vh" }}>
  {/* Encabezado */}

  <AppBar position="static" elevation={2}>
    <Toolbar>
      <Typography variant="h5" fontWeight="bold">
        Dashboard de Ventas
      </Typography>

      <Box sx={{ flexGrow: 1 }} />

      <Typography>
        AdventureWorks Data Warehouse
      </Typography>
    </Toolbar>
  </AppBar>

  {/* Contenido */}

  <Box
    sx={{
      display: "flex",
      p: 4,
      gap: 3,
    }}
  >
    {/* Menú lateral */}

    <Box
      sx={{
        width: 220,
        bgcolor: "#FFFFFF",
        borderRadius: 3,
        boxShadow: 3,
        p: 2,
        height: "fit-content",
      }}
    >
      <Typography
        variant="h6"
        fontWeight="bold"
        mb={2}
      >
        Reportes
      </Typography>

      <Divider sx={{ mb: 2 }} />

      <List>
        <ListItemButton
          selected={tab === 0}
          onClick={() => setTab(0)}
        >
          <ListItemText primary="Dashboard" />
        </ListItemButton>

        <ListItemButton
          selected={tab === 1}
          onClick={() => setTab(1)}
        >
          <ListItemText primary="Reporte 1" />
        </ListItemButton>

        <ListItemButton
          selected={tab === 2}
          onClick={() => setTab(2)}
        >
          <ListItemText primary="Reporte 2" />
        </ListItemButton>

        <ListItemButton
          selected={tab === 3}
          onClick={() => setTab(3)}
        >
          <ListItemText primary="Reporte 3" />
        </ListItemButton>
      </List>
    </Box>

    {/* Área de contenido */}

    <Box sx={{ flex: 1 }}>
      {/* DASHBOARD */}

      {tab === 0 && (
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <KpiCard
              title="Total Ventas"
              value={`$${Number(kpis.totalVentas).toLocaleString()}`}
              icon={<PaidIcon />}
              color="#1976d2"
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <KpiCard
              title="Productos Vendidos"
              value={kpis.productosVendidos}
              icon={<ShoppingCartIcon />}
              color="#2e7d32"
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <KpiCard
              title="Clientes"
              value={kpis.clientes}
              icon={<PeopleIcon />}
              color="#f57c00"
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <KpiCard
              title="Pedidos"
              value={kpis.pedidos}
              icon={<ReceiptLongIcon />}
              color="#8e24aa"
            />
          </Grid>
        </Grid>
      )}

      {/* REPORTE 1 */}

      {tab === 1 && (
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, lg: 8 }}>
            <GeografiaChart data={geografia} />
          </Grid>

          <Grid size={{ xs: 12, lg: 4 }}>
            <CategoriasChart data={categorias} />
          </Grid>
        </Grid>
      )}

      {/* REPORTE 2 */}

      {tab === 2 && (
        <>
          <TendenciaChart data={tendencias} />

          <Box mt={5}>
            <TopProductosChart data={productos} />
          </Box>
        </>
      )}

      {/* REPORTE 3 */}

      {tab === 3 && (
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, lg: 6 }}>
            <VendedoresChart data={vendedores} />
          </Grid>

          <Grid size={{ xs: 12, lg: 6 }}>
            <ClientesChart data={clientes} />
          </Grid>
        </Grid>
      )}
    </Box>
  </Box>
</Box>
  );
}