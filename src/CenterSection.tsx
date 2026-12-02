import { useEffect, useState } from "react";
import { Stack } from "@mui/material";
import { CalculatorScreen } from "./CalculatorScreen";
import { CalculatorKeypad } from "./CalculatorKeypad";
import { calculate } from "./calculatorLogic";

const operators = "+-×÷";
const allowedKeyboardCharacters = "0123456789.+-";

const keyboardKeyToButton: Record<string, string> = {
  "*": "×",
  "/": "÷",
  Enter: "=",
  "=": "=",
  Backspace: "⌫",
  Delete: "C",
};

const isDigit = (character: string) =>
  character.length === 1 && "0123456789".includes(character);

const getPreviewResult = (expression: string): string => {
  const hasOperation =
    ["+", "×", "÷", "²"].some((symbol) => expression.includes(symbol)) ||
    expression.slice(1).includes("-");

  if (!hasOperation) return "";

  const calculatedResult = calculate(expression);

  return calculatedResult === "Error" ? "" : calculatedResult;
};

export const CenterSection = () => {
  const [expression, setExpression] = useState("");
  const previewResult = getPreviewResult(expression);

  const handleButtonClick = (buttonLabel: string) => {
    if (buttonLabel === "C") {
      setExpression("");

      return;
    }

    if (expression === "Error") {
      if (buttonLabel === "⌫") {
        setExpression("");

        return;
      }
      if (
        operators.includes(buttonLabel) ||
        buttonLabel === "=" ||
        buttonLabel === "x²"
      ) {
        return;
      }
      setExpression(buttonLabel === "." ? "0." : buttonLabel);

      return;
    }

    if (buttonLabel === "⌫") {
      setExpression(expression.slice(0, -1));

      return;
    }

    const lastCharacter = expression.slice(-1);

    if (buttonLabel === "=") {
      if (!expression || operators.includes(lastCharacter)) return;
      setExpression(calculate(expression));

      return;
    }

    if (buttonLabel === "x²") {
      if (isDigit(lastCharacter) || lastCharacter === "²") {
        setExpression(expression + "²");
      }

      return;
    }

    if (operators.includes(buttonLabel)) {
      if (!expression) {
        if (buttonLabel === "-") setExpression("-");
        return;
      }
      if (operators.includes(lastCharacter)) {
        if (expression === "-" && buttonLabel !== "-") return;
        setExpression(expression.slice(0, -1) + buttonLabel);

        return;
      }
      setExpression(expression + buttonLabel);

      return;
    }

    if (buttonLabel === ".") {
      const currentNumber = expression.split(/[+\-×÷]/).pop() ?? "";
      if (currentNumber.includes(".") || currentNumber.includes("²")) return;
      setExpression(
        !expression || operators.includes(lastCharacter)
          ? expression + "0."
          : expression + ".",
      );

      return;
    }

    if (lastCharacter === "²") return;
    setExpression(expression + buttonLabel);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const mappedButtonLabel = keyboardKeyToButton[event.key];

      if (mappedButtonLabel) {
        event.preventDefault();
        handleButtonClick(mappedButtonLabel);

        return;
      }

      if (
        event.key.length === 1 &&
        allowedKeyboardCharacters.includes(event.key)
      ) {
        event.preventDefault();
        handleButtonClick(event.key);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [expression]);

  return (
    <Stack
      sx={{
        justifyContent: "space-between",
        width: "25vw",
        minWidth: "350px",
        height: "70vh",
        minHeight: "500px",
        padding: "24px",
        backgroundColor: "rgba(255, 255, 255, 0.25)",
        border: "1px solid rgba(255, 255, 255, 0.35)",
        borderRadius: "45px",
        boxShadow: "0 8px 32px rgba(0, 0, 0, 0.15)",
        userSelect: "none",
      }}
    >
      <CalculatorScreen expression={expression} result={previewResult} />
      <CalculatorKeypad onButtonClick={handleButtonClick} />
    </Stack>
  );
};
