import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import { Paper, Typography } from "@mui/material";

export default function VendedoresChart({ data }) {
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
        Ranking de Vendedores
      </Typography>

      <ResponsiveContainer
        width="100%"
        height={400}
      >
        <BarChart
          data={data}
          layout="vertical"
          margin={{
            top: 10,
            right: 30,
            left: 80,
            bottom: 10,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis type="number" />

          <YAxis
            dataKey="SalesPerson"
            type="category"
            width={140}
          />

          <Tooltip />

          <Bar
            dataKey="TotalVentas"
            fill="#8e24aa"
            radius={[0, 6, 6, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </Paper>
  );
}