import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import {
  Card,
  CardContent,
  Typography,
  IconButton,
  Box,
} from "@mui/material";

import MoreVertIcon from "@mui/icons-material/MoreVert";

const data = [
  { name: "Jan", uv: 2150, pv: 950 },
  { name: "Feb", uv: 1560, pv: 720 },
  { name: "Mar", uv: 1580, pv: 600 },
  { name: "Apr", uv: 1820, pv: 880 },
  { name: "May", uv: 1500, pv: 900 },
  { name: "Jun", uv: 2200, pv: 1200 },
  { name: "Jul", uv: 3000, pv: 1450 },
  { name: "Aug", uv: 2450, pv: 1200 },
  { name: "Sep", uv: 2900, pv: 1500 },
  { name: "Oct", uv: 3800, pv: 2100 },
  { name: "Nov", uv: 2900, pv: 1450 },
  { name: "Dec", uv: 3000, pv: 1800 },
];

const RevenueChart = () => {
  return (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
      }}
    >
      <CardContent sx={{ padding: 3 , height: 515 }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}
        >
          <Typography variant="h6" fontWeight={600}>
            Total revenue
          </Typography>

          <IconButton size="small">
            <MoreVertIcon />
          </IconButton>
        </Box>

        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={data}>
            <CartesianGrid stroke="#f1f5f9" vertical={false} />

            <XAxis
              dataKey="name"
              tick={{ fill: "#64748b", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{ fill: "#64748b", fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="uv"
              stroke="#3b82f6"
              strokeWidth={3}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
            />

            <Line
              type="monotone"
              dataKey="pv"
              stroke="#94a3b8"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default RevenueChart;
