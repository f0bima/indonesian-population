import type React from "react";
import { PopulationExcelRepositoryImpl } from "../../infrastructure/repository/populationExcelRepository.impl";
import { useDatasetContext } from "../context/dataset.context";
import { useCategoryContext } from "../context/category.context";

const ImportExcelFile = () => {
  const { setDataset, setError, setTitle } = useDatasetContext();
  const { setCategories, setSelectedCategoryKey } = useCategoryContext();

  const onFileSelected: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    const file = e.target?.files?.[0];
    if (!file) return;
    const populationExcelRepository = PopulationExcelRepositoryImpl(file);
    populationExcelRepository
      .getDataSet()
      .then((res) => {
        setDataset(res.data);

        setCategories(res.categories);
        setTitle(res.title);
        setSelectedCategoryKey(undefined);
        setError(undefined);
      })
      .catch((err) => {
        setError(err);
      });
  };
  return (
    <div className="flex flex-col gap-4">
      <label className="font-bold">Upload Excel File:</label>
      <input
        type="file"
        accept=".xls, .xlsx"
        className="rounded-xl border px-4 py-2"
        onChange={onFileSelected}
      />
    </div>
  );
};

export default ImportExcelFile;
