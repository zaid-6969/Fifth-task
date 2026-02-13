import { Grid, Box } from "@mui/material";
import StatCard from "../components/StatCard";
import RevenueChart from "../components/RevenueChart";
import MainLayout from "../layout/MainLayout";
import { WeekendOutlined, WidthFull } from "@mui/icons-material";
import WeeklySales from "../components/WeeklyChart";
import MobileDesktopChart from "../components/MobileDesktopChart";
import LatestProjects from "../components/LatestProjects";
import FloatingActionButtons from "../components/FloatingFooter";

const Dashboard = () => {
  return (
    <MainLayout>
      <Grid
        sx={{
          display: "flex",
          flexDirection: "column",
          fontFamily: "sans-serif",
          fontSize: "14px",
        }}
        container
        spacing={1}
      >
        <div>
          <h1>Default Dashboard</h1>
          <h3>Welcome to your dashboard</h3>
        </div>
        <Grid container spacing={3} sx={{ width: "100%", mb: 2 }}>
          <Grid item sx={{ width: "23%" }} sm={6} md={3}>
            <StatCard
              title="Sales Today"
                period='Today'
              value="2,532"
              change="+26%"
              month=" Since last month"
            />
          </Grid>

          <Grid item sx={{ width: "23%" }} sm={6} md={3}>
            <StatCard
              title="Visitors"
              period="Annual"
              value="170,212"
              change="-14%"
              month=" Since last month"
            />
          </Grid>

          <Grid item sx={{ width: "23%" }} sm={6} md={3}>
            <StatCard
              title="Total Earnings"
              period='Monthly'
              value="$24,300"
              change="+18%"
              month=" Since last month"
            />
          </Grid>

          <Grid item sx={{ width: "23%" }} sm={6} md={3}>
            <StatCard
              title="Pending Orders"
              value="45"
              change="-9%"
              month=" Since last month"
              color="#9dcefc"
            />
          </Grid>
        </Grid>

        <Box sx={{ width: "100%" }} >
          <Grid
            sx={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
            }}
            spacing={2}
          >
            <Grid sx={{ width: "68%" }}>
              <RevenueChart />
            </Grid>
            <Grid sx={{ width: "30%" }}>
              <WeeklySales />
            </Grid>
          </Grid>
        </Box>
        <Box sx={{ width: "100%", mt: 4 }}>
          <Grid
            sx={{
              display: "flex",
              justifyContent: "space-between",
              flexDirection: "row",
              gap: 2,
            }}
          >
            <Grid item sx={{ width: "50%", height: "100%" }} md={6}>
              <MobileDesktopChart />
            </Grid>
            <Grid item sx={{ width: "50%", height: "100%" }} md={6}>
              <LatestProjects />
            </Grid>
          </Grid>
        </Box>
        <Box>
          <FloatingActionButtons />
        </Box>
      </Grid>
    </MainLayout>
  );
};

export default Dashboard;
