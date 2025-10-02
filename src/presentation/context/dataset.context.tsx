import {
  createContext,
  useContext,
  type Dispatch,
  type SetStateAction,
} from "react";
import type { TDataset } from "../../domain/entity/dataset.entity";

export type DatasetContext = {
  title: string | undefined;
  setTitle: Dispatch<SetStateAction<string | undefined>>;
  error: string | undefined;
  setError: Dispatch<SetStateAction<string | undefined>>;
  provinciKeyword: string | undefined;
  setProvinciKeyword: Dispatch<SetStateAction<string | undefined>>;
  dataset: TDataset[];
  setDataset: Dispatch<SetStateAction<TDataset[]>>;
  filteredDataset: TDataset[];
};

export const DatasetContext = createContext<DatasetContext | null>(null);

export const useDatasetContext = () => {
  const context = useContext(DatasetContext) as DatasetContext;
  if (!context)
    throw new Error(
      "Dataset Context is undefined, are you missing a context DatasetProvider?"
    );

  return context;
};
