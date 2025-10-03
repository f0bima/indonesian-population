import React, { forwardRef } from "react";
import { useCategoryContext } from "../context/category.context";
import { useDatasetContext } from "../context/dataset.context";
import { twMerge } from "tailwind-merge";

type Props = React.ComponentProps<"div">;
const ProvinciesPopulations = forwardRef<HTMLDivElement, Props>(
  ({ className, ...props }, ref) => {
    const { filteredDataset: dataset } = useDatasetContext();
    const { categories } = useCategoryContext();

    return (
      <div ref={ref} className={twMerge("space-y-2", className)} {...props}>
        {dataset?.map((dt, i) => (
          <div key={i} className="border-b py-2 border-b-gray-300">
            <h3 className="font-bold text-lg">{dt.province}</h3>
            <ul className="space-y-2">
              {categories?.map((category) => {
                return (
                  <div key={category.key}>
                    <span
                      className="text-gray-500"
                      dangerouslySetInnerHTML={{ __html: category.label }}
                    />
                    :{" "}
                    <span className="font-semibold">
                      {dt.variables[category.key]}
                    </span>
                  </div>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    );
  }
);

ProvinciesPopulations.displayName = "ProvinciesPopulations";

export default ProvinciesPopulations;
