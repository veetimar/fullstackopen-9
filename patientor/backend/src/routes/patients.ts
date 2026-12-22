import express, { type Response } from 'express';
import patientService from '../services/patientService.ts';
import type { NonSensitivePatient, NewPatient, Patient } from '../types.ts';
import { parsePatient } from '../utils.ts';

const router = express.Router();

router.get('/', (_req, res: Response<NonSensitivePatient[]>) => {
  const data = patientService.getEntries();
  res.json(data);
});

router.post('/', (req, res: Response<Patient | string>) => {
  try {
    const newPatient: NewPatient = parsePatient(req.body);
    const addedPatient: Patient = patientService.addEntry(newPatient);
    res.json(addedPatient);
  } catch (error: unknown) {
    let errorMessage = 'Something went wrong.';
    if (error instanceof Error) {
      errorMessage += ' Error: ' + error.message;
    }
    res.status(400).send(errorMessage);
  }
  
});

export default router;
