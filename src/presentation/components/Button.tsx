import React, { forwardRef } from "react";
import { twMerge } from "tailwind-merge";

type Props = React.ComponentProps<"button">;

const Button = forwardRef<HTMLButtonElement, Props>(
  ({ className, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={twMerge(
          className,
          "rounded-full py-2 px-4 cursor-pointer shadow-lg font-semibold hover:shadow-xl transition-colors duration-300"
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export default Button;
