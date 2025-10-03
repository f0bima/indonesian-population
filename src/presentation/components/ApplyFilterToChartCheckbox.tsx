import React, { forwardRef } from "react";

type Props = Omit<React.ComponentProps<"input">, "type" | "className">;

const ApplyFilterToChartCheckbox = forwardRef<HTMLInputElement, Props>(
  ({ ...props }, ref) => {
    return (
      <div className="flex gap-2 items-center">
        <label className="font-semibold">Apply filter to chart</label>
        <input ref={ref} type="checkbox" {...props} />
      </div>
    );
  }
);

ApplyFilterToChartCheckbox.displayName = "ApplyFilterToChartCheckbox";

export default ApplyFilterToChartCheckbox;
