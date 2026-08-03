import {
  Card,
  CardContent,
  Typography,
  Box,
} from "@mui/material";

export default function KpiCard({
  title,
  value,
  icon,
  color,
}) {
  return (
    <Card
      elevation={0}
      sx={{
        height: "100%",
        borderRadius: 4,
        border: "1px solid #E5E7EB",
        background: "#FFFFFF",
        overflow: "hidden",
        transition: "all .35s ease",

        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: "0px 12px 30px rgba(0,0,0,.12)",
        },
      }}
    >
      {/* Barra superior de color */}
      <Box
        sx={{
          height: 6,
          backgroundColor: color,
        }}
      />

      <CardContent sx={{ p: 3 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography
            variant="subtitle2"
            sx={{
              color: "#6B7280",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: 1,
            }}
          >
            {title}
          </Typography>

          <Box
            sx={{
              width: 58,
              height: 58,
              borderRadius: "50%",
              backgroundColor: color,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              color: "#fff",
              fontSize: 28,
              boxShadow: `0 6px 18px ${color}55`,
            }}
          >
            {icon}
          </Box>
        </Box>

        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            color: "#111827",
          }}
        >
          {value}
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: "#9CA3AF",
            mt: 1,
          }}
        >
          Actualizado desde AdventureWorks
        </Typography>
      </CardContent>
    </Card>
  );
}