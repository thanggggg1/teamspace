import { createArrayZustand } from "@true/core";
import { ICoreValue } from "@inside/store/corevalues/type";

export const [
  useCoreValues,
  getCoreValues,
  useCoreValuesByQuery,
  getCoreValuesByQuery,
  syncCoreValues,
  setCoreValuesQuery,
] = createArrayZustand<ICoreValue>(["id"]);


