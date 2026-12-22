import express, { type Response } from 'express';
import patientService from '../services/patientService.ts';
import type { NonSensitivePatient, NewPatient, Patient } from '../types.ts';

const router = express.Router();

router.get('/', (_req, res: Response<NonSensitivePatient[]>) => {
  const data = patientService.getEntries();
  res.json(data);
});

router.post('/', (req, res: Response<Patient>) => {
  /* eslint-disable @typescript-eslint/no-unsafe-assignment */
  const { name, dateOfBirth, ssn, gender, occupation } = req.body;
  const newPatient: NewPatient = {
    name,
    dateOfBirth,
    ssn,
    gender,
    occupation,
  };
  const addedPatient: Patient = patientService.addEntry(newPatient);
  res.json(addedPatient);
});

export default router;
