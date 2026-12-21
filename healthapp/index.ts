import express from 'express';
import { calculateBmi } from './bmiCalculator.ts';
import { calculateExercises } from './exerciseCalculator.ts';

const app = express();

app.use(express.json());

app.get('/hello', (_req, res) => {
  res.send('Hello Full Stack!');
});

app.get('/bmi', (req, res) => {
  const weight = req.query.weight;
  const height = req.query.height;
  
  if (isNaN(Number(weight)) || isNaN(Number(height))) {
    return res.json({ error: "malformatted parameters" });
  }

  const result: string = calculateBmi(Number(height), Number(weight));
  return res.json({ weight, height, bmi: result });
});

app.post('/exercises', (req, res) => {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
  const { target, daily_exercises } = req.body;

  if (!target || !daily_exercises) {
    return res.json({ error: "parameters missing" });
  }
  if (isNaN(Number(target))) {
    return res.json({ error: "malformatted parameters" });
  }
  for (const hour of daily_exercises) {
    if (isNaN(Number(hour))) {
      return res.json({ error: "malformatted parameters" });
    }
  }

  const result = calculateExercises(daily_exercises as number[], target as number);
  return res.json(result);
});

const PORT = 3003;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
