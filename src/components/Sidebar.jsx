import React from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  ListSubheader,
  Badge,
  Toolbar,
  Box,
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import DescriptionIcon from "@mui/icons-material/Description";
import WorkIcon from "@mui/icons-material/Work";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import InventoryIcon from "@mui/icons-material/Inventory";
import ReceiptIcon from "@mui/icons-material/Receipt";
import TaskIcon from "@mui/icons-material/Task";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import GroupIcon from "@mui/icons-material/Group";
import image from "../assets/mira.png";

const drawerWidth = 260;

const Sidebar = () => {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          bgcolor: "rgb(35 48 68)",
          color: "white",
          display: "flex",
          flexDirection: "column",
          alignItems: "start",
          scrollbarWidth: "none",
        },
      }}
    >
      <Toolbar />

      <Box sx={{ px: 2 }}>
        <Box sx={{ mb: 3, fontWeight: 600, fontSize: 18 ,display:'flex', alignItems:'center', gap:1 , width:'100%'}}>
          <img src={image} alt="" />
          Mira <span style={{ fontSize: 12, color: "#22c55e" }}>PRO</span>
        </Box>

        <List
          subheader={
            <ListSubheader
              sx={{
                bgcolor: "rgb(35 48 68)",
                color: "#94a3b8",
                fontSize: 12,
              }}
            >
              PAGES
            </ListSubheader>
          }
          sx={{color:'#94a3b8',}}
        >
          <ListItemButton width="100%">
            <ListItemIcon>
              <DashboardIcon  sx={{color:'#94a3b8',}}/>
            </ListItemIcon>
            <ListItemText primary="Dashboard" />
          </ListItemButton>

          <ListItemButton>
            <ListItemIcon>
              <DescriptionIcon  sx={{color:'#94a3b8',}}/>
            </ListItemIcon>
            <ListItemText primary="Pages" />
          </ListItemButton>

          <ListItemButton>
            <ListItemIcon>
              <WorkIcon  sx={{color:'#94a3b8',}}/>
            </ListItemIcon>
            <ListItemText primary="Projects" />
            <Badge badgeContent={8} color="primary" />
          </ListItemButton>

          <ListItemButton>
            <ListItemIcon>
              <ShoppingCartIcon  sx={{color:'#94a3b8',}}/>
            </ListItemIcon>
            <ListItemText primary="Orders" />
          </ListItemButton>

          <ListItemButton>
            <ListItemIcon>
              <InventoryIcon  sx={{color:'#94a3b8',}}/>
            </ListItemIcon>
            <ListItemText primary="Products" />
          </ListItemButton>

          <ListItemButton>
            <ListItemIcon>
              <ReceiptIcon  sx={{color:'#94a3b8',}}/>
            </ListItemIcon>
            <ListItemText primary="Invoices" />
          </ListItemButton>

          <ListItemButton>
            <ListItemIcon>
              <TaskIcon  sx={{color:'#94a3b8',}}/>
            </ListItemIcon>
            <ListItemText primary="Tasks" />
            <Badge badgeContent={17} color="primary" />
          </ListItemButton>

          <ListItemButton>
            <ListItemIcon>
              <CalendarMonthIcon  sx={{color:'#94a3b8',}}/>
            </ListItemIcon>
            <ListItemText primary="Calendar" />
          </ListItemButton>

          <ListItemButton>
            <ListItemIcon>
              <GroupIcon  sx={{color:'#94a3b8',}}/>
            </ListItemIcon>
            <ListItemText primary="Auth" />
          </ListItemButton>
        </List>

        <List
          subheader={
            <ListSubheader
              sx={{
                bgcolor: "rgb(35 48 68)",
                color: "#94a3b8",
                fontSize: 12,
              }}
            >
              ELEMENTS
            </ListSubheader>
          }
        >
          <ListItemButton sx={{fontSize:12}}>
            <ListItemText primary="Components" />
          </ListItemButton>

          <ListItemButton>
            <ListItemText primary="Charts" />
          </ListItemButton>

          <ListItemButton>
            <ListItemText primary="Forms" />
          </ListItemButton>

          <ListItemButton>
            <ListItemText primary="Tables" />
          </ListItemButton>

          <ListItemButton>
            <ListItemText primary="Icons" />
          </ListItemButton>
        </List>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
