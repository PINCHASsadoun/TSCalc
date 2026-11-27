import { InputBase, Stack, Typography } from "@mui/material";

interface CalculatorScreenProps {
  expression: string;
  result: string;
}

export const CalculatorScreen = ({
  expression,
  result,
}: CalculatorScreenProps) => (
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
      value={expression}
      readOnly
      placeholder="0"
      autoFocus
      sx={{
        fontSize: "1.75rem",
        fontWeight: "bold",
        color: "rgb(74, 78, 105)",
        fontFamily: "inherit",
        caretColor: "transparent",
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
    >
      {result}
    </Typography>
  </Stack>
);
