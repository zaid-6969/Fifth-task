import React, { useState } from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  ListSubheader,
  Collapse,
  Badge,
  Toolbar,
  Box,
  Typography,
} from "@mui/material";

import TuneIcon from "@mui/icons-material/Tune";
import DashboardIcon from "@mui/icons-material/Tune";
import DescriptionIcon from "@mui/icons-material/Description";
import WorkIcon from "@mui/icons-material/Work";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import TaskOutlinedIcon from "@mui/icons-material/TaskOutlined";
import CalendarMonthOutlinedIcon from "@mui/icons-material/CalendarMonthOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import WidgetsOutlinedIcon from "@mui/icons-material/WidgetsOutlined";
import BarChartOutlinedIcon from "@mui/icons-material/BarChartOutlined";
import FormatAlignLeftOutlinedIcon from "@mui/icons-material/FormatAlignLeftOutlined";
import TableChartOutlinedIcon from "@mui/icons-material/TableChartOutlined";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";

import image from "../assets/mira.png";

const drawerWidth = 260;

const Sidebar = () => {
  const [openMenu, setOpenMenu] = useState(null);

  const handleToggle = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  const menuItemStyle = {
    fontSize: 14,
    fontWeight: 500,
  };

  const submenuStyle = {
    pl: 6,
    color: "#cbd5e1",
    fontSize: 13,
    "&:hover": {
      bgcolor: "#334155",
    },
  };

  const parentStyle = {
    "&:hover": {
      bgcolor: "#334155",
    },
  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          bgcolor: "rgb(35 48 68)",
          color: "white",
        },
      }}
    >
      <Toolbar />

      <Box sx={{ px: 2 }}>
        {/* Logo */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mb: 4,
          }}
        >
          <img src={image} alt="logo" width={30} />
          <Typography fontWeight={600} fontSize={18}>
            Mira{" "}
            <Box component="span" sx={{ color: "#22c55e", fontSize: 12 }}>
              PRO
            </Box>
          </Typography>
        </Box>

        {/* ===== PAGES ===== */}
        <List
          subheader={
            <ListSubheader
              sx={{
                bgcolor: "rgb(35 48 68)",
                color: "#94a3b8",
                fontSize: 12,
                letterSpacing: 1,
              }}
            >
              PAGES
            </ListSubheader>
          }
        >
          {/* Dashboard */}
          <ListItemButton
            onClick={() => handleToggle("dashboard")}
            sx={parentStyle}
          >
            <ListItemIcon sx={{ color: "#94a3b8" }}>
              <TuneIcon />
            </ListItemIcon>
            <ListItemText primary="Dashboard" primaryTypographyProps={menuItemStyle} />
            {openMenu === "dashboard" ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>

          <Collapse in={openMenu === "dashboard"}>
            <List component="div" disablePadding>
              <ListItemButton sx={submenuStyle}>
                <ListItemText primary="Default" />
              </ListItemButton>
            </List>
          </Collapse>

          {/* Pages */}
          <ListItemButton
            onClick={() => handleToggle("pages")}
            sx={parentStyle}
          >
            <ListItemIcon sx={{ color: "#94a3b8" }}>
              <DescriptionIcon />
            </ListItemIcon>
            <ListItemText primary="Pages" primaryTypographyProps={menuItemStyle} />
            {openMenu === "pages" ? <ExpandLess /> : <ExpandMore />}
          </ListItemButton>

          <Collapse in={openMenu === "pages"}>
            <List component="div" disablePadding>
              <ListItemButton sx={submenuStyle}>
                <ListItemText primary="Page List" />
              </ListItemButton>
            </List>
          </Collapse>

          {/* Projects */}
          <ListItemButton sx={parentStyle}>
            <ListItemIcon sx={{ color: "#94a3b8" }}>
              <WorkIcon />
            </ListItemIcon>
            <ListItemText primary="Projects" primaryTypographyProps={menuItemStyle} />
            <Badge badgeContent={8} color="primary" />
          </ListItemButton>

          {/* Orders */}
          <ListItemButton sx={parentStyle}>
            <ListItemIcon sx={{ color: "#94a3b8" }}>
              <ShoppingCartIcon />
            </ListItemIcon>
            <ListItemText primary="Orders" primaryTypographyProps={menuItemStyle} />
          </ListItemButton>

          {/* Products */}
          <ListItemButton sx={parentStyle}>
            <ListItemIcon sx={{ color: "#94a3b8" }}>
              <Inventory2OutlinedIcon />
            </ListItemIcon>
            <ListItemText primary="Products" primaryTypographyProps={menuItemStyle} />
          </ListItemButton>

          {/* Tasks */}
          <ListItemButton sx={parentStyle}>
            <ListItemIcon sx={{ color: "#94a3b8" }}>
              <TaskOutlinedIcon />
            </ListItemIcon>
            <ListItemText primary="Tasks" primaryTypographyProps={menuItemStyle} />
            <Badge badgeContent={17} color="primary" />
          </ListItemButton>
        </List>

        {/* ===== ELEMENTS ===== */}
        <List
          subheader={
            <ListSubheader
              sx={{
                bgcolor: "rgb(35 48 68)",
                color: "#94a3b8",
                fontSize: 12,
                letterSpacing: 1,
              }}
            >
              ELEMENTS
            </ListSubheader>
          }
        >
          <ListItemButton sx={parentStyle}>
            <ListItemIcon sx={{ color: "#94a3b8" }}>
              <WidgetsOutlinedIcon />
            </ListItemIcon>
            <ListItemText primary="Components" primaryTypographyProps={menuItemStyle} />
          </ListItemButton>

          <ListItemButton sx={parentStyle}>
            <ListItemIcon sx={{ color: "#94a3b8" }}>
              <BarChartOutlinedIcon />
            </ListItemIcon>
            <ListItemText primary="Charts" primaryTypographyProps={menuItemStyle} />
          </ListItemButton>

          <ListItemButton sx={parentStyle}>
            <ListItemIcon sx={{ color: "#94a3b8" }}>
              <FormatAlignLeftOutlinedIcon />
            </ListItemIcon>
            <ListItemText primary="Forms" primaryTypographyProps={menuItemStyle} />
          </ListItemButton>

          <ListItemButton sx={parentStyle}>
            <ListItemIcon sx={{ color: "#94a3b8" }}>
              <TableChartOutlinedIcon />
            </ListItemIcon>
            <ListItemText primary="Tables" primaryTypographyProps={menuItemStyle} />
          </ListItemButton>
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
