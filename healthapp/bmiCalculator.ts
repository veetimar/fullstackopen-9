const calculateBmi = (height: number, weight: number): string => {
  const result = weight / (height / 100) ** 2;
  if (result < 18.5) {
    return "Underweight";
  } else if (result >= 30) {
    return "Obese";
  } else if (result > 25) {
    return "Overweight";
  } else {
    return "Normal range";
  }
}

console.log(calculateBmi(180, 74));
