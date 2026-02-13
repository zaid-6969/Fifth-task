import {
  Card,
  CardContent,
  Typography,
  Box,
  Chip,
  IconButton,
  Divider,
} from "@mui/material";

import MoreVertIcon from "@mui/icons-material/MoreVert";

const projects = [
  {
    name: "Project Aurora",
    start: "01/01/2025",
    end: "31/06/2025",
    state: "Done",
    assignee: "James Dalton",
  },
  {
    name: "Project Eagle",
    start: "01/01/2025",
    end: "31/06/2025",
    state: "In Progress",
    assignee: "Tracy Mack",
  },
  {
    name: "Project Fireball",
    start: "01/01/2025",
    end: "31/06/2025",
    state: "Done",
    assignee: "Sallie Love",
  },
  {
    name: "Project Omega",
    start: "01/01/2025",
    end: "31/06/2025",
    state: "Cancelled",
    assignee: "Glenda Jang",
  },
  {
    name: "Project Omega",
    start: "01/01/2025",
    end: "31/06/2025",
    state: "Cancelled",
    assignee: "Glenda Jang",
  },
];

const getStatusColor = (status) => {
  switch (status) {
    case "Done":
      return { color: "#dcfce7", bgcolor: "#16a34a" };
    case "In Progress":
      return { color: "#fef3c7", bgcolor: "#d97706" };
    case "Cancelled":
      return { color: "#fee2e2", bgcolor: "#dc2626" };
    default:
      return {};
  }
};

const LatestProjects = () => {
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
            Latest projects
          </Typography>
          <IconButton size="small">
            <MoreVertIcon />
          </IconButton>
        </Box>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1.5fr 1fr 1fr 1fr 1fr",
            fontWeight: 600,
            mb: 1,
            gap: 2,
          }}
        >
          <Typography variant="body2">Name</Typography>
          <Typography variant="body2">Start Date</Typography>
          <Typography variant="body2">End Date</Typography>
          <Typography variant="body2">State</Typography>
          <Typography variant="body2">Assignee</Typography>
        </Box>

        <Divider />

        {projects.map((project, index) => (
          <Box
            key={index}
            sx={{
              display: "grid",
              gridTemplateColumns: "1.5fr 1fr 1fr 0.8fr 1fr",
              alignItems: "center",
              py: 1.5,
              borderBottom: "1px solid #f1f5f9",
              gap: 2,
            }}
          >
            <Typography variant="body2">{project.name}</Typography>
            <Typography variant="body2">{project.start}</Typography>
            <Typography variant="body2">{project.end}</Typography>

            <Chip
              label={project.state}
              size="small"
              sx={getStatusColor(project.state)}
            />

            <Typography variant="body2">
              {project.assignee}
            </Typography>
          </Box>
        ))}
      </CardContent>
    </Card>
  );
};

export default LatestProjects;
