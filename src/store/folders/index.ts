import { createArrayReducer } from "@true/core";
import { IFolder } from "@/store/folders/types";

export const {
  reducer: folderReducer,
  setStore: setFolderStore,
  getByKey: getFolders,
  useByKey: useFolders,
  getKeysByQuery: getFoldersByQuery,
  useKeysByQuery: useFoldersByQuery,
  sync: syncFolders,
  setQueries: setFoldersQuery
} = createArrayReducer<IFolder>("folders", ["id"])
