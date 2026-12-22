import { type NewPatient, Gender } from './types.ts';

export const parsePatient = (object: unknown): NewPatient => {
  if ( !object || typeof object !== 'object' ) {
    throw new Error('Incorrect or missing data');
  }
  if ('name' in object && 'dateOfBirth' in object && 'ssn' in object && 'gender' in object && 'occupation' in object) {
    const { name, dateOfBirth, ssn, gender, occupation } = object;
    const newPatient: NewPatient = {
      name: parseName(name),
      dateOfBirth: parseDate(dateOfBirth),
      ssn: parseSSN(ssn),
      gender: parseGender(gender),
      occupation: parseOccupation(occupation),
    };
    return newPatient;
  }
  throw new Error('Incorrect data: some fields are missing');
};

const parseName = (name: unknown): string => {
  if (!isString(name)) {
    throw new Error('Incorrect name');
  }
  return name;
};

const parseDate = (date: unknown): string => {
  if (!isString(date) || !isDate(date)) {
    throw new Error('Incorrect date');
  }
  return date;
};

const parseSSN = (ssn: unknown): string => {
  if (!isString(ssn)) {
    throw new Error('Incorrect ssn');
  }
  return ssn;
};

const parseGender = (gender: unknown): Gender => {
  if (!isString(gender) || !isGender(gender)) {
    throw new Error('Incorrect gender');
  }
  return gender;
};

const parseOccupation = (occupation: unknown): string => {
  if (!isString(occupation)) {
    throw new Error('Incorrect occupation');
  }
  return occupation;
};

const isString = (text: unknown): text is string => {
  return typeof text === 'string' || text instanceof String;
};

const isDate = (text: string): boolean => {
  return Boolean(Date.parse(text));
};

const isGender = (text: string): text is Gender => {
  return (Object.values(Gender) as string[]).includes(text);
};
