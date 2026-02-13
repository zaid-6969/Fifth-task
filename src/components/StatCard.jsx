import { Card, CardContent, Typography, Chip, Box } from "@mui/material";

const StatCard = ({ title, value, change, month , color , period}) => {
  return (
    <Card sx={{ borderRadius: 1, backgroundColor: color , display:'flex', flexDirection:'column', justifyContent:'space-between', height:'100%' , gap:"10px"}}>
      <CardContent>
        <Typography sx={{display:'flex',justifyContent:'space-between'}} variant="subtitle2" color="text.secondary">
         <span> {title}</span> <span style={{fontSize:'12px', backgroundColor:'#2369ca', color:'white', padding:'2px 4px', borderRadius:'4px'}}>{period || "Default Period"}</span>
        </Typography>

        <Typography variant="h5" sx={{ my: 1 }}>
          {value}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
          <Chip
            label={change}
            color={change.includes("+") ? "success" : "error"}
            size="small"
          />

          {month}
        </Box>
      </CardContent>
    </Card>
  );
};

export default StatCard;
