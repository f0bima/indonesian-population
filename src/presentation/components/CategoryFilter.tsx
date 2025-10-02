import { useEffect, useRef } from "react";
import { useCategoryContext } from "../context/category.context";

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
        className="shadow-xl rounded-lg p-4 outline-none w-full"
      >
        <option value="" disabled hidden>
          Select category
        </option>
        {categories.map((category) => (
          <option key={category.key} value={category.key} className="py-4">
            {category.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CategoryFilter;
