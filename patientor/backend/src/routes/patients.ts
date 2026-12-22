import express, { type Response } from 'express';
import patientService from '../services/patientService.ts';
import type { NonSensitivePatient } from '../types.ts';

const router = express.Router();

router.get('/', (_req, res: Response<NonSensitivePatient[]>) => {
  const data = patientService.getEntries();
  res.json(data);
});

router.post('/', (_req, res) => {
  res.send('Saving a patient');
});

export default router;
