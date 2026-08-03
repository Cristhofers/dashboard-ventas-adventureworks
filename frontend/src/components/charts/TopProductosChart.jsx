import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

import { Paper, Typography } from "@mui/material";

export default function TopProductosChart({ data }) {
  return (
    <Paper
      elevation={4}
      sx={{
        p: 3,
        borderRadius: 4,
        mt: 4,
      }}
    >
      <Typography
        variant="h6"
        fontWeight="bold"
        mb={2}
      >
        Top 10 Productos
      </Typography>

      <ResponsiveContainer
        width="100%"
        height={380}
      >
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis
            dataKey="ProductName"
            angle={-25}
            textAnchor="end"
            interval={0}
            height={110}
          />

          <YAxis />

          <Tooltip />

          <Bar
            dataKey="TotalVentas"
            fill="#1976d2"
          />
        </BarChart>
      </ResponsiveContainer>
    </Paper>
  );
}