import type { ChartDataset } from "chart.js";
import { useEffect, useMemo, useState } from "react";
import "./App.css";
import { PopulationRepositoryImpl } from "./infrastructure/repository/populationRepository.impl";
import ApplyFilterToChartCheckbox from "./presentation/components/ApplyFilterToChartCheckbox";
import CategoryFilter from "./presentation/components/CategoryFilter";
import DownloadExcelFile from "./presentation/components/DownloadExcelFile";
import ImportExcelFile from "./presentation/components/ImportExcelFile";
import IndonesiaPopulationChart from "./presentation/components/IndonesiaPopulationChart";
import ProvinciesPopulations from "./presentation/components/ProvinciesPopulations";
import RegisterApiKey from "./presentation/components/RegisterApiKey";
import SearchProvinci from "./presentation/components/SearchProvinci";
import { useCategoryContext } from "./presentation/context/category.context";
import { useDatasetContext } from "./presentation/context/dataset.context";

function App() {
  const {
    dataset,
    filteredDataset,
    setDataset,
    title,
    setTitle,
    setError,
    error,
  } = useDatasetContext();
  const { selectedCategoryKey, categories, setCategories, selectedCategory } =
    useCategoryContext();

  const [isApplyFilterToChart, setApplyFilterToChart] =
    useState<boolean>(false);

  const provinciesPopulation = useMemo(() => {
    const selectedData = isApplyFilterToChart ? filteredDataset : dataset;
    return selectedData;
  }, [dataset, filteredDataset, isApplyFilterToChart]);

  const provincies = useMemo(() => {
    return provinciesPopulation.map((dt) => dt.province) || [];
  }, [provinciesPopulation]);

  const datasetCategories = useMemo(() => {
    if (!categories) return [];
    const barColors = [
      { backgroundColor: "#4e79a7", hoverBackgroundColor: "#FF4500" },
      { backgroundColor: "#f28e2b", hoverBackgroundColor: "#32CD32" },
      { backgroundColor: "#e15759", hoverBackgroundColor: "#FFD700" },
      { backgroundColor: "#76b7b2", hoverBackgroundColor: "#FF6347" },
      { backgroundColor: "#59a14f", hoverBackgroundColor: "#FF1493" },
    ];

    return categories.map((category, i) => ({
      ...category,
      color: barColors[i],
    }));
  }, [categories]);

  const graphicDataSet = useMemo<ChartDataset<"bar", number[]>[]>(() => {
    if (!selectedCategory) return [];

    const label = selectedCategory?.label;
    const labelData =
      provinciesPopulation?.map((dt) => dt.variables[selectedCategory.key]) ??
      [];

    const barColors = datasetCategories.find(
      (ds) => ds.key === selectedCategoryKey
    )?.color;

    return [
      {
        label,
        data: labelData,
        stack: label,
        ...barColors,
      },
    ];
  }, [
    datasetCategories,
    provinciesPopulation,
    selectedCategory,
    selectedCategoryKey,
  ]);

  useEffect(() => {
    PopulationRepositoryImpl.getDataSet()
      .then((res) => {
        setCategories(res.categories);
        setDataset(res.data);
        setTitle(res.title);
        setError(undefined);
      })
      .catch((err) => {
        setError(err.data);
      });
  }, [setCategories, setDataset, setError, setTitle]);

  return (
    <div className="h-screen justify-center flex w-full gap-10">
      <div className="w-96 h-full py-4 flex flex-col gap-2 shadow-xl flex-none">
        <div className="shadow-xl py-4 px-4 rounded-b-2xl space-y-2">
          <SearchProvinci />
          <ApplyFilterToChartCheckbox
            defaultChecked={isApplyFilterToChart}
            onChange={(e) => {
              setApplyFilterToChart(e.target.checked);
            }}
          />
        </div>

        <ProvinciesPopulations className="grow overflow-y-auto vertical-mask py-8 px-4" />
      </div>
      <div className="grow overflow-y-auto py-12">
        <div className="flex flex-col gap-10 w-full px-4">
          <div className="w-full">
            {title ? <h1 className="w-full ">{title}</h1> : null}
          </div>

          {error ? (
            <div className="bg-red-600 text-white p-2 rounded-xl">{error}</div>
          ) : null}

          <CategoryFilter />
          <div className="w-full flex justify-center">
            <IndonesiaPopulationChart
              provincies={provincies}
              dataset={graphicDataSet}
              subtitle={selectedCategory?.label}
            />
          </div>
        </div>
      </div>
      <div className="w-96 h-full p-4 flex flex-col gap-4 shadow-xl flex-none">
        <RegisterApiKey />
        <DownloadExcelFile />
        <ImportExcelFile />
      </div>
    </div>
  );
}

export default App;
