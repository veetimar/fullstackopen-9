import express from 'express';
import { calculateBmi } from './bmiCalculator.ts';

const app = express();

app.get('/hello', (_req, res) => {
  res.send('Hello Full Stack!');
});

app.get('/bmi', (req, res) => {
  const weight = req.query.weight;
  const height = req.query.height;
  
  if (isNaN(Number(weight)) || isNaN(Number(height))) {
    res.json({ error: "malformatted parameters" });
  }

  const result: string = calculateBmi(Number(height), Number(weight));
  res.json({ weight, height, bmi: result });
});

const PORT = 3003;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
