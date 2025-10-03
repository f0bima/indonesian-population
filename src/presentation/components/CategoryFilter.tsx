import { useEffect, useRef } from "react";
import { useCategoryContext } from "../context/category.context";
import { twMerge } from "tailwind-merge";

const CategoryFilter = () => {
  const selectRef = useRef<HTMLSelectElement>(null);
  const { setSelectedCategoryKey, categories, selectedCategoryKey } =
    useCategoryContext();

  useEffect(() => {
    if (!selectRef.current) return;
    selectRef.current.value = selectedCategoryKey ?? "";
  }, [selectedCategoryKey]);
  return (
    <div className="flex gap-2 items-center">
      <label className="text-nowrap">Filter Category</label>
      <select
        ref={selectRef}
        onChange={(e) => {
          setSelectedCategoryKey(e.target.value);
        }}
        defaultValue={""}
        className={twMerge(
          "shadow-xl rounded-lg p-4 outline-none w-full",
          !selectedCategoryKey && "text-gray-500"
        )}
      >
        <option value="" disabled hidden>
          Select a category to visualize the data in the chart
        </option>
        {categories.map((category) => (
          <option
            key={category.key}
            value={category.key}
            className="py-4"
            dangerouslySetInnerHTML={{ __html: category.label }}
          />
        ))}
      </select>
    </div>
  );
};

export default CategoryFilter;
