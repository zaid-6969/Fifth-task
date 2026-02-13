import Box from "@mui/material/Box";
import Fab from "@mui/material/Fab";
import ColorLensIcon from '@mui/icons-material/ColorLens';

export default function FloatingActionButtons() {
  return (
    <Box
      sx={{position: "fixed",bottom: 24, right: 24,  zIndex: 1300,}}
    >
      <Fab color="primary" aria-label="add">
        <ColorLensIcon />
      </Fab>
    </Box>
  );
}
