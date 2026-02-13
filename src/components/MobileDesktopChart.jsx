import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

import {
  Card,
  CardContent,
  Typography,
  Box,
  IconButton,
} from "@mui/material";

import MoreVertIcon from "@mui/icons-material/MoreVert";

const data = [
  { name: "Jan", mobile: 120, desktop: 50 },
  { name: "Feb", mobile: 130, desktop: 65 },
  { name: "Mar", mobile: 60, desktop: 40 },
  { name: "Apr", mobile: 100, desktop: 55 },
  { name: "May", mobile: 110, desktop: 60 },
  { name: "Jun", mobile: 95, desktop: 45 },
  { name: "Jul", mobile: 98, desktop: 54 },
  { name: "Aug", mobile: 125, desktop: 72 },
  { name: "Sep", mobile: 120, desktop: 58 },
  { name: "Oct", mobile: 155, desktop: 75 },
  { name: "Nov", mobile: 97, desktop: 47 },
  { name: "Dec", mobile: 145, desktop: 78 },
];

const MobileDesktopChart = () => {
  return (
    <Card sx={{ borderRadius: 3 }}>
      <CardContent>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            mb: 2,
          }}
        >
          <Typography variant="h6" fontWeight={600}>
            Mobile / Desktop
          </Typography>
          <IconButton size="small">
            <MoreVertIcon />
          </IconButton>
        </Box>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <CartesianGrid stroke="#f1f5f9" vertical={false} />
            <XAxis dataKey="name" />
            <YAxis />
            <Bar dataKey="mobile" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            <Bar dataKey="desktop" fill="#cbd5e1" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default MobileDesktopChart;
