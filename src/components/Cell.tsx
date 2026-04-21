import type { PropsWithChildren } from "react";
import { cn } from "@/utils";

type Props = PropsWithChildren<{ isBlank?: boolean }>;

const Cell = ({ children, isBlank }: Props) => {
  return (
    <div
      className={cn(
        "border border-amber-500 size-20 object-cover overflow-hidden grid place-items-center bg-white",
        { "opacity-0": isBlank },
      )}
    >
      {children}
    </div>
  );
};
export default Cell;
