import { Box } from "@mui/material";
import backgroundImage from "../src/assets/images/background.jpg";
// import { CenterSection } from "./CenterSection";

export const HeroSection = () => (
  <Box
    component="section"
    sx={{
      position: "relative",
      zIndex: 0,
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",

      "&::before": {
        content: "",
        position: "fixed",
        inset: 0,
        zIndex: -1,
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        filter: "blur(10px) saturate(200%)",
        transform: "scale(1.05)",
      },
    }}
  >
    {/* <CenterSection /> */}
  </Box>
);
