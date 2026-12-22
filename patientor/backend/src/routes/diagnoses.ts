import express, { type Response } from 'express';
import diagnosisService from '../services/diagnosisService.ts';
import type { Diagnosis } from '../types.ts';

const router = express.Router();

router.get('/', (_req, res: Response<Diagnosis[]>) => {
  const data = diagnosisService.getEntries();
  res.json(data);
});

router.post('/', (_req, res) => {
  res.send('Saving a diagnosis');
});

export default router;
