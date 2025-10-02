import { useMemo, useState, type ReactNode } from "react";
import type { TDataset } from "../../domain/entity/dataset.entity";
import { DatasetContext } from "../context/dataset.context";

type Props = { children: ReactNode };

const DatasetProvider = (props: Props) => {
  const [title, setTitle] = useState<string>();
  const [error, setError] = useState<string>();
  const [dataset, setDataset] = useState<TDataset[]>([]);
  const [provinciKeyword, setProvinciKeyword] = useState<string>();

  const cleanedDataset = useMemo(() => {
    const sortedData = dataset.sort((a, b) =>
      a.province.localeCompare(b.province)
    );
    return sortedData?.filter((dt) => dt.province !== "Indonesia") ?? [];
  }, [dataset]);

  const filteredDataset = useMemo(() => {
    if (!provinciKeyword) return cleanedDataset;
    return cleanedDataset.filter((data) =>
      data.province.toLowerCase().includes(provinciKeyword)
    );
  }, [cleanedDataset, provinciKeyword]);

  return (
    <DatasetContext.Provider
      value={{
        title,
        setTitle,
        error,
        setError,
        dataset: cleanedDataset,
        setDataset,
        provinciKeyword,
        setProvinciKeyword,
        filteredDataset,
      }}
    >
      {props.children}
    </DatasetContext.Provider>
  );
};

export default DatasetProvider;
