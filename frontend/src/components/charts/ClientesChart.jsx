import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

import { Paper, Typography } from "@mui/material";

export default function ClientesChart({ data }) {
  return (
    <Paper
      elevation={4}
      sx={{
        p: 3,
        borderRadius: 4,
      }}
    >
      <Typography
        variant="h6"
        fontWeight="bold"
        mb={2}
      >
        Clientes Principales por Tipo
      </Typography>

      <ResponsiveContainer
        width="100%"
        height={420}
      >
        <BarChart
          data={data}
          margin={{
            top: 20,
            right: 20,
            left: 20,
            bottom: 80,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis
            dataKey="CustomerName"
            angle={-25}
            textAnchor="end"
            interval={0}
            height={90}
          />

          <YAxis />

          <Tooltip />

          <Legend />

          <Bar
            dataKey="TotalVentas"
            stackId="clientes"
            name="Ventas"
            fill="#1976d2"
          />
        </BarChart>
      </ResponsiveContainer>
    </Paper>
  );
}