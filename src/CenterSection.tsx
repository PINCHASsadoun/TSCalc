import { Stack } from "@mui/material";
// import { CalculatorScreen } from "./CalculatorScreen";
// import { CalculatorKeypad } from "./CalculatorKeypad";

export const CenterSection = () => (
  <Stack
    sx={{
      justifyContent: "space-between",
      width: "25%",
      minWidth: "350px",
      height: "70vh",
      minHeight: "500px",
      padding: "24px",
      backgroundColor: "rgba(255, 255, 255, 0.25)",
      border: "1px solid rgba(255, 255, 255, 0.35)",
      borderRadius: "45px",
      boxShadow: "0 8px 32px rgba(0, 0, 0, 0.15)",
      // fontFamily: "'Trebuchet MS', sans-serif",
      userSelect: "none",
    }}
  >
    {/* <CalculatorScreen /> */}
    {/* <CalculatorKeypad /> */}
  </Stack>
);
