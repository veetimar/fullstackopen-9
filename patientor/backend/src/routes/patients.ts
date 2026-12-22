import express, { type Response } from 'express';
import { z } from 'zod';
import patientService from '../services/patientService.ts';
import { type NonSensitivePatient, type NewPatient, type Patient, newPatientSchema } from '../types.ts';

const router = express.Router();

router.get('/', (_req, res: Response<NonSensitivePatient[]>) => {
  const data = patientService.getEntries();
  res.json(data);
});

router.post('/', (req, res) => {
  try {
    const newPatient: NewPatient = newPatientSchema.parse(req.body);
    const addedPatient: Patient = patientService.addEntry(newPatient);
    res.json(addedPatient);
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {      
      res.status(400).send({ error: error.issues });    
    } else {      
      res.status(400).send({ error: 'unknown error' });    
    }  
  }
});

export default router;
