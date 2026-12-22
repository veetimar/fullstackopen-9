import {v1 as uuid} from 'uuid';
import data from '../../data/patients.ts';
import type { NewPatient, NonSensitivePatient, Patient } from '../types.ts';

const getEntries = (): NonSensitivePatient[] => {
  return data.map(({ id, name, dateOfBirth, gender, occupation }) => ({
    id,
    name,
    dateOfBirth,
    gender,
    occupation,
  }));
};

const addEntry = (newPatient: NewPatient): Patient => {
  const patient: Patient = {
    id: uuid(),
    ...newPatient,
  };
  data.push(patient);
  return patient;
};

export default {
  getEntries,
  addEntry,
};
