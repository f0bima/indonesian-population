import { useMemo, useState, type ReactNode } from "react";
import type { TDatasetCategory } from "../../domain/entity/datasetCategory.entity";
import { CategoryContext } from "../context/category.context";

type Props = { children: ReactNode };

const CategoryProvider = (props: Props) => {
  const [selectedCategoryKey, setSelectedCategoryKey] = useState<string>();
  const [categories, setCategories] = useState<TDatasetCategory[]>([]);

  const selectedCategory = useMemo(() => {
    if (!categories || !selectedCategoryKey) return undefined;
    const category = categories.find(
      (category) => category.key === selectedCategoryKey
    );
    return category;
  }, [categories, selectedCategoryKey]);

  return (
    <CategoryContext.Provider
      value={{
        selectedCategory,
        setSelectedCategoryKey,
        categories,
        setCategories,
        selectedCategoryKey,
      }}
    >
      {props.children}
    </CategoryContext.Provider>
  );
};

export default CategoryProvider;
