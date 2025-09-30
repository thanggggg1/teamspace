import {ILetter} from '@inside/store/letters/type';
import {createArrayZustand} from '@true/core';

export const [
  useLetters,
  getLetters,
  useLettersByQuery,
  getLettersByQuery,
  syncLetters,
  setLettersQuery,
] = createArrayZustand<ILetter>(['id']);
