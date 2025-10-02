import {
  createContext,
  useContext,
  type Dispatch,
  type SetStateAction,
} from "react";
import type { TDatasetCategory } from "../../domain/entity/datasetCategory.entity";

export type CategoryContext = {
  categories: TDatasetCategory[];
  setCategories: Dispatch<SetStateAction<TDatasetCategory[]>>;
  selectedCategoryKey: string | undefined;
  setSelectedCategoryKey: Dispatch<SetStateAction<string | undefined>>;
  selectedCategory: TDatasetCategory | undefined;
};

export const CategoryContext = createContext<CategoryContext | null>(null);

export const useCategoryContext = () => {
  const context = useContext(CategoryContext) as CategoryContext;
  if (!context)
    throw new Error(
      "Category Context is undefined, are you missing a context CategoryProvider?"
    );

  return context;
};
