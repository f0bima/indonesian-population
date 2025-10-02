import type { TDataset } from "../entity/dataset.entity";
import type { TDatasetCategory } from "../entity/datasetCategory.entity";

export interface IPopulationRepository {
  getDataSet: () => Promise<{
    title: string;
    categories: TDatasetCategory[];
    data: TDataset[];
  }>;
}
