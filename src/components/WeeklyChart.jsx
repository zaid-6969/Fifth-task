import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

import {
  Card,
  CardContent,
  Typography,
  Box,
  IconButton,
  Divider,
} from "@mui/material";

import MoreVertIcon from "@mui/icons-material/MoreVert";

const data = [
  { name: "Social", value: 260, change: "+35%", color: "#3b82f6" },
  { name: "Search", value: 125, change: "-12%", color: "#ef4444" },
  { name: "Direct", value: 54, change: "+46%", color: "#f97316" },
  { name: "Other", value: 146, change: "+24%", color: "#e5e7eb" },
];

const WeeklySales = () => {
  return (
    <Card
      sx={{
        borderRadius: 3,
        boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
      }}
    >
      <CardContent>
        
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 2,
          }}
        >
          <Typography variant="h6" fontWeight={600}>
            Weekly sales
          </Typography>

          <IconButton size="small">
            <MoreVertIcon />
          </IconButton>
        </Box>

        <Box sx={{ position: "relative", height: 250 }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={3}
                cornerRadius={8}
              >
                {data.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={entry.color}
                  />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>

          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              textAlign: "center",
            }}
          >
            <Typography variant="h5" fontWeight={600}>
              +27%
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
            >
              more sales
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            fontWeight: 600,
            mt: 2,
            mb: 1,
          }}
        >
          <Typography variant="body2">Source</Typography>
          <Typography variant="body2">Revenue</Typography>
          <Typography variant="body2">Value</Typography>
        </Box>

        <Divider />
        {data.map((item, index) => (
          <Box
            key={index}
            sx={{
              display: "flex",
              justifyContent: "space-between",
              py: 1.5,
              borderBottom:
                index !== data.length - 1
                  ? "1px solid #f1f5f9"
                  : "none",
            }}
          >
            <Typography variant="body2">
              {item.name}
            </Typography>

            <Typography variant="body2">
              {item.value}
            </Typography>

            <Typography
              variant="body2"
              sx={{
                color:
                  item.change.includes("+")
                    ? "#22c55e"
                    : "#ef4444",
                fontWeight: 500,
              }}
            >
              {item.change}
            </Typography>
          </Box>
        ))}
      </CardContent>
    </Card>
  );
};

export default WeeklySales;
