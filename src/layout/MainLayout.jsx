import { Box } from "@mui/material";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";

const MainLayout = ({ children }) => {
  return (
    <Box sx={{ display: "flex" ,height:'100vh'}}>
      <Sidebar />
      <Box sx={{ flexGrow: 1 , bgcolor:'rgb(247, 249, 252)'}}>
        <Topbar />
        <Box sx={{ p: 3 }}>{children}</Box>
      </Box>
    </Box>
  );
};

export default MainLayout;

