import {
  ResponsiveContainer,
  BarChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Bar,
} from "recharts";

import { Paper, Typography } from "@mui/material";

export default function GeografiaChart({ data }) {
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
        Ventas por Ciudad
      </Typography>

      <ResponsiveContainer
        width="100%"
        height={420}
      >
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis
            dataKey="City"
            angle={-30}
            textAnchor="end"
            interval={0}
            height={90}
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