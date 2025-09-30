import {createArrayZustand} from '@true/core';
import {ISaved} from '@inside/store/saved/type';

export const [
  useSaved,
  getSaved,
  useSavedByQuery,
  getSavedByQuery,
  syncSaved,
  setSavedQuery,
] = createArrayZustand<ISaved>(['hid']);
