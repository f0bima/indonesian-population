import * as XLSX from "xlsx";
import type { TDataset } from "../../domain/entity/dataset.entity";
import type { TDatasetCategory } from "../../domain/entity/datasetCategory.entity";
import type { IPopulationRepository } from "../../domain/repository/population.repository";
import z from "zod";

const schema = z.array(
  z
    .object({
      Provinsi: z.string(),
    })
    .catchall(z.number())
);

export const PopulationExcelRepositoryImpl = (
  file: File
): IPopulationRepository => ({
  getDataSet: function (): Promise<{
    title: string;
    categories: TDatasetCategory[];
    data: TDataset[];
  }> {
    if (!file) throw new Error("File required");

    const reader = new FileReader();
    return new Promise((resolve, reject) => {
      reader.onload = (event) => {
        const binary = event.target?.result;

        if (!binary) return reject("File empty");

        const workbook = XLSX.read(binary, { type: "binary" });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const sheetData = XLSX.utils.sheet_to_json(sheet) as {
          [x: string]: string | number;
        }[];

        const parse = schema.safeParse(sheetData);
        if (!parse.success) return reject("Not valid excel file");

        const data: TDataset[] = parse.data.map((data) => {
          const { Provinsi, ...variables } = data;
          const result: Record<string, number> = {};

          for (const key in variables) {
            const isVariableExist = Object.prototype.hasOwnProperty.call(
              variables,
              key
            );
            if (isVariableExist) {
              result[key] = variables[key] as number;
            }
          }

          return {
            province: Provinsi as string,
            variables: result,
          };
        });

        const categories = Object.keys(data[0].variables as object).map(
          (key) => ({
            key: key,
            label: key,
          })
        );

        resolve({
          title: file.name,
          categories: categories,
          data: data.filter((dt) => {
            const isEmptyVariables = Object.keys(dt.variables).length === 0;
            return !isEmptyVariables;
          }),
        });
      };

      reader.onerror = (error) => reject(error);

      reader.readAsBinaryString(file);
    });
  },
});
