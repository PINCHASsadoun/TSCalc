const OPERATORS = new Set(["+", "-", "×", "÷"]);

const isDigitOrDecimal = (character: string) =>
  "0123456789.".includes(character);

export const calculate = (expression: string): string => {
  const expressionParts: (number | string)[] = [];
  let charIndex = 0;

  while (charIndex < expression.length) {
    const currentChar = expression[charIndex];

    const isNegativeSign =
      currentChar === "-" &&
      (expressionParts.length === 0 ||
        typeof expressionParts[expressionParts.length - 1] === "string");

    if (isDigitOrDecimal(currentChar) || isNegativeSign) {
      let numberText = currentChar;
      charIndex++;

      while (
        charIndex < expression.length &&
        isDigitOrDecimal(expression[charIndex])
      ) {
        numberText += expression[charIndex];
        charIndex++;
      }

      let numberValue = Number(numberText);
      if (Number.isNaN(numberValue)) return "Error";

      while (charIndex < expression.length && expression[charIndex] === "²") {
        numberValue = numberValue * numberValue;
        charIndex++;
      }

      expressionParts.push(numberValue);
      continue;
    }

    if (OPERATORS.has(currentChar)) {
      expressionParts.push(currentChar);
      charIndex++;
      continue;
    }

    return "Error";
  }

  if (
    expressionParts.length === 0 ||
    typeof expressionParts[expressionParts.length - 1] !== "number"
  ) {
    return "Error";
  }

  const partsToAddOrSubtract: (number | string)[] = [expressionParts[0]];
  for (let partIndex = 1; partIndex < expressionParts.length; partIndex += 2) {
    const operator = expressionParts[partIndex] as string;
    const nextNumber = expressionParts[partIndex + 1] as number;

    if (operator === "×" || operator === "÷") {
      const previousNumber = partsToAddOrSubtract.pop() as number;
      if (operator === "÷" && nextNumber === 0) return "Error";
      partsToAddOrSubtract.push(
        operator === "×"
          ? previousNumber * nextNumber
          : previousNumber / nextNumber,
      );
    } else {
      partsToAddOrSubtract.push(operator, nextNumber);
    }
  }

  let total = partsToAddOrSubtract[0] as number;
  for (
    let partIndex = 1;
    partIndex < partsToAddOrSubtract.length;
    partIndex += 2
  ) {
    const operator = partsToAddOrSubtract[partIndex] as string;
    const nextNumber = partsToAddOrSubtract[partIndex + 1] as number;
    total = operator === "+" ? total + nextNumber : total - nextNumber;
  }

  if (!Number.isFinite(total)) return "Error";

  return String(Number(total.toPrecision(12)));
};
