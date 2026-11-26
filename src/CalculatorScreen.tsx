import { InputBase, Stack, Typography } from "@mui/material";

export const CalculatorScreen = () => (
  <Stack
    sx={{
      justifyContent: "space-between",
      height: "20%",
      padding: "14px 20px",
      backgroundColor: "rgba(255, 255, 255, 0.53)",
      borderRadius: "30px",
    }}
  >
    <InputBase
      placeholder="0"
      //   autoComplete="off"
      autoFocus
      sx={{
        fontSize: "1.75rem",
        fontWeight: "bold",
        color: "rgb(74, 78, 105)",
        fontFamily: "inherit",
      }}
    />

    <Typography
      sx={{
        textAlign: "right",
        fontSize: "2rem",
        fontWeight: "bold",
        color: "rgb(59, 190, 131)",
        fontFamily: "inherit",
      }}
    />
  </Stack>
);
