import { Box, Button } from "@mui/material";

interface CalculatorKeypadProps {
  onButtonClick: (buttonLabel: string) => void;
}

const keypadButtons = [
  "C",
  "⌫",
  "x²",
  "÷",
  "7",
  "8",
  "9",
  "×",
  "4",
  "5",
  "6",
  "-",
  "1",
  "2",
  "3",
  "+",
  "0",
  ".",
  "=",
];

const getButtonColors = (buttonLabel: string) => {
  if (buttonLabel === "=")
    return { backgroundColor: "rgb(59, 190, 131)", color: "#fff" };

  if (buttonLabel === "C" || buttonLabel === "⌫")
    return {
      backgroundColor: "rgba(255, 255, 255, 0.65)",
      color: "rgb(229, 98, 92)",
    };

  if ("+-×÷x²".includes(buttonLabel))
    return {
      backgroundColor: "rgba(255, 255, 255, 0.65)",
      color: "rgb(59, 190, 131)",
    };

  return {
    backgroundColor: "rgba(255, 255, 255, 0.45)",
    color: "rgb(74, 78, 105)",
  };
};

export const CalculatorKeypad = ({ onButtonClick }: CalculatorKeypadProps) => (
  <Box
    sx={{
      display: "grid",
      gridTemplateColumns: "repeat(4, 1fr)",
      gap: 1.5,
      height: "75%",
    }}
  >
    {keypadButtons.map((buttonLabel) => (
      <Button
        key={buttonLabel}
        onClick={() => onButtonClick(buttonLabel)}
        sx={{
          textTransform: "none",
          gridColumn: buttonLabel === "0" ? "span 2" : undefined,
          borderRadius: "20px",
          fontSize: "1.5rem",
          fontWeight: "bold",
          fontFamily: "inherit",
          ...getButtonColors(buttonLabel),
        }}
      >
        {buttonLabel}
      </Button>
    ))}
  </Box>
);
