import data from '../../data/diagnoses.ts';
import type { Diagnosis } from '../types.ts';

const getEntries = (): Diagnosis[] => {
  return data;
};

const addEntry = () => {
  return null;
};

export default {
  getEntries,
  addEntry,
};
