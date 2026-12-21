const parse = (args: string[]): number[] => {
  if (args.length < 4) throw new Error('Not enough arguments');
  const numbers: number[] = [];
  for (const arg of args) {
    if (isNaN(Number(arg))) {
      throw new Error('Provided values were not numbers!');
    }
    numbers.push(+arg);
  }
    return numbers;
};

interface stats {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}

export const calculateExercises = (hours: number[], target: number): stats => {
  const average = hours.reduce((sum, x) => sum + x, 0) / hours.length;
  let rating;
  let desc;
  if (average - target > 2) {
    rating = 3;
    desc = "Well done";
  } else if (target - average > 2) {
    rating = 1;
    desc = "could be better";
  } else {
    rating = 2;
    desc = "ok";
  }
  return {
    periodLength: hours.length,
    trainingDays: hours.reduce((sum, x) => sum + Number((x !== 0)), 0),
    success: average >= target,
    rating,
    ratingDescription: desc,
    target,
    average
  };
};

if (process.argv[1] === import.meta.filename) {
  try {
    const args: number[] = parse(process.argv.slice(2));
    console.log(calculateExercises([...args].slice(1), args[0]));
  } catch (error: unknown) {
    let errorMessage = 'Something bad happened.';
    if (error instanceof Error) {
      errorMessage += ' Error: ' + error.message;
    }
    console.log(errorMessage);
  }
}
