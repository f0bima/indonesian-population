import type { TDataset } from "../../domain/entity/dataset.entity";
import type { TDatasetCategory } from "../../domain/entity/datasetCategory.entity";
import type { IPopulationRepository } from "../../domain/repository/population.repository";
import { BPSApi, type TApiError } from "../datasource/BPSApi";
import type { TColumn } from "../model/column.model";
import type { TPopulationModel } from "../model/population.model";

type TData = { data?: unknown };

export const PopulationRepositoryImpl: IPopulationRepository = {
  getDataSet: async (): Promise<{
    title: string;
    categories: TDatasetCategory[];
    data: TDataset[];
  }> => {
    return await BPSApi.get("").then((response) => {
      if (response.data.status === "Error")
        throw {
          ...Error(response.data.status),
          data: response.data.message,
        } as TApiError;

      const responseData = response.data.data.find((dt: TData) => dt.data);

      // status": "Error
      const population: TPopulationModel[] =
        responseData.data as TPopulationModel[];

      const title = responseData.judul_tabel;
      const column = responseData.kolom as TColumn;

      const categories = Object.keys(column as object).map((key) => ({
        key,
        label: column[key].nama_variabel,
      }));

      const data: TDataset[] = population.map((pp) => {
        const result: Record<string, number> = {};

        for (const key in pp.variables) {
          if (Object.prototype.hasOwnProperty.call(pp.variables, key)) {
            const num = parseFloat(
              pp.variables[key].value.replace(/\./g, "").replace(",", ".")
            );
            result[key] = isNaN(num) ? 0 : num;
          }
        }
        return {
          province: pp.label,
          variables: result,
        };
      });
      return { title, categories, data: data };
    });
  },
};
