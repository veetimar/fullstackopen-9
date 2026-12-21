interface stats {
  periodLength: number;
  trainingDays: number;
  success: boolean;
  rating: number;
  ratingDescription: string;
  target: number;
  average: number;
}

const calculateExercises = (hours: number[], target: number): stats => {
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
  }
}

console.log(calculateExercises([3, 0, 2, 4.5, 0, 3, 1], 2));
